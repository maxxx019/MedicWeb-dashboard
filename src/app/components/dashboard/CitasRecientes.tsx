// src/app/components/dashboard/CitasRecientes.tsx
export default function CitasRecientes() {
  return (
    <div className="bg-neutral-800 rounded-2xl shadow-md p-6">
      <h3 className="text-xl font-semibold text-slate-100 mb-4">Citas Recientes</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400">
              <th className="pb-3">Médico</th>
              <th className="pb-3">Especialidad</th>
              <th className="pb-3">Fecha</th>
              <th className="pb-3">Estado</th>
              <th className="pb-3">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-slate-300">
            <tr className="border-t border-neutral-700">
              <td className="py-3">Dr. Luis Martínez</td>
              <td>Neurología</td>
              <td>10/11/2025</td>
              <td><span className="text-green-600 font-medium">Completada</span></td>
              <td className="text-primary font-medium cursor-pointer">Detalles</td>
            </tr>

            <tr className="border-t border-neutral-700">
              <td className="py-3">Dra. Sofía García</td>
              <td>Oftalmología</td>
              <td>05/11/2025</td>
              <td><span className="text-red-500 font-medium">Cancelada</span></td>
              <td className="text-primary font-medium cursor-pointer">Detalles</td>
            </tr>

            <tr className="border-t border-neutral-700">
              <td className="py-3">Dr. Javier Ruiz</td>
              <td>Ortopedia</td>
              <td>01/11/2025</td>
              <td><span className="text-green-600 font-medium">Completada</span></td>
              <td className="text-primary font-medium cursor-pointer">Detalles</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-5 text-center">
        <button className="text-primary font-semibold hover:underline">Ver todas las citas</button>
      </div>
    </div>
  );
}
