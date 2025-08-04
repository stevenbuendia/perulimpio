import React from 'react';
import { Users, GraduationCap, Code } from 'lucide-react';

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Buendia Sotelo, Cesar Steven",
      role: "Líder de Proyecto",
      image: "/images/Buendia.jpg",
      description: "Especialista en desarrollo web y gestión de proyectos ambientales"
    },
    {
      name: "Bovis Robles, Winner Stefano",
      role: "Desarrollador Frontend",
      image: "/images/Bovis.jpg",
      description: "Experto en interfaces de usuario y experiencia del usuario"
    },
    {
      name: "Sánchez Cornejo, Fátima Luz María",
      role: "Analista de Datos",
      image: "/images/Sanchez.jpg",
      description: "Especialista en análisis de datos ambientales y sostenibilidad"
    },
    {
      name: "Escate Alfaro, Arian Yamil",
      role: "Desarrollador Backend",
      image: "/images/Escate.jpg",
      description: "Experto en sistemas de base de datos y arquitectura de software"
    },
    {
      name: "Espino Hostia, Juan Carlos",
      role: "Coordinador de Comunidad",
      image: "/images/Espino.jpg",
      description: "Especialista en comunicación y participación ciudadana"
    }
  ];

  return (
    <section id="equipo" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Users className="h-16 w-16 mx-auto mb-6 text-green-600" />
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Nuestro Equipo
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estudiantes comprometidos con el cambio ambiental desde la Universidad San Luis Gonzaga de Ica
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 mb-12">
          <div className="flex items-center justify-center mb-6">
            <GraduationCap className="h-8 w-8 text-green-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-800">
              Ingeniería de Sistemas
            </h3>
          </div>
          <p className="text-center text-gray-700 max-w-3xl mx-auto">
            Somos estudiantes de la Escuela de Ingeniería de Sistemas de la Universidad San Luis Gonzaga de Ica, 
            unidos por la pasión por la tecnología y el compromiso con el medio ambiente. Aplicamos nuestros 
            conocimientos técnicos para crear soluciones innovadoras que contribuyan a un futuro más sostenible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h4 className="text-lg font-semibold mb-1">{member.name}</h4>
                  <p className="text-green-200">{member.role}</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600">{member.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-white">
          <div className="text-center">
            <Code className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-4">Nuestra Misión</h3>
            <p className="text-lg max-w-3xl mx-auto mb-8">
              Combinamos nuestros conocimientos en ingeniería de sistemas con la pasión por el cuidado 
              del medio ambiente para crear soluciones tecnológicas que impulsen el cambio hacia un Perú más limpio.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🌱</span>
                </div>
                <h4 className="font-semibold mb-2">Innovación</h4>
                <p className="text-green-100">Desarrollamos soluciones tecnológicas para problemas ambientales</p>
              </div>
              
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🤝</span>
                </div>
                <h4 className="font-semibold mb-2">Colaboración</h4>
                <p className="text-green-100">Trabajamos en equipo para maximizar nuestro impacto</p>
              </div>
              
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
                <h4 className="font-semibold mb-2">Compromiso</h4>
                <p className="text-green-100">Dedicados a crear un futuro sostenible para todos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;