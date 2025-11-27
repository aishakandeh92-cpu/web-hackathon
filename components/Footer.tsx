import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">
                GUIA_MIGRANTES
                <span className="text-red-500">.</span>
            </h3>
            <p className="max-w-sm text-slate-400">
              Transformando la incertidumbre en oportunidad. Una plataforma integral para la integración social y laboral de personas inmigrantes en España.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Bolsa de Empleo</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Recursos</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Voluntariado</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm">
              <li>info@guia-migrantes.org</li>
              <li>+34 900 123 456</li>
              <li>Calle Integración 23, Madrid</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Proyecto GUIA_MIGRANTES. Todos los derechos reservados.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white">Privacidad</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};