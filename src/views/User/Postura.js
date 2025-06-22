import React from 'react';
import {
  Line,
  Bar
} from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Postura = () => {
  const labels = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  // Ángulo de inclinación del cuello en grados
  const anguloCuelloData = {
    labels,
    datasets: [
      {
        label: 'Ángulo de Cuello (°)',
        data: [10, 12, 9, 11, 8, 10, 9],
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
        tension: 0.3,
      },
    ],
  };

  // Ángulo de inclinación de la espalda en grados
  const anguloEspaldaData = {
    labels,
    datasets: [
      {
        label: 'Ángulo de Espalda (°)',
        data: [15, 16, 14, 13, 15, 14, 16],
        borderColor: 'rgb(54, 162, 235)',
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
        tension: 0.3,
      },
    ],
  };

  // Tiempo sentado con buena postura (minutos)
  const tiempoBuenaPosturaData = {
    labels,
    datasets: [
      {
        label: 'Tiempo Buena Postura (min)',
        data: [180, 200, 150, 170, 190, 210, 180],
        backgroundColor: 'rgba(75, 192, 192, 0.7)',
      },
    ],
  };

  // Número de ajustes de postura (veces)
  const ajustesPosturaData = {
    labels,
    datasets: [
      {
        label: 'Ajustes de Postura',
        data: [5, 6, 4, 7, 5, 3, 4],
        backgroundColor: 'rgba(255, 206, 86, 0.7)',
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Postura</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <Line data={anguloCuelloData} options={lineOptions} />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <Line data={anguloEspaldaData} options={lineOptions} />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <Bar data={tiempoBuenaPosturaData} options={barOptions} />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <Bar data={ajustesPosturaData} options={barOptions} />
        </div>
      </div>
    </div>
  );
};

export default Postura;
