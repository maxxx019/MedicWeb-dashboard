

export default function CitasPage() {
  const citas = [
    {
      id: 1,
      doctor: "Dr. Luis Martínez",
      especialidad: "Neurología",
      fecha: "10/11/2025",
      hora: "10:30 AM",
      estado: "Completada" as const,
    },
    {
      id: 2,
      doctor: "Dra. Sofía García",
      especialidad: "Oftalmología",
      fecha: "05/11/2025",
      hora: "2:00 PM",
      estado: "Cancelada" as const,
    },
    {
      id: 3,
      doctor: "Dr. Javier Ruiz",
      especialidad: "Ortopedia",
      fecha: "01/11/2025",
      hora: "8:00 AM",
      estado: "Pendiente" as const,
    },
  ];

  const estadoColor: Record<string, string> = {
    Completada: "text-green-400",
    Cancelada: "text-red-400",
    Pendiente: "text-yellow-400",
  };

  return (
    <div className="p-6 text-light">
      <h1 className="text-3xl font-bold mb-4">Mis Citas</h1>
      <p className="text-slate-300 mb-10">
        Gestiona todas tus citas médicas aquí.
      </p>

      {/* LISTA DE CITAS */}
      <div className="space-y-4">
        {citas.map((cita) => (
          <div
            key={cita.id}
            className="bg-neutral-800 border border-neutral-700 rounded-2xl p-5 shadow-sm hover:bg-neutral-750 transition"
          >
            <div className="flex justify-between items-center">
              {/* INFO */}
              <div>
                <h3 className="text-xl font-semibold">{cita.doctor}</h3>
                <p className="text-slate-400 text-sm">{cita.especialidad}</p>

                <div className="flex items-center gap-3 mt-3 text-slate-300 text-sm">
                  <span className="flex items-center gap-1">
                    <span className="material-icons-round" style={{ fontSize: 18 }}>calendar_today</span> {cita.fecha}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-icons-round" style={{ fontSize: 18 }}>schedule</span> {cita.hora}
                  </span>
                  <span
                    className={`ml-3 font-semibold ${estadoColor[cita.estado]}`}
                  >
                    {cita.estado}
                  </span>
                </div>
              </div>

              {/* ACCIÓN */}
              <button className="px-4 py-2 rounded-xl text-sm border border-blue-500/40 text-blue-400 hover:bg-blue-500/10 transition">
                Ver detalles
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
