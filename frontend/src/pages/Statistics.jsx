import {
  Bar,
  Pie,
  Doughnut,
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

function Statistics({ games }) {
  // Уникальные регионы
  const regions = [
    ...new Set(
      games.flatMap((game) =>
        game.region.split(", ")
      )
    ),
  ];

  // Уникальные типы
  const types = [
    ...new Set(
      games.flatMap((game) =>
        game.type.split(", ")
      )
    ),
  ];

  // Статистика по регионам
  const regionCounts = {};

  games.forEach((game) => {
    const gameRegions = game.region.split(", ");

    gameRegions.forEach((region) => {
      if (regionCounts[region]) {
        regionCounts[region]++;
      } else {
        regionCounts[region] = 1;
      }
    });
  });

  // Статистика по типам
  const typeCounts = {};

  games.forEach((game) => {
    const gameTypes = game.type.split(", ");

    gameTypes.forEach((type) => {
      if (typeCounts[type]) {
        typeCounts[type]++;
      } else {
        typeCounts[type] = 1;
      }
    });
  });

  // Данные для графика регионов
  const regionData = {
    labels: Object.keys(regionCounts),

    datasets: [
      {
        label: "Количество игр",

        data: Object.values(regionCounts),

        backgroundColor: [
          "#38bdf8",
          "#8b5cf6",
          "#06b6d4",
          "#14b8a6",
          "#6366f1",
          "#ec4899",
          "#f59e0b",
          "#22c55e",
        ],

        borderRadius: 12,
      },
    ],
  };

  // Данные для графика типов
  const typeData = {
    labels: Object.keys(typeCounts),

    datasets: [
      {
        label: "Типы игр",

        data: Object.values(typeCounts),

        backgroundColor: [
          "#8b5cf6",
          "#38bdf8",
          "#06b6d4",
          "#14b8a6",
          "#f43f5e",
          "#22c55e",
          "#f59e0b",
          "#6366f1",
          "#e879f9",
          "#84cc16",
        ],
      },
    ],
  };

  return (
    <div className="analytics-container">
      {/* Карточки статистики */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">
            {games.length}
          </div>

          <div className="stat-title">
            Всего игр
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-number">
            {regions.length}
          </div>

          <div className="stat-title">
            Регионов
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-number">
            {types.length}
          </div>

          <div className="stat-title">
            Типов игр
          </div>
        </div>
      </div>

      {/* График регионов */}
      <div className="chart-wrapper">
        <h2 className="chart-title">
          Игры по регионам
        </h2>

        <Bar
          data={regionData}
          options={{
            responsive: true,

            plugins: {
              legend: {
                labels: {
                  color: "white",
                },
              },
            },

            scales: {
              x: {
                ticks: {
                  color: "white",
                },
              },

              y: {
                ticks: {
                  color: "white",
                },
              },
            },
          }}
        />
      </div>

      {/* График типов */}
      <div className="chart-wrapper">
        <h2 className="chart-title">
          Игры по типам
        </h2>

        <Pie
          data={typeData}
          options={{
            responsive: true,

            plugins: {
              legend: {
                labels: {
                  color: "white",
                },
              },
            },
          }}
        />
      </div>

      {/* Дополнительный график */}
      <div className="chart-wrapper">
        <h2 className="chart-title">
          Соотношение типов игр
        </h2>

        <Doughnut
          data={typeData}
          options={{
            responsive: true,

            plugins: {
              legend: {
                labels: {
                  color: "white",
                },
              },
            },
          }}
        />
      </div>
    </div>
  );
}

export default Statistics;