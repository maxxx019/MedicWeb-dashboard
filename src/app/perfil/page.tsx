"use client";
import { useState, useRef } from "react";

export default function PerfilPage() {
  const [profile, setProfile] = useState({
    nombre: "Max",
    correo: "usuario@example.com",
    telefono: "+57 300 000 0000",
    nacimiento: "1990-01-01",
    alergias: "Ninguna",
    tipoSangre: "O+",
  });

  const [avatar, setAvatar] = useState(
    "https://ui-avatars.com/api/?name=Max&size=200&background=0f172a&color=fff"
  );

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleChange = (e: any) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // Cargar imagen real
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setAvatar(url);
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <h1 className="text-3xl font-bold text-dark dark:text-light">
        Mi Perfil
      </h1>
      <p className="text-info-dark dark:text-light">
        Administra tu información personal y médica.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Panel lateral */}
        <div className="bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl p-6 shadow-sm flex flex-col items-center">
          
          {/* Imagen del usuario */}
          <img
            src={avatar}
            alt="Usuario"
            className="w-32 h-32 rounded-full shadow-lg mb-4 object-cover"
          />

          <h2 className="text-xl font-semibold text-dark dark:text-light">
            {profile.nombre}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Paciente Premium
          </p>

          {/* Botón que abre el input file */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="mt-5 px-4 py-2 rounded-xl bg-primary text-white hover:bg-primary-dark transition"
          >
            Cambiar foto
          </button>

          {/* Input oculto */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
          />
        </div>

        {/* Formulario */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Info Personal */}
          <div className="bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-dark dark:text-light mb-4">
              Información Personal
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-slate-500 dark:text-slate-300">Nombre</label>
                <input
                  name="nombre"
                  value={profile.nombre}
                  onChange={handleChange}
                  className="mt-1 w-full p-3 rounded-xl bg-neutral-200 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 text-dark dark:text-light"
                />
              </div>

              <div>
                <label className="text-sm text-slate-500 dark:text-slate-300">Correo</label>
                <input
                  name="correo"
                  value={profile.correo}
                  onChange={handleChange}
                  className="mt-1 w-full p-3 rounded-xl bg-neutral-200 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 text-dark dark:text-light"
                />
              </div>

              <div>
                <label className="text-sm text-slate-500 dark:text-slate-300">Teléfono</label>
                <input
                  name="telefono"
                  value={profile.telefono}
                  onChange={handleChange}
                  className="mt-1 w-full p-3 rounded-xl bg-neutral-200 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 text-dark dark:text-light"
                />
              </div>

              <div>
                <label className="text-sm text-slate-500 dark:text-slate-300">Fecha de nacimiento</label>
                <input
                  type="date"
                  name="nacimiento"
                  value={profile.nacimiento}
                  onChange={handleChange}
                  className="mt-1 w-full p-3 rounded-xl bg-neutral-200 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 text-dark dark:text-light"
                />
              </div>
            </div>
          </div>

          {/* Info médica */}
          <div className="bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-dark dark:text-light mb-4">
              Información Médica
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-slate-500 dark:text-slate-300">Alergias</label>
                <input
                  name="alergias"
                  value={profile.alergias}
                  onChange={handleChange}
                  className="mt-1 w-full p-3 rounded-xl bg-neutral-200 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 text-dark dark:text-light"
                />
              </div>

              <div>
                <label className="text-sm text-slate-500 dark:text-slate-300">Tipo de sangre</label>
                <select
                  name="tipoSangre"
                  value={profile.tipoSangre}
                  onChange={handleChange}
                  className="mt-1 w-full p-3 rounded-xl bg-neutral-200 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 text-dark dark:text-light"
                >
                  <option>O+</option>
                  <option>O-</option>
                  <option>A+</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>B-</option>
                  <option>AB+</option>
                  <option>AB-</option>
                </select>
              </div>
            </div>
          </div>

          {/* Botón guardar */}
          <button className="w-full py-3 rounded-xl bg-primary text-white text-lg font-medium hover:bg-primary-dark transition shadow-md">
            Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  );
}
