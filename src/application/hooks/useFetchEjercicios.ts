import { useEffect, useState } from "react";
import type { Ejercicio } from "../../data/interfaces/ejercicio.interface";

export const useFetchEjercicios = () => {
    const [ejercicios, setEjercicios] = useState<Ejercicio[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = () => {
            setLoading(true);
            const data: Ejercicio[] = [
                {
                    nombre: "Ejercicio #1",
                    imagenUrl:
                        "https://cdn.shopify.com/s/files/1/1490/1130/files/glute_bridge_480x480.jpg?v=1694622200",
                    orden: 1,
                },
                {
                    nombre: "Ejercicio #2",
                    imagenUrl:
                        "https://static.strengthlevel.com/images/exercises/dumbbell-bulgarian-split-squat/dumbbell-bulgarian-split-squat-800.jpg",
                    orden: 2,
                },
                {
                    nombre: "Ejercicio #3",
                    imagenUrl:
                        "https://kinxlearning.com/cdn/shop/files/Pushup_1400x.jpg?v=1705765225",
                    orden: 3,
                },
            ];

            setEjercicios(data);
            setLoading(false);
        }

        fetchData();
    }, []);

    return { ejercicios, loading }
};