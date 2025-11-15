"use client";
import React from "react";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between bg-white dark:bg-neutral-800 shadow-sm rounded-xl px-6 py-4 border border-slate-200 dark:border-neutral-700">
      {/* Títulos */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Dashboard
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Bienvenido a tu panel de control
        </p>
      </div>

      {/* Usuario + Notificaciones */}
      <div className="flex items-center gap-6">
        
        {/* Botón de notificaciones */}
        <button className="relative p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-neutral-700 transition">
          <span className="material-icons-round text-slate-700 dark:text-slate-200">
            notifications
          </span>

          {/* Badge */}
          <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-red-500 text-[10px] text-white">
            3
          </span>
        </button>

        {/* Info del usuario */}
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
            M
          </div>

          {/* Nombre */}
          <div className="text-right">
            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
              María García
            </div>
            <div className="text-xs text-blue-600 dark:text-blue-400">
              Paciente Premium
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
