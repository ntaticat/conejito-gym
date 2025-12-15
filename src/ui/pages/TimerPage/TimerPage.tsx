import { useTimer } from "../../../application/hooks/useTimer";
import { useFetchEjercicios } from "../../../application/hooks/useFetchEjercicios";
import { useEjercicios } from "../../../application/hooks/useEjercicios";
import { useState } from "react";
import { EjercicioCard } from "./components/EjercicioCard/EjercicioCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBolt,
  faMinus,
  faPause,
  faPlay,
  faPlus,
  faRotateLeft,
} from "@fortawesome/free-solid-svg-icons";
import { Stopwatch } from "./components/Stopwatch/Stopwatch";
import { DescansoPanel } from "./components/DescansoPanel/DescansoPanel";
import { EjercicioPanel } from "./components/EjercicioPanel/EjercicioPanel";

export const TimerPage = () => {
  const [descansoTime, setDescansoTime] = useState(60);
  const [showDescansoConfig, toggleDescansoConfig] = useState(false);
  const [reps, setReps] = useState<number>(10);
  const [showSaveInfo, toggleSaveInfo] = useState(true);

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

  const incrementReps = () => {
    setReps((prev) => {
      const newValue = Math.min(prev + 1, 100);
      return newValue;
    });
  };

  const decrementReps = () => {
    setReps((prev) => {
      const newValue = Math.max(prev - 1, 0);
      return newValue;
    });
  };

  if (loading) return <p>Cargando ejercicios...</p>;

  return (
    <div className="w-full h-screen flex justify-center items-start bg-gray-100 p-5 box-border overflow-auto">
      <div className="xl:w-10/12 bg-white rounded-3xl p-6 shadow-md grid lg:grid-cols-3 gap-10">
        <div className="xl:col-span-1 flex flex-col gap-10">
          {/* Controles para pausar, reiniciar cuenta o automatizar descanso, series y repeticiones de ejercicios */}
          <div className="w-full grid grid-cols-5 gap-4">
            {/* Automático */}
            <button
              className="w-full p-2 border rounded-xl text-center hover:bg-gray-50 disabled:bg-gray-200"
              disabled
            >
              <FontAwesomeIcon icon={faBolt} />
            </button>

            {/* Pausar o Reanudar */}
            <button
              className="w-full py-2 border rounded-xl text-center hover:bg-gray-50 disabled:bg-gray-200"
              onClick={timeState === "PAUSADO" ? reanudar : pausar}
              disabled={timeState === "DESCANSANDO"}
            >
              {timeState === "PAUSADO" ? (
                <FontAwesomeIcon icon={faPlay} />
              ) : (
                <FontAwesomeIcon icon={faPause} />
              )}
            </button>

            {/* Reiniciar */}
            <button
              className="w-full py-2 border rounded-xl hover:bg-gray-50 disabled:bg-gray-200"
              onClick={reiniciar}
              disabled={timeState === "DESCANSANDO"}
            >
              <FontAwesomeIcon icon={faRotateLeft} />
            </button>
          </div>

          {/* Timer */}
          <Stopwatch time={seconds} state={timeState} />

          {/* Panel de descanso */}
          {timeState !== "DESCANSANDO" && (
            <DescansoPanel
              time={descansoTime}
              setTime={setDescansoTime}
              showConfig={showDescansoConfig}
              toggleConfig={() => toggleDescansoConfig(!showDescansoConfig)}
              onDescansar={descansar}
            />
          )}

          {timeState === "DESCANSANDO" && showSaveInfo && (
            <div className="w-full grid gap-2 border rounded-lg p-4">
              <div className="flex items-center justify-around">
                <p>Repeticiones realizadas: </p>
                <div className="flex gap-2 items-center">
                  <button
                    onClick={decrementReps}
                    className="flex w-10 h-10 border items-center justify-center rounded-lg transition active:scale-95 cursor-pointer hover:bg-neutral-200 active:bg-neutral-300"
                  >
                    <FontAwesomeIcon icon={faMinus} />
                  </button>
                  <input
                    type="number"
                    value={reps}
                    readOnly
                    className="p-3 w-20 rounded-lg border focus:outline-none text-center cursor-default"
                  />
                  <button
                    onClick={incrementReps}
                    className="flex w-10 h-10 border items-center justify-center rounded-lg transition active:scale-95 cursor-pointer hover:bg-neutral-200 active:bg-neutral-300"
                  >
                    <FontAwesomeIcon icon={faPlus} />
                  </button>
                </div>
              </div>
              <button
                onClick={() => toggleSaveInfo(!showSaveInfo)}
                className="py-2 border rounded-xl text-center transition cursor-pointer hover:bg-neutral-200 active:bg-neutral-300"
              >
                Guardar información
              </button>
            </div>
          )}

          {timeState === "DESCANSANDO" && (
            <EjercicioPanel
              onAnterior={anterior}
              onFinalizar={finalizar}
              onReiniciar={reiniciar}
              onSiguiente={siguiente}
              puedeAvanzar={puedeAvanzar}
              puedeRetroceder={puedeRetroceder}
            />
          )}
        </div>

        <div className="lg:col-span-2">
          {/* Vista del ejercicio */}
          <EjercicioCard ejercicio={actual} />
        </div>
      </div>
    </div>
  );
};
