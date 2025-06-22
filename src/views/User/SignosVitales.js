import React from 'react';
import {
  Line,
  Bar,
  Pie,
  Radar,
} from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHeartbeat,
  faTemperatureHigh,
  faTint,
  faNotesMedical,
} from '@fortawesome/free-solid-svg-icons';

// Registrar componentes ChartJS necesarios
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
);

const SignosVitales = () => {
  const labels = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  const ritmoCardiacoData = {
    labels,
    datasets: [
      {
        label: 'Ritmo Cardiaco (ppm)',
        data: [72, 75, 70, 68, 74, 77, 73],
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
        tension: 0.3,
        fill: false,
      },
    ],
  };

  const temperaturaCorporalData = {
    labels,
    datasets: [
      {
        label: 'Temperatura Corporal (°C)',
        data: [36.5, 36.7, 36.6, 36.8, 36.7, 36.9, 36.6],
        backgroundColor: 'rgba(54, 162, 235, 0.7)',
        borderColor: 'rgb(54, 162, 235)',
        borderWidth: 1,
      },
    ],
  };

  const oxigenoSangreData = {
    labels,
    datasets: [
      {
        label: 'Oxígeno en Sangre (%)',
        data: [98, 97, 96, 97, 98, 97, 98],
        backgroundColor: [
          'rgba(75, 192, 192, 0.7)',
          'rgba(54, 162, 235, 0.7)',
          'rgba(153, 102, 255, 0.7)',
          'rgba(255, 159, 64, 0.7)',
          'rgba(255, 205, 86, 0.7)',
          'rgba(201, 203, 207, 0.7)',
          'rgba(255, 99, 132, 0.7)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const presionArterialData = {
    labels,
    datasets: [
      {
        label: 'Presión Arterial Sistólica (mmHg)',
        data: [120, 118, 122, 119, 121, 117, 120],
        backgroundColor: 'rgba(255, 206, 86, 0.5)',
        borderColor: 'rgb(255, 206, 86)',
        borderWidth: 2,
        fill: true,
      },
    ],
  };

  const commonOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
      },
    },
  };

  const radarOptions = {
    responsive: true,
    scales: {
      r: {
        beginAtZero: true,
      },
    },
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Signos Vitales</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="bg-white p-4 rounded shadow">
          <div className="flex items-center gap-2 mb-3 text-red-600 font-semibold text-lg">
            <FontAwesomeIcon icon={faHeartbeat} />
            <span>Ritmo Cardiaco</span>
          </div>
          <Line data={ritmoCardiacoData} options={commonOptions} />
        </div>

        <div className="bg-white p-4 rounded shadow">
          <div className="flex items-center gap-2 mb-3 text-blue-600 font-semibold text-lg">
            <FontAwesomeIcon icon={faTemperatureHigh} />
            <span>Temperatura Corporal</span>
          </div>
          <Bar data={temperaturaCorporalData} options={commonOptions} />
        </div>

        <div className="bg-white p-4 rounded shadow">
          <div className="flex items-center gap-2 mb-3 text-teal-600 font-semibold text-lg">
            <FontAwesomeIcon icon={faTint} />
            <span>Oxígeno en Sangre</span>
          </div>
          <Pie data={oxigenoSangreData} options={pieOptions} />
        </div>

        <div className="bg-white p-4 rounded shadow">
          <div className="flex items-center gap-2 mb-3 text-yellow-500 font-semibold text-lg">
            <FontAwesomeIcon icon={faNotesMedical} />
            <span>Presión Arterial</span>
          </div>
          <Radar data={presionArterialData} options={radarOptions} />
        </div>

      </div>
    </div>
  );
};

export default SignosVitales;
