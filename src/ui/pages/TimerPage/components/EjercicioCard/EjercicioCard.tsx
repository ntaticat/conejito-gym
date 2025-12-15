import type { Ejercicio } from "../../../../../data/interfaces/ejercicio.interface";

interface EjercicioCardProps {
  ejercicio: Ejercicio;
}

export const EjercicioCard = ({ ejercicio }: EjercicioCardProps) => {
  return (
    <div className="w-full border rounded-2xl grid grid-cols-1 xl:grid-cols-2 overflow-hidden">
      <p className="xl:col-span-2 text-center font-semibold p-4">
        {ejercicio.nombre}
      </p>

      <div className="aspect-square overflow-hidden bg-transparent p-10">
        <img
          src={ejercicio.imagenUrl}
          alt={ejercicio.nombre}
          className="w-full h-full object-contain"
        />
      </div>
      <div className="p-4">
        <div className="max-w-md rounded-2xl">
          {/* <!-- Header --> */}
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Dead Bug</h2>
          </div>

          <div className="mb-4">
            <span className="rounded-full text-xs font-semibold">Core</span>
          </div>

          {/* <!-- Descripción --> */}
          <p className="mb-4 text-sm ">
            Ejercicio de estabilidad del core que mejora la coordinación y
            protege la zona lumbar manteniendo la espalda baja en contacto con
            el suelo.
          </p>

          {/* <!-- Información clave --> */}
          <div className="mb-4 grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-lg">
              <p className="">Músculos</p>
              <p className="font-semibold">Abdomen, core profundo</p>
            </div>

            <div className="rounded-lg">
              <p className="">Nivel</p>
              <p className="font-semibold">Principiante</p>
            </div>

            <div className="rounded-lg">
              <p className="">Equipo</p>
              <p className="font-semibold">Sin equipo</p>
            </div>

            <div className="rounded-lg">
              <p className="">Tipo</p>
              <p className="font-semibold">Estabilidad</p>
            </div>
          </div>

          {/* <!-- Instrucciones --> */}
          <div className="mb-4">
            <h3 className="mb-2 text-sm font-semibold uppercase">Ejecución</h3>
            <ol className="list-inside list-decimal space-y-1 text-sm ">
              <li>Acostado boca arriba, brazos y piernas en 90°.</li>
              <li>
                Activa el abdomen y presiona la zona lumbar contra el suelo.
              </li>
              <li>Extiende brazo y pierna opuestos de forma controlada.</li>
              <li>Regresa y alterna lados.</li>
            </ol>
          </div>

          {/* <!-- Recomendaciones --> */}
          <div className="rounded-lg text-sm">
            <p className="font-semibold mb-2">Tip</p>
            <p>
              Mantén el core activo todo el tiempo y evita arquear la espalda
              baja.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
