import { useState, useEffect, useRef } from "react";

export function Tamagotchi() {
  // 1. Estados 
  const [hunger, setHunger] = useState(50);
  const [happiness, setHappiness] = useState(50);
  const [health, setHealth] = useState(100);

  const timer = useRef();

  // 2. Efecto de tiempo 
  useEffect(() => {
    timer.current = setInterval(() => {
      setHunger((prev) => Math.max(prev - 5, 0));
      setHappiness((prev) => Math.max(prev - 5, 0));
      setHealth((prev) => Math.max(prev - 2, 0));
    }, 1000);

    return () => clearInterval(timer.current);
  }, []);

  // 3. Funciones de Interacción 
  const feed = () => {
    setHunger((prev) => Math.min(prev + 20, 100));
    setHealth((prev) => Math.min(prev + 5, 100));
  };
  const play = () => {
    setHappiness((prev) => Math.min(prev + 20, 100));
    setHunger((prev) => Math.max(prev - 5, 0));
  };
  const sleep = () => {
    setHealth((prev) => Math.min(prev + 10, 100));
    setHappiness((prev) => Math.max(prev - 5, 0));
  };

  // 4. Colores e Imágenes 
  const getProgressColor = (value) => {
    if (value > 60) return "bg-green-500";
    if (value > 20) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getImageUrl = () => {
     if (health <= 0) return "/dead.png";
     if (health < 40) return "/bye.png";
     if (happiness < 30 || hunger < 30) return "/angry.png";
     if (health >= 80 && happiness >= 80) return "/joy.png";
     return "/happy.png"; 
  };

  // Lógica para el mensaje de estado
  const getStatusMessage = () => {
    if (health <= 0) return "R.I.P. ...";
    if (health < 40) return "¡Memetchi ha perdido el animó!";
    if (hunger < 30) return "¡Memetchi tiene mucha hambre!";
    if (health >= 80 && happiness >= 80) return "¡Memetchi esta enérgico!";
    return "Memetchi está tranquilo.";
  };

  return (
    // contenedor externo para centrar en toda la pantalla
    <div className="min-h-screen flex items-center justify-center py-10 px-4">
      
      {/* tarjeta principal */}
      <div className="egg p-8 bg-sky-50 rounded-3xl shadow-2xl max-w-md w-full text-center border-4 border-blue-100 relative overflow-hidden">

        <h1 className="text-3xl font-extrabold mb-6 text-blue-900 tracking-wide">Memetchi</h1>
      
        {/* Sección de Imagen */}
        <div className="mb-4 mx-auto w-60 h-48 flex items-center justify-center bg-blue-50 rounded-xl border-4 border-blue-200 shadow-inner relative z-10">
          <img 
            src={getImageUrl()} 
            alt="Tamagotchi state" 
            className={`w-28 h-28 object-contain drop-shadow-md ${health <= 0 ? '' : 'animate-bounce'}`}
          />
        </div>

        {/* mensaje de estado */}
        <div className="mb-6 h-8 font-light text-xs text-blue-600 opacity-75">
           {getStatusMessage()}
        </div>

        {/* Barras de Estado */}
        <div className="space-y-8 mb-8 w-96">
          {/* Barra Hambre */}
          <div>
            <div className="flex justify-between mb-2 px-2">
              <span className="font-bold text-gray-600">Comida</span>
              <span className="font-bold text-blue-500">{hunger}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden border-2 border-gray-300 shadow-inner">
              <div 
                className={`${getProgressColor(hunger)} h-full transition-all duration-500 rounded-full`} 
                style={{ width: `${hunger}%` }}
              ></div>
            </div>
          </div>

          {/* Barra Felicidad */}
          <div>
            <div className="flex justify-between mb-2 px-2">
              <span className="font-bold text-gray-600 mr-6">Felicidad</span>
              <span className="font-bold text-blue-500">{happiness}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden border-2 border-gray-300">
              <div 
                className={`${getProgressColor(happiness)} h-full transition-all duration-500 rounded-full`} 
                style={{ width: `${happiness}%` }} 
              ></div>
            </div>
          </div>

           {/* Barra Salud */}
           <div>
            <div className="flex justify-between mb-2 px-2">
              <span className="font-bold text-gray-600">Salud</span>
              <span className="font-bold text-blue-500">{health}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden border-2 border-gray-300 shadow-inner">
              <div 
                className={`${getProgressColor(health)} h-full transition-all duration-500 rounded-full`} 
                style={{ width: `${health}%` }} 
              ></div>
            </div>
          </div>
        </div>

        {/* Botones de Control */}
        <div className="flex justify-center space-x-4">
          <button onClick={feed} disabled={health <= 0} className="px-6 py-3 bg-blue-500 text-white font-bold rounded-xl hover:bg-blue-600 transition shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
            Feed
          </button>
          <button onClick={play} disabled={health <= 0} className="px-6 py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
            Play
          </button>
          <button onClick={sleep} disabled={health <= 0} className="px-6 py-3 bg-purple-500 text-white font-bold rounded-xl hover:bg-purple-600 transition shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
            Sleep
          </button>
        </div>
      </div>
    </div>
  );
}