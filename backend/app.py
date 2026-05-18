from flask import Flask
from flask import jsonify
from flask_cors import CORS
from database.db import mysql
from config import Config
from flask import request
import os
from werkzeug.utils import secure_filename
from flask import send_from_directory


app = Flask(__name__)   

UPLOAD_FOLDER = 'uploads'

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
CORS(app)

# подключаем конфиг
app.config.from_object(Config)

# инициализация MySQL
mysql.init_app(app)

@app.route('/')
def home():
    return "API работает 🚀"

@app.route('/games', methods=['GET'])
def get_games():
    cur = mysql.connection.cursor()
    cur.execute("SELECT * FROM games")
    
    rows = cur.fetchall()

    games = []
    for row in rows:
       games.append({
            "id": row[0],
            "name": row[1],
            "description": row[2],
            "type": row[3],
            "age_category": row[4],
            "region": row[5],
            "players_count": row[6],
            "rules": row[7],
            "history": row[8],
            "inventory": row[9],
            "image": row[10]
})

    cur.close()

    return jsonify(games)


@app.route('/games', methods=['POST'])
def add_game():
    data = request.get_json()

    name = data['name']
    description = data['description']
    type = data['type']
    age_category = data['age_category']
    region = data['region']
    players_count = data['players_count']
    rules = data['rules']
    history = data['history']
    inventory = data['inventory']
    image = data['image']

    cur = mysql.connection.cursor()
    cur.execute(
    """
    INSERT INTO games
    (
    name,
    description,
    type,
    age_category,
    region,
    players_count,
    rules,
    history,
    inventory,
    image
    )
    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
    """,
    (
        name,
        description,
        type,
        age_category,
        region,
        players_count,
        rules,
        history,
        inventory,
        image
    )
)
    mysql.connection.commit()
    cur.close()

    return jsonify({"message": "Игра добавлена"})

@app.route('/games/<int:id>', methods=['DELETE'])
def delete_game(id):
    cur = mysql.connection.cursor()
    cur.execute("DELETE FROM games WHERE id = %s", (id,))
    mysql.connection.commit()
    cur.close()

    return jsonify({"message": "Игра удалена"})

@app.route('/games/<int:id>', methods=['PUT'])
def update_game(id):

    data = request.get_json()

    name = data['name']
    description = data['description']
    type = data['type']
    age_category = data['age_category']
    region = data['region']
    players_count = data['players_count']
    rules = data['rules']
    history = data['history']
    inventory = data['inventory']
    image = data['image']

    cur = mysql.connection.cursor()

    cur.execute(
        """
        UPDATE games
        SET
            name=%s,
            description=%s,
            type=%s,
            age_category=%s,
            region=%s,
            players_count=%s,
            rules=%s,
            history=%s,
            inventory=%s,
            image=%s
        WHERE id=%s
        """,
        (
            name,
            description,
            type,
            age_category,
            region,
            players_count,
            rules,
            history,
            inventory,
            image,
            id
        )
    )

    mysql.connection.commit()

    cur.close()

    return jsonify({
        "message": "Игра обновлена"
    })
@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()

    username = data['username']
    password = data['password']

    cur = mysql.connection.cursor()
    cur.execute(
        "SELECT * FROM users WHERE username=%s AND password=%s",
        (username, password)
    )

    user = cur.fetchone()
    cur.close()

    if user:
        return jsonify({
            "message": "Успешный вход",
            "token": "admin-token"
        })
    else:
        return jsonify({
            "message": "Неверные данные"
        }), 401
        
@app.route('/games/<int:id>', methods=['GET'])
def get_game(id):

    cur = mysql.connection.cursor()

    cur.execute(
        "SELECT * FROM games WHERE id = %s",
        (id,)
    )

    row = cur.fetchone()

    cur.close()

    if not row:
        return jsonify({
            "message": "Игра не найдена"
        }), 404

    game = {
        "id": row[0],
        "name": row[1],
        "description": row[2],
        "type": row[3],
        "age_category": row[4],
        "region": row[5],
        "players_count": row[6],
        "rules": row[7],
        "history": row[8],
        "inventory": row[9],
        "image": row[10]
    }

    return jsonify(game)

@app.route('/upload', methods=['POST'])
def upload_image():

    if 'image' not in request.files:
        return jsonify({
            "message": "Файл не найден"
        }), 400

    file = request.files['image']

    if file.filename == '':
        return jsonify({
            "message": "Файл не выбран"
        }), 400

    filename = secure_filename(file.filename)

    filepath = os.path.join(
        app.config['UPLOAD_FOLDER'],
        filename
    )

    file.save(filepath)

    return jsonify({
        "filename": filename
    })
    
    
@app.route('/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory(
        app.config['UPLOAD_FOLDER'],
        filename
    )
    
    

if __name__ == '__main__':
    app.run(debug=True)