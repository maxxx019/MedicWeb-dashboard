// src/app/historial/page.tsx

"use client";

import { useState } from "react";

export default function HistorialPage() {
  const [filtro, setFiltro] = useState("");

  const historial = [
    {
      id: 1,
      doctor: "Dr. Luis Martínez",
      especialidad: "Neurología",
      fecha: "10/11/2025",
      tipo: "Consulta",
      estado: "Completada",
    },
    {
      id: 2,
      doctor: "Dra. Sofía García",
      especialidad: "Oftalmología",
      fecha: "05/11/2025",
      tipo: "Examen",
      estado: "Pendiente",
    },
    {
      id: 3,
      doctor: "Dr. Javier Ruiz",
      especialidad: "Ortopedia",
      fecha: "01/11/2025",
      tipo: "Consulta",
      estado: "Completada",
    },
  ];

  const filtrado = historial.filter((i) =>
    i.doctor.toLowerCase().includes(filtro.toLowerCase()) ||
    i.especialidad.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="p-6 text-light">

      {/* Título */}
      <h1 className="text-3xl font-bold mb-4">Historial Médico</h1>
      <p className="text-slate-300 mb-6">Consulta tu historial médico completo.</p>

      {/* Resumen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

        <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-5 flex items-center gap-4">
          <div className="p-3 bg-blue-600 rounded-xl text-white">
            <span className="material-icons-round text-white" style={{ fontSize: 24 }}>healing</span>
          </div>
          <div>
            <p className="text-slate-400 text-sm">Consultas Totales</p>
            <h2 className="text-xl font-semibold">32</h2>
          </div>
        </div>

        <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-5 flex items-center gap-4">
          <div className="p-3 bg-green-600 rounded-xl text-white">
            <span className="material-icons-round text-white" style={{ fontSize: 24 }}>description</span>
          </div>
          <div>
            <p className="text-slate-400 text-sm">Exámenes Realizados</p>
            <h2 className="text-xl font-semibold">14</h2>
          </div>
        </div>

        <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-5 flex items-center gap-4">
          <div className="p-3 bg-purple-600 rounded-xl text-white">
            <span className="material-icons-round text-white" style={{ fontSize: 24 }}>calendar_month</span>
          </div>
          <div>
            <p className="text-slate-400 text-sm">Última Visita</p>
            <h2 className="text-xl font-semibold">10/11/2025</h2>
          </div>
        </div>

      </div>

      {/* Buscador */}
      <div className="relative w-full md:w-96 mb-6">
        <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" style={{ fontSize: 20 }}>search</span>
        <input
          type="text"
          placeholder="Buscar por doctor o especialidad..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="w-full bg-neutral-800 border border-neutral-700 text-light px-10 py-3 rounded-xl outline-none focus:ring-2 ring-blue-500"
        />
      </div>

      {/* Tabla de historial */}
      <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-5 overflow-x-auto">

        <table className="w-full text-left">
          <thead>
            <tr className="text-slate-300 border-b border-neutral-700">
              <th className="pb-3">Doctor</th>
              <th className="pb-3">Especialidad</th>
              <th className="pb-3">Fecha</th>
              <th className="pb-3">Tipo</th>
              <th className="pb-3">Estado</th>
              <th className="pb-3">Detalles</th>
            </tr>
          </thead>

          <tbody className="text-slate-200">
            {filtrado.map((item) => (
              <tr key={item.id} className="border-b border-neutral-700/60">
                <td className="py-3">{item.doctor}</td>
                <td>{item.especialidad}</td>
                <td>{item.fecha}</td>
                <td>{item.tipo}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-xl text-sm ${
                      item.estado === "Completada"
                        ? "bg-green-600/40 text-green-300"
                        : "bg-yellow-600/40 text-yellow-300"
                    }`}
                  >
                    {item.estado}
                  </span>
                </td>
                <td>
                  <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-xl text-white text-sm transition">
                    Ver
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}
