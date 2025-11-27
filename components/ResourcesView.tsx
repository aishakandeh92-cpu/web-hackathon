import React from 'react';
import { FileText, PlayCircle, GraduationCap, Download, BookOpen } from 'lucide-react';
import { Button } from './Button';

export const ResourcesView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Recursos y Aprendizaje</h2>
          <p className="text-slate-600 dark:text-slate-400">Materiales esenciales y formación flexible para tu integración.</p>
        </div>
      </div>

      {/* SPANISH LEARNING HIGHLIGHT SECTION */}
      <div className="mb-16 bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="bg-red-600 dark:bg-red-700 px-8 py-4 flex items-center gap-3">
             <BookOpen className="text-white" size={24} />
             <h3 className="text-xl font-bold text-white">Aprender Español: Clases y Talleres</h3>
        </div>
        <div className="p-8 grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
                <h4 className="font-bold text-lg text-slate-900 dark:text-white">💻 Clases Online</h4>
                <p className="text-slate-600 dark:text-slate-300 text-sm">Accede a aulas virtuales con profesores voluntarios. Horarios flexibles mañanas y tardes.</p>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li className="flex items-center gap-2">✅ Nivel A1 - A2 (Básico)</li>
                    <li className="flex items-center gap-2">✅ Preparación examen nacionalidad</li>
                </ul>
                <Button className="w-full sm:w-auto">Ver Horarios Online</Button>
            </div>
            <div className="space-y-4 md:border-l md:border-slate-100 dark:md:border-slate-700 md:pl-8">
                <h4 className="font-bold text-lg text-slate-900 dark:text-white">🏫 Clases Presenciales</h4>
                <p className="text-slate-600 dark:text-slate-300 text-sm">Grupos de conversación y gramática en tu centro cívico más cercano. ¡Conoce gente!</p>
                 <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li className="flex items-center gap-2">📍 Madrid, Barcelona, Valencia</li>
                    <li className="flex items-center gap-2">☕ Intercambio lingüístico y café</li>
                </ul>
                <Button variant="outline" className="w-full sm:w-auto">Buscar Centro Cercano</Button>
            </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Resource Library */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg text-yellow-600 dark:text-yellow-400">
               <FileText size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Biblioteca de Recursos</h3>
          </div>
          
          <div className="space-y-4">
            {[
              { title: "Guía Básica de Trámites de Extranjería", type: "PDF", size: "2.4 MB" },
              { title: "Manual de Empadronamiento", type: "PDF", size: "1.1 MB" },
              { title: "Plantillas de Currículum Vitae (Español)", type: "DOCX", size: "0.5 MB" },
              { title: "Derechos y Deberes Ciudadanos", type: "PDF", size: "3.2 MB" },
            ].map((res, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-yellow-300 dark:hover:border-yellow-700 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-400 font-bold text-xs">
                    {res.type}
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 dark:text-slate-100 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">{res.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{res.size}</p>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">
                  <Download size={20} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Learning Hub */}
        <section>
           <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg text-red-600 dark:text-red-400">
               <GraduationCap size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Otras Formaciones y Píldoras</h3>
          </div>

          <div className="space-y-4">
             <div className="relative rounded-xl overflow-hidden bg-slate-900 aspect-video group cursor-pointer shadow-md">
                <img src="https://picsum.photos/600/350?random=10" alt="Video cover" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <PlayCircle size={48} className="text-white opacity-90 group-hover:scale-110 transition-transform" />
                </div>
                <div className="absolute bottom-0 left-0 p-4">
                  <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider">Nuevo</span>
                  <h4 className="text-white font-bold text-lg">Español para el Trabajo: Vocabulario Básico</h4>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-4">
               {[
                 "Cómo alquilar un piso",
                 "Sistema Sanitario: Tarjeta SIP"
               ].map((title, i) => (
                 <div key={i} className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-md cursor-pointer">
                    <div className="flex justify-between items-start mb-2">
                       <PlayCircle size={20} className="text-red-500 dark:text-red-400" />
                       <span className="text-xs text-slate-400">15 min</span>
                    </div>
                    <h5 className="font-semibold text-sm text-slate-800 dark:text-slate-200 leading-tight">{title}</h5>
                 </div>
               ))}
             </div>
          </div>
        </section>
      </div>
    </div>
  );
};