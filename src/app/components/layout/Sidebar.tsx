"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href;
  };
  return (
    <aside className="w-64 min-h-screen bg-white dark:bg-neutral-800 border-r border-slate-200 dark:border-neutral-700 p-6 flex flex-col shadow-sm">
      
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8 select-none">
        <span className="material-icons-round text-3xl text-blue-600">medical_services</span>
        <div>
          <h1 className="text-xl font-semibold text-blue-700 dark:text-blue-400">
            Medic<span className="text-slate-600 dark:text-slate-300">Web</span>
          </h1>
          <p className="text-xs text-slate-400 dark:text-slate-500">Salud Integral</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 space-y-1">
        <Link href="/" className={`flex items-center gap-3 p-3 rounded-lg transition ${
          isActive("/") 
            ? "bg-blue-600 text-white shadow-md" 
            : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-700"
        }`}>
          <span className="material-icons-round">home</span>
          <span>Inicio</span>
        </Link>

        <Link href="/citas" className={`flex items-center gap-3 p-3 rounded-lg transition ${
          isActive("/citas") 
            ? "bg-blue-600 text-white shadow-md" 
            : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-700"
        }`}>
          <span className="material-icons-round">calendar_today</span>
          <span>Citas</span>
        </Link>

        <Link href="/mensajes" className={`flex items-center gap-3 p-3 rounded-lg transition relative ${
          isActive("/mensajes") 
            ? "bg-blue-600 text-white shadow-md" 
            : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-700"
        }`}>
          <span className="material-icons-round">chat</span>
          <span>Mensajes</span>
          <span className="ml-auto text-xs bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center">
            5
          </span>
        </Link>

        <Link href="/historial" className={`flex items-center gap-3 p-3 rounded-lg transition ${
          isActive("/historial") 
            ? "bg-blue-600 text-white shadow-md" 
            : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-700"
        }`}>
          <span className="material-icons-round">history</span>
          <span>Historial</span>
        </Link>

        <Link href="/perfil" className={`flex items-center gap-3 p-3 rounded-lg transition ${
          isActive("/perfil") 
            ? "bg-blue-600 text-white shadow-md" 
            : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-700"
        }`}>
          <span className="material-icons-round">person</span>
          <span>Perfil</span>
        </Link>

        <Link href="/configuracion" className={`flex items-center gap-3 p-3 rounded-lg transition ${
          isActive("/configuracion") 
            ? "bg-blue-600 text-white shadow-md" 
            : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-700"
        }`}>
          <span className="material-icons-round">settings</span>
          <span>Configuración</span>
        </Link>
      </nav>

      {/* Cerrar sesión */}
      <button className="w-full flex items-center gap-3 p-3 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30">
        <span className="material-icons-round">logout</span>
        <span>Cerrar Sesión</span>
      </button>
    </aside>
  );
}
