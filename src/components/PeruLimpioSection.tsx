import React from 'react';
import { Sparkles, Target, MapPin, Calendar } from 'lucide-react';

const PeruLimpioSection = () => {
  return (
    <section id="peru-limpio" className="py-20 bg-gradient-to-b from-green-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Sparkles className="h-16 w-16 mx-auto mb-6 text-green-600" />
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Campaña Peru Limpio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Una iniciativa nacional para transformar nuestro país en un territorio más limpio y sostenible
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-6">
              ¿Qué es Peru Limpio?
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              Peru Limpio es una campaña nacional lanzada por el Ministerio del Ambiente (MINAM) 
              que busca promover la participación ciudadana en la gestión integral de residuos sólidos 
              y la protección del medio ambiente.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Esta iniciativa tiene como objetivo principal sensibilizar a la población sobre la 
              importancia de mantener espacios limpios y desarrollar prácticas sostenibles que 
              contribuyan a la preservación de nuestro patrimonio natural.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h4 className="text-xl font-bold text-green-600 mb-6 text-center">
              Objetivos de la Campaña
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Target className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-gray-700">Reducir la generación de residuos sólidos</p>
              </div>
              <div className="flex items-start space-x-3">
                <Target className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-gray-700">Promover el reciclaje y la reutilización</p>
              </div>
              <div className="flex items-start space-x-3">
                <Target className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-gray-700">Fortalecer la conciencia ambiental ciudadana</p>
              </div>
              <div className="flex items-start space-x-3">
                <Target className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-gray-700">Mejorar la calidad de vida en las ciudades</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
            <MapPin className="h-12 w-12 text-blue-600 mb-4" />
            <h4 className="text-lg font-semibold text-gray-800 mb-3">Alcance Nacional</h4>
            <p className="text-gray-600">
              La campaña se desarrolla en todas las regiones del Perú, adaptándose a las 
              necesidades específicas de cada localidad.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
            <Calendar className="h-12 w-12 text-green-600 mb-4" />
            <h4 className="text-lg font-semibold text-gray-800 mb-3">Actividades Permanentes</h4>
            <p className="text-gray-600">
              Incluye jornadas de limpieza, talleres educativos, campañas de sensibilización 
              y eventos de reciclaje.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
            <Sparkles className="h-12 w-12 text-yellow-600 mb-4" />
            <h4 className="text-lg font-semibold text-gray-800 mb-3">Impacto Positivo</h4>
            <p className="text-gray-600">
              Contribuye a crear espacios más limpios, saludables y sostenibles para 
              todos los peruanos.
            </p>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">¡Únete a Peru Limpio!</h3>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Cada acción cuenta. Juntos podemos construir un Perú más limpio y sostenible 
            para las futuras generaciones.
          </p>
          <button 
            onClick={() => document.querySelector('#unete')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-green-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            Participa Ahora
          </button>
        </div>
      </div>
    </section>
  );
};

export default PeruLimpioSection;