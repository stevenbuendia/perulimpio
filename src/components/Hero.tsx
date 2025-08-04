import React from 'react';
import { Leaf, Heart, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="min-h-screen bg-gradient-to-b from-green-400 to-green-600 flex items-center justify-center text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <Leaf className="h-20 w-20 mx-auto mb-6 text-green-200 animate-pulse" />
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-green-200">Peru</span> Limpio
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-3xl mx-auto">
            Únete a la campaña nacional del MINAM para construir un Perú más limpio y sostenible. 
            Juntos podemos hacer la diferencia por nuestro planeta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-30 transition-all duration-300">
            <Leaf className="h-12 w-12 mx-auto mb-4 text-green-200" />
            <h3 className="text-xl font-semibold mb-2">Medio Ambiente</h3>
            <p className="text-green-100">Protegemos nuestros recursos naturales para las futuras generaciones</p>
          </div>
          
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-30 transition-all duration-300">
            <Users className="h-12 w-12 mx-auto mb-4 text-green-200" />
            <h3 className="text-xl font-semibold mb-2">Comunidad</h3>
            <p className="text-green-100">Trabajamos juntos para crear un impacto positivo en nuestras ciudades</p>
          </div>
          
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-30 transition-all duration-300">
            <Heart className="h-12 w-12 mx-auto mb-4 text-green-200" />
            <h3 className="text-xl font-semibold mb-2">Compromiso</h3>
            <p className="text-green-100">Cada acción cuenta para construir un futuro más sostenible</p>
          </div>
        </div>

        <button 
          onClick={() => document.querySelector('#calculadora')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-white text-green-600 font-semibold py-4 px-8 rounded-full hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Calcula tu Huella de Carbono
        </button>
      </div>
    </section>
  );
};

export default Hero;