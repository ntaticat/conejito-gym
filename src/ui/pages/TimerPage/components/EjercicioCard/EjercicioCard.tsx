import type { Ejercicio } from "../../../../../data/interfaces/ejercicio.interface";

interface EjercicioCardProps {
  ejercicio: Ejercicio;
}

export const EjercicioCard = ({ ejercicio }: EjercicioCardProps) => {
  return (
    <div className="w-full border rounded-2xl p-4 mt-2">
      <p className="text-center font-semibold mb-2">{ejercicio.nombre}</p>

      <div className="w-full aspect-square border overflow-hidden bg-gray-100">
        <img
          src={ejercicio.imagenUrl}
          alt={ejercicio.nombre}
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
};
