import React, { useState } from 'react';
import { Calculator, Car, Zap, Plane, Home } from 'lucide-react';

const CarbonCalculator = () => {
  const [transport, setTransport] = useState(0);
  const [energy, setEnergy] = useState(0);
  const [flights, setFlights] = useState(0);
  const [waste, setWaste] = useState(0);
  const [result, setResult] = useState(0);

  const calculateCarbon = () => {
    // Factores de emisión aproximados (kg CO2 por unidad)
    const transportFactor = 0.21; // kg CO2 por km en auto
    const energyFactor = 0.5; // kg CO2 por kWh
    const flightFactor = 0.15; // kg CO2 por km de vuelo
    const wasteFactor = 0.5; // kg CO2 por kg de residuos

    const totalEmissions = (
      transport * transportFactor +
      energy * energyFactor +
      flights * flightFactor +
      waste * wasteFactor
    ) * 12; // Anual

    setResult(totalEmissions);
  };

  const getEmissionLevel = (emissions: number) => {
    if (emissions < 2000) return { level: 'Excelente', color: 'text-green-600', bg: 'bg-green-100' };
    if (emissions < 4000) return { level: 'Bueno', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    if (emissions < 6000) return { level: 'Promedio', color: 'text-orange-600', bg: 'bg-orange-100' };
    return { level: 'Alto', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const emissionInfo = getEmissionLevel(result);

  return (
    <section id="calculadora" className="py-20 bg-gradient-to-r from-blue-50 to-green-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Calculator className="h-16 w-16 mx-auto mb-6 text-green-600" />
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Calculadora de Huella de Carbono
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Descubre tu impacto ambiental y aprende cómo reducir tus emisiones de CO2
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <Car className="h-6 w-6 text-green-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-800">Transporte</h3>
                </div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kilómetros mensuales en auto
                </label>
                <input
                  type="number"
                  value={transport}
                  onChange={(e) => setTransport(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Ej: 1000"
                />
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <Zap className="h-6 w-6 text-green-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-800">Energía</h3>
                </div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Consumo mensual de electricidad (kWh)
                </label>
                <input
                  type="number"
                  value={energy}
                  onChange={(e) => setEnergy(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Ej: 300"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <Plane className="h-6 w-6 text-green-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-800">Vuelos</h3>
                </div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kilómetros anuales en avión
                </label>
                <input
                  type="number"
                  value={flights}
                  onChange={(e) => setFlights(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Ej: 5000"
                />
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <Home className="h-6 w-6 text-green-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-800">Residuos</h3>
                </div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Residuos mensuales (kg)
                </label>
                <input
                  type="number"
                  value={waste}
                  onChange={(e) => setWaste(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Ej: 50"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={calculateCarbon}
              className="bg-green-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Calcular Huella de Carbono
            </button>
          </div>

          {result > 0 && (
            <div className="mt-8 p-6 bg-gray-50 rounded-xl">
              <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">
                Tu Huella de Carbono Anual
              </h3>
              <div className="text-center">
                <span className="text-4xl font-bold text-green-600">{result.toFixed(0)}</span>
                <span className="text-xl text-gray-600 ml-2">kg CO2</span>
              </div>
              <div className={`mt-4 p-4 rounded-lg ${emissionInfo.bg}`}>
                <p className={`text-center font-semibold ${emissionInfo.color}`}>
                  Nivel de Emisiones: {emissionInfo.level}
                </p>
              </div>
              <div className="mt-4 text-sm text-gray-600 text-center">
                <p>💡 Promedio mundial: 4,000 kg CO2/año</p>
                <p>🌱 Objetivo recomendado: 2,000 kg CO2/año</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CarbonCalculator;