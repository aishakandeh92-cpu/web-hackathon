import React from 'react';
import { Briefcase, BookOpen, Heart, Users, HeartHandshake, GraduationCap } from 'lucide-react';
import { View } from '../types';

interface HeroTexts {
  welcome: string;
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  btn1: { title: string; desc: string };
  btn2: { title: string; desc: string };
  btn3: { title: string; desc: string };
  pillars: {
    p1: { title: string; desc: string };
    p2: { title: string; desc: string };
    p3: { title: string; desc: string };
    p4: { title: string; desc: string };
  }
}

interface HeroProps {
  onNavigate: (view: View) => void;
  texts: HeroTexts;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, texts }) => {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300">
      {/* Decorative background elements - Spanish Flag Colors */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-yellow-200/40 dark:bg-yellow-600/10 blur-3xl"></div>
        <div className="absolute top-1/2 -left-24 w-72 h-72 rounded-full bg-red-100/40 dark:bg-red-900/10 blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center max-w-4xl mx-auto mb-16">
          
          {/* Welcome Phrase */}
          <h2 className="text-xl md:text-2xl font-bold text-red-600 dark:text-red-500 mb-4 uppercase tracking-wider">
             {texts.welcome}
          </h2>

          <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-50 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 text-sm font-semibold mb-6 border border-yellow-200 dark:border-yellow-700/50">
            {texts.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
            {texts.title} <br />
            <span className="text-red-600 dark:text-red-500">{texts.titleHighlight}</span>.
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            {texts.subtitle}
          </p>

          {/* 3 Main Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            
            {/* 1. Aprender Español */}
            <button 
              onClick={() => onNavigate(View.RESOURCES)}
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all group text-left h-full hover:border-red-200 dark:hover:border-red-800"
            >
              <div className="bg-red-100 dark:bg-red-900/30 w-12 h-12 rounded-xl flex items-center justify-center text-red-600 dark:text-red-400 mb-4 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <BookOpen size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{texts.btn1.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{texts.btn1.desc}</p>
            </button>

            {/* 2. Buscar Formaciones */}
            <button 
              onClick={() => onNavigate(View.JOBS)}
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all group text-left h-full hover:border-yellow-200 dark:hover:border-yellow-800"
            >
              <div className="bg-yellow-100 dark:bg-yellow-900/30 w-12 h-12 rounded-xl flex items-center justify-center text-yellow-600 dark:text-yellow-400 mb-4 group-hover:bg-yellow-500 group-hover:text-white transition-colors">
                <GraduationCap size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{texts.btn2.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{texts.btn2.desc}</p>
            </button>

            {/* 3. Apoyo de Personas */}
            <button 
              onClick={() => onNavigate(View.COMMUNITY)}
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all group text-left h-full hover:border-red-200 dark:hover:border-red-800"
            >
              <div className="bg-rose-100 dark:bg-rose-900/30 w-12 h-12 rounded-xl flex items-center justify-center text-rose-600 dark:text-rose-400 mb-4 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                <HeartHandshake size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{texts.btn3.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{texts.btn3.desc}</p>
            </button>

          </div>
        </div>

        {/* Pillars Grid */}
        <div className="mt-12 pt-12 border-t border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-center mb-10 text-slate-900 dark:text-white">🚀 {texts.badge}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Briefcase className="text-red-600 dark:text-red-400" size={32} />,
                title: texts.pillars.p1.title,
                desc: texts.pillars.p1.desc,
                view: View.JOBS
              },
              {
                icon: <Heart className="text-red-500 dark:text-red-400" size={32} />,
                title: texts.pillars.p2.title,
                desc: texts.pillars.p2.desc,
                view: View.COMMUNITY
              },
              {
                icon: <BookOpen className="text-yellow-500 dark:text-yellow-400" size={32} />,
                title: texts.pillars.p3.title,
                desc: texts.pillars.p3.desc,
                view: View.RESOURCES
              },
              {
                icon: <Users className="text-yellow-600 dark:text-yellow-400" size={32} />,
                title: texts.pillars.p4.title,
                desc: texts.pillars.p4.desc,
                view: View.LEARN
              }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer group h-full flex flex-col hover:border-red-200 dark:hover:border-red-800"
                onClick={() => onNavigate(item.view)}
              >
                <div className="mb-4 bg-slate-50 dark:bg-slate-800 w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed flex-grow">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};