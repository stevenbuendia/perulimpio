import React from 'react';
import { MapPin, Recycle, Users, Heart } from 'lucide-react';
import ImageCarousel from './ImageCarousel';

const IcaLimpiaSection = () => {
  // Imágenes para cada carrusel
  const cleaningImages = [
    '/images/Jornada1.jpg',
    '/images/Jornada2.jpg', 
    '/images/Jornada3.jpg',
    '/images/Jornada4.jpg',
    '/images/Jornada5.jpg'
  ];


  const volunteerImages = [
    '/images/Señora1.jpg',
    '/images/Grupo2.jpg',
    '/images/Señor3.jpg'
  ];

  return (
    <section id="ica-limpia" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <MapPin className="h-16 w-16 mx-auto mb-6 text-blue-600" />
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Ica Limpia
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nuestro compromiso local con la campaña nacional Peru Limpio
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-6">
              Nuestra Misión Local
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              Ica Limpia es nuestro proyecto local que se suma a la gran campaña nacional Peru Limpio. 
              Como estudiantes de Ingeniería de Sistemas de la Universidad San Luis Gonzaga de Ica, 
              hemos decidido contribuir activamente a la transformación ambiental de nuestra región.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Nuestro enfoque se centra en acciones concretas que generen un impacto real en 
              nuestra comunidad, promoviendo la participación ciudadana y el cuidado del medio ambiente 
              a través de la tecnología y la innovación.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8">
            <h4 className="text-2xl font-bold text-blue-600 mb-6">
              Nuestras Acciones
            </h4>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center space-x-3 mb-3">
                  <Recycle className="h-6 w-6 text-green-600 flex-shrink-0" />
                  <h5 className="font-semibold text-gray-800">Jornadas de Limpieza</h5>
                </div>
                <ImageCarousel 
                  images={cleaningImages} 
                  title="Jornadas de Limpieza"
                />
                <div>
                  <p className="text-gray-600 mt-3">Organizamos actividades de recojo de basura en espacios públicos de Ica</p>
                </div>
              </div>
              
              
              
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center space-x-3 mb-3">
                  <Heart className="h-6 w-6 text-red-600 flex-shrink-0" />
                  <h5 className="font-semibold text-gray-800">Voluntariado</h5>
                </div>
                <ImageCarousel 
                  images={volunteerImages} 
                  title="Voluntariado"
                />
                <div>
                  <p className="text-gray-600 mt-3">Promovemos el voluntariado ambiental entre estudiantes y ciudadanos</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">¿Por qué Ica Limpia?</h3>
            <p className="text-lg max-w-3xl mx-auto">
              Creemos que el cambio comienza desde lo local. Ica es nuestra casa, y queremos 
              que sea un ejemplo de sostenibilidad para todo el Perú.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <MapPin className="h-8 w-8" />
              </div>
              <h4 className="font-semibold mb-2">Enfoque Local</h4>
              <p className="text-blue-100">Conocemos las necesidades específicas de nuestra región</p>
            </div>

            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8" />
              </div>
              <h4 className="font-semibold mb-2">Participación Juvenil</h4>
              <p className="text-blue-100">Involucramos a jóvenes estudiantes en el cambio ambiental</p>
            </div>

            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Recycle className="h-8 w-8" />
              </div>
              <h4 className="font-semibold mb-2">Acción Directa</h4>
              <p className="text-blue-100">Implementamos soluciones prácticas y medibles</p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">
            Únete a Ica Limpia
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Forma parte de nuestro movimiento local. Juntos podemos hacer de Ica 
            un ejemplo de ciudad limpia y sostenible.
          </p>
          <button 
            onClick={() => document.querySelector('#unete')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Participa con Nosotros
          </button>
        </div>
      </div>
    </section>
  );
};

export default IcaLimpiaSection;