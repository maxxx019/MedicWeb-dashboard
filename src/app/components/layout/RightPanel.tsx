"use client";

export default function RightPanel() {
  return (
    <aside className="w-80 bg-neutral-800 shadow-md border-l border-neutral-700 p-6 flex flex-col gap-8 rounded-xl">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-100">
          Próximas Citas
        </h3>

        {/* Botón tema */}
        <button className="p-2 rounded-full hover:bg-neutral-700 transition">
          <span className="material-icons-round text-slate-300">
            dark_mode
          </span>
        </button>
      </div>

      {/* Lista de próximas citas */}
      <div className="space-y-5">
        
        {/* Tarjeta */}
        <div className="p-4 bg-neutral-700 rounded-xl border border-neutral-600">
          <div className="flex items-start gap-3">
            <span className="material-icons-round text-blue-400">notifications</span>

            <div>
              <p className="font-semibold text-slate-100">
                Dr. Ana López
              </p>
              <p className="text-xs text-slate-400">
                Cardiología · Mañana, 10:00 AM
              </p>
            </div>
          </div>
        </div>

        {/* Tarjeta */}
        <div className="p-4 bg-neutral-700 rounded-xl border border-neutral-600">
          <div className="flex items-start gap-3">
            <span className="material-icons-round text-slate-400">schedule</span>

            <div>
              <p className="font-semibold text-slate-100">
                Dra. Elena Ruiz
              </p>
              <p className="text-xs text-slate-400">
                Oftalmología · 16/11/2025, 2:30 PM
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Botón principal */}
      <button className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white transition font-medium">
        <span className="material-icons-round">add</span>
        Agendar nueva cita
      </button>
    </aside>
  );
}
