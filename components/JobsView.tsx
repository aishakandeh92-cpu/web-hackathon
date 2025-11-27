import React from 'react';
import { MapPin, Clock, Building2, Search, Globe, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { JobListing } from '../types';

const MOCK_JOBS: JobListing[] = [
  { id: '1', title: 'Ayudante de Cocina', company: 'Restaurante El Puerto', location: 'Madrid Centro', type: 'Jornada Completa', tags: ['Hostelería', 'Sin experiencia'] },
  { id: '2', title: 'Curso de Manipulador de Alimentos', company: 'Formación Madrid', location: 'Online', type: 'Certificado', tags: ['Curso Gratuito', 'Hostelería'] },
  { id: '3', title: 'Cuidador/a de Personas Mayores', company: 'Familias Unidas', location: 'Barcelona', type: 'Parcial', tags: ['Cuidados', 'Urgente'] },
  { id: '4', title: 'Taller de Electricidad Básica', company: 'Centro Comunitario', location: 'Valencia', type: 'Presencial', tags: ['Formación', 'Oficios'] },
  { id: '5', title: 'Operario de Almacén', company: 'Logística Express', location: 'Valencia', type: 'Turnos', tags: ['Logística', 'Carnet B'] },
];

export const JobsView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Bolsa de Empleo y Formación</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-3xl">
          Encuentra ofertas laborales adaptadas a tu perfil o accede a programas formativos para validar tus competencias profesionales en el nuevo entorno.
        </p>
      </div>

      {/* Multilingual AI Training Banner */}
      <div className="mb-12 bg-gradient-to-br from-red-900 via-red-800 to-slate-900 dark:from-red-950 dark:via-red-900 dark:to-slate-950 rounded-2xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Globe size={180} />
        </div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium mb-4 text-red-100 border border-white/20">
            <Sparkles size={14} className="text-yellow-400" />
            <span>Nueva Herramienta IA</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">Formación Laboral en tu Idioma</h3>
          <p className="text-red-100 text-lg mb-6 leading-relaxed">
            ¿Necesitas preparar una entrevista, entender un contrato o aprender vocabulario técnico? 
            Nuestro asistente <strong>GuiaBot</strong> te entrena directamente en:
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {['Français', 'Wólof', 'Bambara', 'Mandinga', 'Poular', 'Serer', 'Sosé'].map(lang => (
              <span key={lang} className="px-3 py-1 bg-white/10 hover:bg-white/20 transition-colors rounded-lg text-sm border border-white/10">
                {lang}
              </span>
            ))}
          </div>
          <p className="text-sm text-red-200 mb-2">
            * Abre el chat (esquina inferior derecha), selecciona tu idioma y empieza a practicar ahora.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 sticky top-24">
            <h3 className="font-semibold text-lg mb-4 text-slate-900 dark:text-white">Filtrar Búsqueda</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Palabras clave</label>
                <div className="relative">
                  <input type="text" placeholder="Ej: Curso, Cocina..." className="w-full pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-lg focus:ring-red-500 focus:border-red-500" />
                  <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Tipo de Oportunidad</label>
                <div className="space-y-2">
                   <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-red-600 focus:ring-red-500 bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600" />
                      <span className="text-sm text-slate-600 dark:text-slate-400">Ofertas de Empleo</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-red-600 focus:ring-red-500 bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600" defaultChecked />
                      <span className="text-sm text-slate-600 dark:text-slate-400">Formación y Cursos</span>
                    </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Ubicación</label>
                <select className="w-full border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-lg p-2 focus:ring-red-500">
                  <option>Todas las ciudades</option>
                  <option>Madrid</option>
                  <option>Barcelona</option>
                  <option>Valencia</option>
                  <option>Online</option>
                </select>
              </div>

              <Button className="w-full">Aplicar Filtros</Button>
            </div>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-xl border border-yellow-100 dark:border-yellow-900/30">
            <h3 className="font-semibold text-yellow-900 dark:text-yellow-400 mb-2">¿Necesitas validar tu título?</h3>
            <p className="text-sm text-yellow-800 dark:text-yellow-300/80 mb-4">Te ayudamos con el proceso de homologación de estudios y certificación de competencias.</p>
            <Button variant="outline" size="sm" className="w-full border-yellow-200 dark:border-yellow-700 bg-white dark:bg-slate-900 text-yellow-900 dark:text-yellow-400 hover:bg-yellow-50 dark:hover:bg-slate-800">
              Ver Guía de Homologación
            </Button>
          </div>
        </div>

        {/* Job List */}
        <div className="lg:col-span-2 space-y-4">
          {MOCK_JOBS.map(job => (
            <div key={job.id} className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">{job.title}</h3>
                  <div className="flex items-center text-slate-600 dark:text-slate-400 mt-1">
                    <Building2 size={16} className="mr-1" />
                    <span className="text-sm">{job.company}</span>
                  </div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded border ${
                    job.tags.includes('Formación') || job.type === 'Certificado' 
                    ? 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-yellow-100 dark:border-yellow-900/50' 
                    : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-100 dark:border-red-900/50'
                }`}>
                  {job.type}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {job.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs rounded-md">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center">
                    <MapPin size={16} className="mr-1" />
                    {job.location}
                  </div>
                  <div className="flex items-center">
                    <Clock size={16} className="mr-1" />
                    Reciente
                  </div>
                </div>
                <Button size="sm">Ver Detalles</Button>
              </div>
            </div>
          ))}
          
          <div className="text-center pt-8">
            <Button variant="outline">Cargar más oportunidades</Button>
          </div>
        </div>
      </div>
    </div>
  );
};