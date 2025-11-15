import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import RightPanel from "./components/layout/RightPanel";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Round" rel="stylesheet" />
      </head>
      <body className="bg-gray-50 dark:bg-neutral-900 min-h-screen flex">
        {/* Sidebar fijo */}
        <Sidebar />

        {/* Contenido */}
        <div className="flex flex-col flex-1 px-10 py-6">
          <Navbar />

          <main className="mt-6 w-full max-w-7xl">
            {children}
          </main>
        </div>

        {/* Panel lateral derecho */}
        <RightPanel />
      </body>
    </html>
  );
}
