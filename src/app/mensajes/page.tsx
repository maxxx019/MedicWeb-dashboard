// src/app/mensajes/page.tsx

"use client";
import { useState } from "react";

export default function MensajesPage() {
  const conversaciones = [
    {
      id: 1,
      nombre: "Dr. Carlos Peña",
      ultima: "Recuerda tomar tu medicación",
      hora: "10:32 AM",
    },
    {
      id: 2,
      nombre: "Dra. Elena Gómez",
      ultima: "Nos vemos mañana en consulta",
      hora: "Ayer",
    },
    {
      id: 3,
      nombre: "Dra. Sofía García",
      ultima: "Resultados listos para revisión",
      hora: "Mar",
    },
  ];

  const mensajesChat = [
    { id: 1, tipo: "recibido", texto: "Hola, ¿cómo te sientes hoy?" },
    { id: 2, tipo: "enviado", texto: "Mucho mejor, gracias por preguntar." },
    { id: 3, tipo: "recibido", texto: "Perfecto, continúa con el tratamiento." },
  ];

  const [activo, setActivo] = useState(1);
  const [mensaje, setMensaje] = useState("");

  const enviarMensaje = () => {
    if (!mensaje.trim()) return;
    setMensaje("");
  };

  return (
    <div className="flex h-full p-6 text-light gap-6">

      {/* SIDEBAR DE CONVERSACIONES */}
      <div className="w-80 bg-neutral-800 border border-neutral-700 rounded-2xl p-4">
        <h2 className="text-xl font-semibold mb-4">Conversaciones</h2>

        <div className="space-y-2">
          {conversaciones.map((conv) => (
            <div
              key={conv.id}
              onClick={() => setActivo(conv.id)}
              className={`p-3 rounded-xl cursor-pointer transition border ${
                activo === conv.id
                  ? "bg-neutral-700 border-blue-500"
                  : "bg-neutral-800 border-neutral-700 hover:bg-neutral-750"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
                  <span className="material-icons-round text-white" style={{ fontSize: 20 }}>person</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{conv.nombre}</h3>
                  <p className="text-sm text-slate-300">{conv.ultima}</p>
                </div>
                <span className="text-xs text-slate-400">{conv.hora}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CHAT */}
      <div className="flex-1 bg-neutral-800 border border-neutral-700 rounded-2xl p-4 flex flex-col">
        {/* ENCABEZADO */}
        <div className="border-b border-neutral-700 pb-3 mb-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
            <span className="material-icons-round text-white" style={{ fontSize: 20 }}>person</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold">
              {conversaciones.find((c) => c.id === activo)?.nombre}
            </h3>
            <p className="text-sm text-slate-400">En línea</p>
          </div>
        </div>

        {/* MENSAJES */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-4">
          {mensajesChat.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.tipo === "enviado" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                  msg.tipo === "enviado"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-neutral-700 text-slate-200 rounded-bl-none"
                }`}
              >
                {msg.texto}
              </div>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="mt-4 flex items-center gap-2">
          <input
            type="text"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            placeholder="Escribe un mensaje..."
            className="flex-1 px-4 py-2 rounded-xl bg-neutral-700 border border-neutral-600 text-light outline-none focus:ring-2 ring-blue-500"
          />

          <button
            onClick={enviarMensaje}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl text-white flex items-center gap-1 transition"
          >
            <span className="material-icons-round" style={{ fontSize: 20 }}>send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
