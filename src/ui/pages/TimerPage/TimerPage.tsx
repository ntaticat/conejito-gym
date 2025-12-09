import { useTimer } from "../../../application/hooks/useTimer";
import { useFetchEjercicios } from "../../../application/hooks/useFetchEjercicios";
import { useEjercicios } from "../../../application/hooks/useEjercicios";
import { formatTime } from "../../../data/utils/formatTime";
import type { TimeStateType } from "../../../data/types/time-state.type";
import { useState } from "react";
import { EjercicioCard } from "./components/EjercicioCard/EjercicioCard";

export const TimerPage = () => {
  const [descansoTime, setDescansoTime] = useState(60);

  const {
    seconds,
    timeState,
    pausar,
    reanudar,
    reiniciar,
    finalizar,
    descansar,
  } = useTimer({
    descansoDuration: descansoTime,
    onDescansoFinish: () => {
      new Audio("/sounds/KizunaAi.mp3").play();
    },
  });

  const { ejercicios, loading } = useFetchEjercicios();

  const { actual, puedeAvanzar, puedeRetroceder, siguiente, anterior } =
    useEjercicios(ejercicios);

  const COLORS: Record<TimeStateType, string> = {
    DESCANSANDO: "bg-blue-200 text-blue-800",
    PAUSADO: "bg-yellow-200 text-yellow-800",
    ACTIVO: "bg-green-200 text-green-800",
    INACTIVO: "bg-gray-200 text-black",
  };

  if (loading) return <p>Cargando ejercicios...</p>;

  return (
    <div className="w-full h-screen flex justify-center items-start bg-gray-100 p-5 box-border overflow-auto">
      <div className="w-full md:w-8/12 lg:w-6/12 xl:w-4/12 bg-white rounded-3xl p-6 shadow-md flex flex-col items-center gap-4">
        {/* Automático */}
        <button
          className="w-full py-2 border rounded-xl text-center hover:bg-gray-50 disabled:bg-gray-200"
          disabled
        >
          Automático
        </button>

        <div className="w-full">
          <label className="text-sm text-gray-600">
            Tiempo de descanso (segundos):
          </label>
          <input
            type="number"
            min={5}
            className="w-full mt-1 border rounded-xl p-2"
            value={descansoTime}
            onChange={(e) => setDescansoTime(Number(e.target.value))}
          />
        </div>

        {/* Pausar o Reanudar */}
        <button
          className="w-full py-2 border rounded-xl text-center hover:bg-gray-50 disabled:bg-gray-200"
          onClick={timeState === "PAUSADO" ? reanudar : pausar}
          disabled={timeState === "DESCANSANDO"}
        >
          {timeState === "PAUSADO" ? "Reanudar" : "Pausar"}
        </button>

        {/* Descansar */}
        <button
          className="w-full py-2 border rounded-xl text-center hover:bg-gray-50"
          onClick={timeState === "DESCANSANDO" ? reiniciar : descansar}
        >
          {timeState === "DESCANSANDO"
            ? "Continuar con el ejercicio"
            : "Descansar"}
        </button>

        {/* Timer */}
        <div
          className={`w-full py-4 text-center rounded-xl font-semibold text-8xl ${COLORS[timeState]}`}
        >
          {formatTime(seconds)}
        </div>

        <button
          className="w-full py-2 border rounded-xl hover:bg-gray-50"
          onClick={reiniciar}
        >
          Reiniciar ejercicio
        </button>

        {/* Texto descanso */}
        {/* <p className="text-sm text-gray-700 text-center">
          El próximo descanso será
          <br />
          de 1 minuto
        </p> */}

        {/* Vista del ejercicio */}
        <EjercicioCard ejercicio={actual} />

        {/* Controles */}
        <button
          className="w-full py-2 border rounded-xl hover:bg-gray-50 disabled:bg-gray-200"
          onClick={siguiente}
          disabled={!puedeAvanzar}
        >
          Siguiente ejercicio
        </button>

        <button
          className="w-full py-2 border rounded-xl hover:bg-gray-50 disabled:bg-gray-200"
          onClick={anterior}
          disabled={!puedeRetroceder}
        >
          Anterior ejercicio
        </button>

        {/* Finalizar */}
        <button
          className="w-full py-2 border rounded-xl mt-2 bg-gray-100 hover:bg-gray-200"
          onClick={finalizar}
        >
          Finalizar
        </button>
      </div>
    </div>
  );
};
