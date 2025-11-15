// src/app/components/dashboard/NuevosMedicos.tsx
const doctors = [
  { name: "Dr. Carlos", specialty: "Pediatría" },
  { name: "Dra. Elena", specialty: "Ginecología" },
  { name: "Dr. Miguel", specialty: "Dermatología" },
  { name: "Buscar Más", specialty: "Explorar" },
];

export default function NuevosMedicos() {
  return (
    <div className="bg-neutral-800 rounded-2xl shadow-md p-6">
      <h3 className="text-xl font-semibold text-slate-100 mb-6">Nuevos Médicos</h3>

      <div className="grid grid-cols-4 gap-6">
        {doctors.map((d) => (
          <div key={d.name} className="text-center">
            <div className="w-20 h-20 rounded-full mx-auto mb-3 bg-gradient-to-tr from-blue-400 to-indigo-400 shadow-sm flex items-center justify-center"></div>
            <div className="font-medium text-slate-100">{d.name}</div>
            <div className="text-xs text-slate-400">{d.specialty}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
