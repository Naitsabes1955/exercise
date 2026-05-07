import { Route } from "@/src/types/route";

export const mockRoutes: Route[] = [
    {
        id: 1,
        name: "Ruta Centro",
        color: "blue",
        coordinates: [
            [6.2442, -75.5812],
            [6.2450, -75.5805],
            [6.2460, -75.5790],
            [6.2470, -75.5775],
            [6.2485, -75.5760],
            [6.2500, -75.5745],
            [6.2520, -75.5730],
        ],
    },

    {
        id: 2,
        name: "Ruta Poblado",
        color: "red",
        coordinates: [
            [6.2100, -75.5700],
            [6.2200, -75.5650],
            [6.2300, -75.5600],
        ],
    },
];