import { useState, useEffect, useRef } from "react";

export function Tamagotchi() {
    // 1. Estados numéricos (igual que antes) [cite: 106-107]
    const [hunger, setHunger] = useState(50);
    const [happiness, setHappiness] = useState(50);
    const [health, setHealth] = useState(100);

    // 2. Estado para acciones TEMPORALES (comer, dormir)
    const [currentAction, setCurrentAction] = useState(null); // 'eating', 'sleeping', o null

    const timer = useRef();

    // Timer para bajar estadísticas (Correcto) [cite: 109-114]
    useEffect(() => {
        timer.current = setInterval(() => {
            setHappiness(h => Math.max(h - 1, 0));
            setHealth(h => Math.max(h - 1, 0));
            setHunger(h => Math.max(h - 1, 0));
        }, 3000);
        return () => clearInterval(timer.current);
    }, []);

    // 3. ESTADO DERIVADO (Aquí solucionamos el error)
    // No usamos useEffect ni useState. Calculamos la emoción base en cada render.
    const getMood = () => {
        if (health < 30) return "sad";      // Prioridad: Si está enfermo, está triste
        if (happiness > 60) return "happy"; // Si está sano y feliz
        return "neutral";                   // Estado por defecto
    };

    // La imagen final es la acción actual (si existe) O la emoción base
    const currentImage = currentAction || getMood();

    // 4. Funciones de interacción actualizadas
    const feed = () => {
        setHunger(prev => Math.min(prev + 20, 100));
        setHealth(prev => Math.min(prev + 5, 100));
        setHappiness(prev => Math.min(prev + 5, 100));

        // Activamos animación temporal y la quitamos a los 2 segundos
        setCurrentAction("eating");
        setTimeout(() => setCurrentAction(null), 2000);
    };

    const play = () => {
        setHappiness(prev => Math.min(prev + 20, 100));
        setHunger(prev => Math.max(prev - 5, 0));
        setHealth(prev => Math.max(prev - 5, 0));

        // No hay animación específica para play, pero podrías añadir una
    };

    const sleep = () => {
        setHealth(prev => Math.min(prev + 10, 100));
        setHunger(prev => Math.max(prev - 5, 0));
        setHappiness(prev => Math.max(prev - 5, 0));

        setCurrentAction("sleeping");
        setTimeout(() => setCurrentAction(null), 2000);
    };

    const getProgressColor = (value) => {
        if (value > 60) return "bg-green-500";
        if (value > 20) return "bg-yellow-500";
        return "bg-red-500";
    };

    return (
        <div className="p-4 bg-gray-100 rounded-lg shadow max-w-sm mx-auto mt-10">
            <h1 className="text-xl font-bold mb-4 text-center">Tamagotchi</h1>

            {/* Barras de estado */}
            <div className="space-y-3 mb-6">
                <div className="flex items-center">
                    <label className="w-24 font-medium">Hunger:</label>
                    <div className="flex-1 bg-gray-300 h-4 rounded overflow-hidden relative">
                        <div className={`${getProgressColor(hunger)} h-full transition-all duration-500`} style={{ width: `${hunger}%` }} />
                    </div>
                </div>
                <div className="flex items-center">
                    <label className="w-24 font-medium">Happiness:</label>
                    <div className="flex-1 bg-gray-300 h-4 rounded overflow-hidden relative">
                        <div className={`${getProgressColor(happiness)} h-full transition-all duration-500`} style={{ width: `${happiness}%` }} />
                    </div>
                </div>
                <div className="flex items-center">
                    <label className="w-24 font-medium">Health:</label>
                    <div className="flex-1 bg-gray-300 h-4 rounded overflow-hidden relative">
                        <div className={`${getProgressColor(health)} h-full transition-all duration-500`} style={{ width: `${health}%` }} />
                    </div>
                </div>
            </div>

            {/* Visualización del Tamagotchi */}
            <div className="flex flex-col items-center justify-center mb-6 h-40">
                {/* Usamos la variable calculada 'currentImage' */}
                <img
                    src={`/${currentImage}.png`}
                    alt={currentImage}
                    className={`h-32 w-32 object-contain transition-transform duration-300 ${currentAction ? 'scale-110' : 'scale-100'}`}
                    // Fallback para que no se rompa si no tienes las imágenes aún
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/150?text=No+Image";
                    }}
                />
                <p className="mt-2 text-gray-600 font-semibold capitalize">{currentImage}</p>
            </div>

            {/* Botones de Interacción */}
            <div className="flex justify-center gap-2">
                <button
                    onClick={feed}
                    disabled={currentAction !== null}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition disabled:opacity-50"
                >
                    Feed
                </button>
                <button
                    onClick={play}
                    disabled={currentAction !== null}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition disabled:opacity-50"
                >
                    Play
                </button>
                <button
                    onClick={sleep}
                    disabled={currentAction !== null}
                    className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition disabled:opacity-50"
                >
                    Sleep
                </button>
            </div>
        </div>
    );
}

export default Tamagotchi;