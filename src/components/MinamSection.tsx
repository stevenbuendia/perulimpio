import React from 'react';
import { Building, Shield, Leaf, Users } from 'lucide-react';

const MinamSection = () => {
  return (
    <section id="minam" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Building className="h-16 w-16 mx-auto mb-6 text-green-600" />
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Ministerio del Ambiente - MINAM
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conoce la institución que lidera la gestión ambiental en el Perú
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Misión y Visión
            </h3>
            <div className="space-y-6">
              <div className="bg-green-50 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-green-800 mb-3">Misión</h4>
                <p className="text-gray-700">
                  Asegurar el uso sostenible, la conservación de los recursos naturales y 
                  la calidad ambiental en beneficio de las personas y el entorno de manera 
                  descentralizada y articulada con las organizaciones públicas, privadas y 
                  la sociedad civil.
                </p>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-blue-800 mb-3">Visión</h4>
                <p className="text-gray-700">
                  El Perú es un país con crecimiento económico sostenible, que mantiene 
                  su capital natural, con ciudades sostenibles, saludables y resilientes 
                  al cambio climático.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Funciones Principales
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <Shield className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">Políticas Ambientales</h4>
                  <p className="text-gray-600">Diseñar y supervisar las políticas nacionales del ambiente</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Leaf className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">Conservación</h4>
                  <p className="text-gray-600">Promover la conservación y uso sostenible de los recursos naturales</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Users className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">Participación Ciudadana</h4>
                  <p className="text-gray-600">Fomentar la participación ciudadana en la gestión ambiental</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 text-white">
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-4">Compromisos del MINAM</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold">1</span>
                </div>
                <h4 className="font-semibold mb-2">Calidad Ambiental</h4>
                <p className="text-green-100">Mejorar la calidad del aire, agua y suelo</p>
              </div>
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold">2</span>
                </div>
                <h4 className="font-semibold mb-2">Cambio Climático</h4>
                <p className="text-green-100">Reducir emisiones y adaptarse al cambio climático</p>
              </div>
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold">3</span>
                </div>
                <h4 className="font-semibold mb-2">Desarrollo Sostenible</h4>
                <p className="text-green-100">Promover un desarrollo económico sostenible</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MinamSection;