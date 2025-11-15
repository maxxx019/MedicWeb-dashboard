// src/app/page.tsx
import CardProximaCita from "./components/dashboard/CardProximaCita";
import NuevosMedicos from "./components/dashboard/NuevosMedicos";
import CitasRecientes from "./components/dashboard/CitasRecientes";

export default function Home() {
  return (
    <div className="space-y-6">
      <CardProximaCita />
      <NuevosMedicos />
      <CitasRecientes />
    </div>
  );
}
