import { useState } from "react";
import type { Ejercicio } from "../../data/interfaces/ejercicio.interface";

export const useEjercicios = (lista: Ejercicio[]) => {
    const [index, setIndex] = useState(0);

    const actual = lista[index];

    const siguiente = () => {
        setIndex((i) => Math.min(i + 1, lista.length - 1));
    };
    const anterior = () => {
        setIndex((i) => Math.max(i - 1, 0));
    };

    return {
        actual,
        index,
        total: lista.length,
        siguiente,
        anterior,
        puedeAvanzar: index < lista.length - 1,
        puedeRetroceder: index > 0,
    };
};