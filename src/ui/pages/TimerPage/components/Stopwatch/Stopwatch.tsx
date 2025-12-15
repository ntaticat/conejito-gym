import type { TimeStateType } from "../../../../../data/types/time-state.type";
import { formatTime } from "../../../../../data/utils/formatTime";

interface StopwatchProps {
  time: number;
  state: TimeStateType;
}

export const Stopwatch = ({ time, state }: StopwatchProps) => {
  const COLORS: Record<TimeStateType, string> = {
    DESCANSANDO: "bg-blue-200 text-blue-800",
    PAUSADO: "bg-yellow-200 text-yellow-800",
    ACTIVO: "bg-green-200 text-green-800",
    INACTIVO: "bg-gray-200 text-black",
  };

  return (
    <div className="w-full">
      <div
        className={`w-full py-4 text-center rounded-xl font-semibold text-8xl ${COLORS[state]}`}
      >
        {formatTime(time)}
      </div>
    </div>
  );
};
