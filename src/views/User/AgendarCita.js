import React, { useState } from 'react';

const AgendarCita = () => {
  const [formData, setFormData] = useState({
    nombrePaciente: '',
    fecha: '',
    hora: '',
    medico: '',
    motivo: '',
  });

  const medicos = [
    'Dr. Pérez',
    'Dra. Gómez',
    'Dr. Martínez',
    'Dra. Sánchez',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica para enviar el formulario al backend
    alert(`Cita agendada para ${formData.nombrePaciente} con ${formData.medico} el ${formData.fecha} a las ${formData.hora}`);
    // Opcional: limpiar el formulario después
    setFormData({
      nombrePaciente: '',
      fecha: '',
      hora: '',
      medico: '',
      motivo: '',
    });
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow mt-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Agendar Cita Médica</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="nombrePaciente" className="block mb-1 font-semibold">Nombre del paciente</label>
          <input
            type="text"
            id="nombrePaciente"
            name="nombrePaciente"
            value={formData.nombrePaciente}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Tu nombre completo"
          />
        </div>

        <div>
          <label htmlFor="fecha" className="block mb-1 font-semibold">Fecha</label>
          <input
            type="date"
            id="fecha"
            name="fecha"
            value={formData.fecha}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="hora" className="block mb-1 font-semibold">Hora</label>
          <input
            type="time"
            id="hora"
            name="hora"
            value={formData.hora}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="medico" className="block mb-1 font-semibold">Médico</label>
          <select
            id="medico"
            name="medico"
            value={formData.medico}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" disabled>Seleccione un médico</option>
            {medicos.map((medico, idx) => (
              <option key={idx} value={medico}>{medico}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="motivo" className="block mb-1 font-semibold">Motivo de la cita</label>
          <textarea
            id="motivo"
            name="motivo"
            value={formData.motivo}
            onChange={handleChange}
            rows="3"
            placeholder="Describa brevemente el motivo"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition"
        >
          Agendar Cita
        </button>
      </form>
    </div>
  );
};

export default AgendarCita;
