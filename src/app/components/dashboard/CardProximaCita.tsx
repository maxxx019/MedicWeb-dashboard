// src/app/components/dashboard/CardProximaCita.tsx
export default function CardProximaCita() {
  return (
    <div className="bg-neutral-800 rounded-2xl shadow-md p-6 flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-400">Próxima Cita</p>
        <h3 className="text-2xl font-bold text-slate-100 mt-1">Dr. Ana López</h3>
        <p className="text-sm text-slate-300 mt-1">Cardiología</p>
        <p className="text-sm text-slate-300">Mañana, 10:00 AM</p>

        <div className="flex gap-3 mt-4">
          <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">Reprogramar</button>
          <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">Cancelar</button>
        </div>
      </div>

      <div className="relative w-28 h-28">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="44" stroke="#E6EEF4" strokeWidth="10" />
          <circle cx="50" cy="50" r="44" stroke="#1B9C85" strokeWidth="8" strokeLinecap="round" strokeDasharray="240" strokeDashoffset="60" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-semibold text-slate-100">En 1 día</span>
        </div>
      </div>
    </div>
  );
}
