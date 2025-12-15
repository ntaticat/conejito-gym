import { faBed, faGear } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface DescansoPanelProps {
  time: number;
  setTime: (time: number) => void;
  onDescansar: () => void;
  showConfig: boolean;
  toggleConfig: () => void;
}

export const DescansoPanel = ({
  time,
  setTime,
  onDescansar,
  showConfig,
  toggleConfig,
}: DescansoPanelProps) => {
  const onClickTimeBtn = (time: number) => {
    setTime(time);
    toggleConfig();
  };

  const onClickDescansar = () => {
    onDescansar();
    if (showConfig) {
      toggleConfig();
    }
  };

  return (
    <>
      <div className="w-full grid grid-cols-6 gap-4">
        {/* Botón para descansar */}
        <button
          className="col-span-5 py-2 border rounded-xl text-center transition cursor-pointer hover:bg-blue-200 active:bg-blue-300"
          onClick={onClickDescansar}
        >
          <FontAwesomeIcon icon={faBed} /> Descansar
        </button>
        {/* Botón de configuración de descanso */}
        <button
          onClick={toggleConfig}
          className={`w-full py-2 border rounded-xl transition cursor-pointer hover:bg-blue-200 active:bg-blue-300 ${
            showConfig && "bg-blue-200"
          }`}
        >
          <FontAwesomeIcon icon={faGear} />
        </button>
      </div>
      {showConfig && (
        <div className="w-full grid grid-cols-5 gap-4 py-3 border-y-2 border-neutral-300">
          {/* Tiempos para descanso */}
          <p className="col-span-5 text-sm text-neutral-500">
            El próximo descanso será de:
          </p>
          <button
            onClick={() => onClickTimeBtn(30)}
            className={`w-full py-2 border rounded-xl transition cursor-pointer hover:bg-blue-200 active:bg-blue-300 ${
              time === 30 && "bg-blue-200"
            }`}
          >
            30 s
          </button>
          <button
            onClick={() => onClickTimeBtn(60)}
            className={`w-full py-2 border rounded-xl transition cursor-pointer hover:bg-blue-200 active:bg-blue-300 ${
              time === 60 && "bg-blue-200"
            }`}
          >
            1 m
          </button>
          <button
            onClick={() => onClickTimeBtn(120)}
            className={`w-full py-2 border rounded-xl transition cursor-pointer hover:bg-blue-200 active:bg-blue-300 ${
              time === 120 && "bg-blue-200"
            }`}
          >
            2 m
          </button>
          <button
            onClick={() => onClickTimeBtn(180)}
            className={`w-full py-2 border rounded-xl transition cursor-pointer hover:bg-blue-200 active:bg-blue-300 ${
              time === 180 && "bg-blue-200"
            }`}
          >
            3 m
          </button>
          <button
            onClick={() => onClickTimeBtn(300)}
            className={`w-full py-2 border rounded-xl transition cursor-pointer hover:bg-blue-200 active:bg-blue-300 ${
              time === 300 && "bg-blue-200"
            }`}
          >
            5 m
          </button>
        </div>
      )}
    </>
  );
};
