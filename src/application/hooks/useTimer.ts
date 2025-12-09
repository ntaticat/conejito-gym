import { useEffect, useRef, useState } from "react";
import type { TimeStateType } from "../../data/types/time-state.type";

export const useTimer = ({
    initialState = "ACTIVO",
    descansoDuration = 60,
    onDescansoFinish,
}: {
    initialState?: TimeStateType;
    descansoDuration?: number;
    onDescansoFinish?: () => void;
}) => {
    const [seconds, setSeconds] = useState(0);
    const [running, setRunning] = useState(true);
    const [timeState, setTimeState] = useState<TimeStateType>(initialState);

    const intervalRef = useRef<number>(undefined);

    useEffect(() => {
        clearInterval(intervalRef.current);

        if (!running) return;

        intervalRef.current = window.setInterval(() => {
            setSeconds((s) => {
                if (timeState === "DESCANSANDO") {

                    if (s === 1 && onDescansoFinish) {
                        onDescansoFinish();
                    }

                    return Math.max(s - 1, 0)
                }
                if (timeState === "ACTIVO") {
                    return s + 1;
                };

                return s;
            });
        }, 1000);

        return () => clearInterval(intervalRef.current);
    }, [running, timeState, onDescansoFinish]);

    const pausar = () => {
        setRunning(false);
        setTimeState("PAUSADO");
    };

    const reanudar = () => {
        setRunning(true);
        setTimeState("ACTIVO");
    };

    const reiniciar = () => {
        setSeconds(0);
        setRunning(true);
        setTimeState("ACTIVO");
    };

    const finalizar = () => {
        setSeconds(0);
        setRunning(false);
        setTimeState("INACTIVO");
    };

    const descansar = () => {
        setSeconds(descansoDuration);
        setRunning(true);
        setTimeState("DESCANSANDO");
    };

    return {
        seconds,
        running,
        timeState,
        pausar,
        reanudar,
        reiniciar,
        finalizar,
        descansar,
        setTimeState,
        setSeconds,
    };
};