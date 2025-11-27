import React from 'react';
import { Calendar, Users, MessageSquare, Baby, Languages, HeartHandshake } from 'lucide-react';
import { Button } from './Button';

export const CommunityView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Conexión Humana y Apoyo Mutuo</h2>
        <p className="text-slate-600 dark:text-slate-400">
          No estás solo. Únete a una red sólida de personas que comparten tu experiencia y profesionales locales dispuestos a orientarte.
        </p>
      </div>

      {/* UPDATED: Apoyo de Personas Section */}
      <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-200 border-l-4 border-rose-500 pl-4">Apoyo de Personas</h3>
      <div className="grid md:grid-cols-2 gap-6 mb-16">
        
        {/* Card Cuidado Niños */}
        <div className="bg-rose-50 dark:bg-rose-950/40 rounded-2xl p-6 border border-rose-100 dark:border-rose-900 flex flex-col sm:flex-row items-start gap-6 relative overflow-hidden">
          <div className="bg-white dark:bg-rose-900 p-4 rounded-full shadow-sm shrink-0 z-10">
            <Baby size={32} className="text-rose-500 dark:text-rose-200" />
          </div>
          <div className="z-10 relative">
            <h3 className="text-xl font-bold text-rose-900 dark:text-rose-100 mb-2">Red de Cuidado Infantil</h3>
            <p className="text-rose-800 dark:text-rose-200/80 text-sm mb-4 leading-relaxed">
              Sabemos que la conciliación es difícil. Conectamos a madres y padres inmigrantes con cuidadores de confianza y guarderías colaborativas en la zona.
            </p>
            <div className="flex gap-3">
              <Button size="sm" className="bg-rose-600 hover:bg-rose-700 text-white border-none">Buscar Cuidador</Button>
              <Button size="sm" variant="outline" className="bg-white dark:bg-transparent border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300">Ofrecerme</Button>
            </div>
          </div>
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-200/50 dark:bg-rose-800/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3"></div>
        </div>

        {/* Card Traductores */}
        <div className="bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl p-6 border border-emerald-100 dark:border-emerald-900 flex flex-col sm:flex-row items-start gap-6 relative overflow-hidden">
          <div className="bg-white dark:bg-emerald-900 p-4 rounded-full shadow-sm shrink-0 z-10">
            <Languages size={32} className="text-emerald-500 dark:text-emerald-200" />
          </div>
          <div className="z-10 relative">
            <h3 className="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-2">Red de Traductores</h3>
            <p className="text-emerald-800 dark:text-emerald-200/80 text-sm mb-4 leading-relaxed">
              Un espacio para que traductores nacionales y migrantes conecten. Ayuda mutua para traducir certificados, títulos y documentos legales.
            </p>
             <div className="flex gap-3">
              <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white border-none">Buscar Traductor</Button>
              <Button size="sm" variant="outline" className="bg-white dark:bg-transparent border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">Soy Traductor</Button>
            </div>
          </div>
           {/* Decorative */}
           <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-200/50 dark:bg-emerald-800/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3"></div>
        </div>
      </div>

      {/* Programas Clásicos */}
      <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-200 border-l-4 border-blue-500 pl-4">Programas de Acompañamiento</h3>
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6">
            <HeartHandshake size={32} className="text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Programa de Mentores</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Conecta con un "padrino" o "madrina" local que te acompañará en tus primeros pasos, ayudándote a entender la cultura y los servicios de la ciudad.
          </p>
          <Button>Solicitar Mentor</Button>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mb-6">
            <MessageSquare size={32} className="text-indigo-600 dark:text-indigo-400" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Foros de Ayuda</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Un espacio seguro para preguntar dudas, compartir experiencias y encontrar consejos de otros inmigrantes que ya han pasado por tu situación.
          </p>
          <Button variant="outline">Ir a los Foros</Button>
        </div>
      </div>

      <h3 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Próximos Eventos</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { title: "Taller de CV y Entrevistas", date: "15 Octubre, 18:00", loc: "Centro Cívico Norte", img: "https://picsum.photos/400/200?random=1" },
          { title: "Intercambio de Idiomas y Café", date: "18 Octubre, 17:30", loc: "Cafetería La Plaza", img: "https://picsum.photos/400/200?random=2" },
          { title: "Charla: Derechos Laborales", date: "22 Octubre, 19:00", loc: "Online (Zoom)", img: "https://picsum.photos/400/200?random=3" },
        ].map((evt, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md transition-all group">
            <div className="relative h-40 overflow-hidden">
              <img src={evt.img} alt={evt.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold shadow-sm text-slate-900">
                Gratis
              </div>
            </div>
            <div className="p-5">
              <h4 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">{evt.title}</h4>
              <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm mb-4">
                <Calendar size={14} className="mr-2" />
                {evt.date}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">{evt.loc}</span>
                <button className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline">Inscribirse</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};