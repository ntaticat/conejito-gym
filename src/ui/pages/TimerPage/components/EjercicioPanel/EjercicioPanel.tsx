import {
  faFlagCheckered,
  faRunning,
  faStepBackward,
  faStepForward,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface EjercicioPanelProps {
  onReiniciar: () => void;
  onSiguiente: () => void;
  onAnterior: () => void;
  onFinalizar: () => void;
  puedeAvanzar: boolean;
  puedeRetroceder: boolean;
}

export const EjercicioPanel = ({
  onReiniciar,
  onSiguiente,
  onAnterior,
  onFinalizar,
  puedeAvanzar,
  puedeRetroceder,
}: EjercicioPanelProps) => {
  return (
    <div className="w-full grid gap-4">
      {/* Series */}
      <button
        className="w-full text-left py-2 border rounded-xl flex flex-wrap justify-between px-5 items-center transition bg-green-100 hover:bg-green-200 active:bg-green-300"
        onClick={onReiniciar}
      >
        <span>Empezar serie</span>
        <FontAwesomeIcon icon={faRunning} />
      </button>

      {/* Siguiente ejercicio */}
      {puedeAvanzar && (
        <button
          className="w-full text-left py-2 border rounded-xl disabled:bg-gray-200 flex flex-wrap justify-between px-5 items-center transition hover:bg-neutral-100 active:bg-neutral-200"
          onClick={onSiguiente}
          disabled={!puedeAvanzar}
        >
          <span>Avanzar al siguiente ejercicio </span>
          <FontAwesomeIcon icon={faStepForward} />
        </button>
      )}

      {/* Anterior ejercicio */}
      {puedeRetroceder && (
        <button
          className="w-full py-2 border rounded-xl disabled:bg-gray-200 flex flex-wrap justify-between px-5 items-center transition hover:bg-neutral-100 active:bg-neutral-200"
          onClick={onAnterior}
          disabled={!puedeRetroceder}
        >
          <span>Retroceder al anterior ejercicio</span>
          <FontAwesomeIcon icon={faStepBackward} />
        </button>
      )}

      {/* Finalizar */}
      <button
        className="w-full py-2 border rounded-xl bg-red-100 hover:bg-red-200 active:bg-red-300 flex flex-wrap justify-between px-5 items-center"
        onClick={onFinalizar}
      >
        <span>Finalizar rutina</span>
        <FontAwesomeIcon icon={faFlagCheckered} />
      </button>
    </div>
  );
};
