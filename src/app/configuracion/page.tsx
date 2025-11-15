
export default function ConfiguracionPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-dark dark:text-light mb-2">
        Configuración
      </h1>
      <p className="text-info-dark dark:text-light">
        Personaliza la aplicación y ajusta tus preferencias.
      </p>

      {/* Preferencias de la Aplicación */}
      <div className="bg-neutral-100 dark:bg-neutral-800 rounded-2xl p-6 shadow-sm border border-neutral-200 dark:border-neutral-700">
        <h2 className="text-xl font-semibold text-dark dark:text-light mb-4">
          Preferencias de la Aplicación
        </h2>

        <ul className="space-y-4">
          <li className="flex justify-between items-center">
            <span className="text-dark dark:text-light">Idioma</span>
            <select className="bg-neutral-200 dark:bg-neutral-700 p-2 rounded-xl text-dark dark:text-light border border-neutral-300 dark:border-neutral-600">
              <option>Español</option>
              <option>Inglés</option>
            </select>
          </li>

          <li className="flex justify-between items-center">
            <span className="text-dark dark:text-light">Notificaciones</span>
            <button className="px-4 py-1 rounded-xl bg-primary text-white text-sm">
              Configurar
            </button>
          </li>

          <li className="flex justify-between items-center">
            <span className="text-dark dark:text-light">Privacidad</span>
            <button className="px-4 py-1 rounded-xl bg-primary text-white text-sm">
              Ajustar
            </button>
          </li>
        </ul>
      </div>

     
      <div className="bg-neutral-100 dark:bg-neutral-800 rounded-2xl p-6 shadow-sm border border-neutral-200 dark:border-neutral-700">
        <h2 className="text-xl font-semibold text-dark dark:text-light mb-4">
          Seguridad
        </h2>

        <ul className="space-y-4">
          <li className="flex justify-between items-center">
            <span className="text-dark dark:text-light">Cambiar contraseña</span>
            <button className="px-4 py-1 rounded-xl bg-primary text-white text-sm">
              Actualizar
            </button>
          </li>

          <li className="flex justify-between items-center">
            <span className="text-dark dark:text-light">Ver actividad reciente</span>
            <button className="px-4 py-1 rounded-xl bg-primary text-white text-sm">
              Ver
            </button>
          </li>

          <li className="flex justify-between items-center">
            <span className="text-dark dark:text-light">Doble autenticación (2FA)</span>
            <button className="px-4 py-1 rounded-xl bg-primary text-white text-sm">
              Configurar
            </button>
          </li>
        </ul>
      </div>

      
      <div className="bg-neutral-100 dark:bg-neutral-800 rounded-2xl p-6 shadow-sm border border-neutral-200 dark:border-neutral-700">
        <h2 className="text-xl font-semibold text-red-400 mb-4">
          Zona de Peligro
        </h2>

        <p className="text-sm text-slate-400 dark:text-slate-300 mb-4">
          Acciones sensibles. Procede con precaución.
        </p>

        <button className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm w-full">
          Eliminar Cuenta Permanente
        </button>
      </div>
    </div>
  );
}
