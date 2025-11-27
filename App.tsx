import React, { useState, useEffect } from 'react';
import { View } from './types';
import { Hero } from './components/Hero';
import { JobsView } from './components/JobsView';
import { CommunityView } from './components/CommunityView';
import { ResourcesView } from './components/ResourcesView';
import { Footer } from './components/Footer';
import { AIAssistant } from './components/AIAssistant';
import { Menu, X, Layout, Briefcase, Users, BookOpen, Moon, Sun, Globe, ChevronDown } from 'lucide-react';

// Languages requested
const APP_LANGUAGES = [
  { code: 'Español', label: '🇪🇸 Español' },
  { code: 'Bambara', label: '🇲🇱 Bambara' },
  { code: 'Soninke', label: '🌍 Soninke' },
  { code: 'Wólof', label: '🇸🇳 Wólof' },
  { code: 'Poula', label: '🌍 Poula' },
  { code: 'Maninka', label: '🌍 Maninka' },
  { code: 'Français', label: '🇫🇷 Français' },
  { code: 'English', label: '🇬🇧 English' },
  { code: 'Arabe', label: '🇸🇦 Arabe' },
  { code: 'Deutsch', label: '🇩🇪 Deutsch' },
];

// UI Translations
const TRANSLATIONS = {
  Español: {
    nav: { home: 'Inicio', jobs: 'Empleo', community: 'Comunidad', resources: 'Recursos' },
    hero: {
      welcome: '🇪🇸 ¡Te damos la bienvenida a España! 🇪🇸',
      badge: '🤝 Nosotros: Tu Puente hacia una Nueva Vida',
      title: 'Somos el punto de encuentro',
      titleHighlight: 'para prosperar',
      subtitle: 'Conectamos a las personas inmigrantes con las oportunidades, el conocimiento y la comunidad. Transformamos la incertidumbre en oportunidad.',
      btn1: { title: 'Aprender Español', desc: 'Clases Online y Presenciales' },
      btn2: { title: 'Buscar Formaciones', desc: 'Cursos prácticos y talleres' },
      btn3: { title: 'Apoyo de Personas', desc: 'Cuidado infantil y traductores' },
      pillars: {
         p1: { title: 'Integración Laboral', desc: 'Herramientas, orientación y formación para validar tus competencias.' },
         p2: { title: 'Conexión Humana', desc: 'Facilitamos una red sólida de apoyo social para romper el aislamiento.' },
         p3: { title: 'Acceso al Conocimiento', desc: 'Centralizamos la información clave y recursos para navegar la burocracia.' },
         p4: { title: 'Aprendizaje Flexible', desc: 'Contenido tutorizado y evaluado por profesionales comprometidos.' }
      }
    }
  },
  English: {
    nav: { home: 'Home', jobs: 'Jobs', community: 'Community', resources: 'Resources' },
    hero: {
      welcome: '🇪🇸 Welcome to Spain! 🇪🇸',
      badge: '🤝 Us: Your Bridge to a New Life',
      title: 'We are the meeting point',
      titleHighlight: 'to thrive',
      subtitle: 'Connecting immigrants with opportunities, knowledge, and community. We transform uncertainty into opportunity.',
      btn1: { title: 'Learn Spanish', desc: 'Online and In-person classes' },
      btn2: { title: 'Find Training', desc: 'Practical courses and workshops' },
      btn3: { title: 'People Support', desc: 'Childcare and translators' },
      pillars: {
         p1: { title: 'Labor Integration', desc: 'Tools, guidance, and training to validate your skills.' },
         p2: { title: 'Human Connection', desc: 'We facilitate a strong social support network to break isolation.' },
         p3: { title: 'Access to Knowledge', desc: 'We centralize key information and resources to navigate bureaucracy.' },
         p4: { title: 'Flexible Learning', desc: 'Tutored content evaluated by professionals committed to your success.' }
      }
    }
  },
  Français: {
     nav: { home: 'Accueil', jobs: 'Emploi', community: 'Communauté', resources: 'Ressources' },
    hero: {
      welcome: '🇪🇸 Bienvenue en Espagne ! 🇪🇸',
      badge: '🤝 Nous : Votre Pont vers une Nouvelle Vie',
      title: 'Nous sommes le point de rencontre',
      titleHighlight: 'pour prospérer',
      subtitle: 'Connecter les immigrants aux opportunités, aux connaissances et à la communauté. Nous transformons l\'incertitude en opportunité.',
      btn1: { title: 'Apprendre l\'Espagnol', desc: 'Cours en ligne et présentiels' },
      btn2: { title: 'Trouver une Formation', desc: 'Cours pratiques et ateliers' },
      btn3: { title: 'Soutien aux Personnes', desc: 'Garde d\'enfants et traducteurs' },
      pillars: {
         p1: { title: 'Intégration Professionnelle', desc: 'Outils, orientation et formation pour valider vos compétences.' },
         p2: { title: 'Connexion Humaine', desc: 'Nous facilitons un réseau de soutien social solide pour briser l\'isolement.' },
         p3: { title: 'Accès au Savoir', desc: 'Nous centralisons les informations clés pour naviguer dans la bureaucratie.' },
         p4: { title: 'Apprentissage Flexible', desc: 'Contenu tutoré et évalué par des professionnels engagés.' }
      }
    }
  }
};

const getTranslation = (langCode: string) => {
  // Direct matches
  if (langCode === 'English') return TRANSLATIONS.English;
  if (langCode === 'Français') return TRANSLATIONS.Français;
  // Map African languages to French UI as it's a common vehicular language in West Africa
  if (['Bambara', 'Soninke', 'Wólof', 'Poula', 'Maninka'].includes(langCode)) return TRANSLATIONS.Français;
  // Map others to English or fallback to Spanish
  if (langCode === 'Deutsch' || langCode === 'Arabe') return TRANSLATIONS.English; 
  
  return TRANSLATIONS.Español;
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // State for Dark Mode
  const [darkMode, setDarkMode] = useState(false);
  // State for Language
  const [currentLang, setCurrentLang] = useState(APP_LANGUAGES[0].code);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  // Get current text based on language
  const t = getTranslation(currentLang);

  // Toggle Dark Mode Class on HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const navigate = (view: View) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const renderView = () => {
    switch (currentView) {
      case View.HOME:
        return <Hero onNavigate={navigate} texts={t.hero} />;
      case View.JOBS:
        return <JobsView />;
      case View.COMMUNITY:
        return <CommunityView />;
      case View.RESOURCES:
      case View.LEARN:
        return <ResourcesView />;
      default:
        return <Hero onNavigate={navigate} texts={t.hero} />;
    }
  };

  const navItems = [
    { label: t.nav.home, view: View.HOME, icon: Layout },
    { label: t.nav.jobs, view: View.JOBS, icon: Briefcase },
    { label: t.nav.community, view: View.COMMUNITY, icon: Users },
    { label: t.nav.resources, view: View.RESOURCES, icon: BookOpen },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer" 
              onClick={() => navigate(View.HOME)}
            >
              {/* Spanish Flag colors in Logo */}
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-yellow-400 font-bold text-xl border-b-4 border-yellow-400">
                G
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">GUIA_MIGRANTES</span>
            </div>

            {/* Desktop Nav & Controls */}
            <div className="hidden md:flex items-center space-x-6">
              <nav className="flex space-x-6">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => navigate(item.view)}
                    className={`text-sm font-medium transition-colors hover:text-red-600 dark:hover:text-red-400 ${
                      currentView === item.view ? 'text-red-600 dark:text-red-400' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>

              {/* Language Selector */}
              <div className="relative">
                <button 
                  onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                  className="flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 transition-colors bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full"
                >
                  <Globe size={16} />
                  <span>{currentLang}</span>
                  <ChevronDown size={14} />
                </button>

                {isLangMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setIsLangMenuOpen(false)}
                    ></div>
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden z-20 py-1">
                      {APP_LANGUAGES.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setCurrentLang(lang.code);
                            setIsLangMenuOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-between ${
                            currentLang === lang.code ? 'text-red-600 dark:text-red-400 font-medium bg-red-50 dark:bg-red-900/20' : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Dark Mode Toggle */}
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full text-slate-600 dark:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title={darkMode ? "Modo Claro" : "Modo Oscuro"}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-3 md:hidden">
              <button 
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-full text-slate-600 dark:text-yellow-400 bg-slate-100 dark:bg-slate-800"
                >
                  {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button 
                className="p-2 text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 transition-colors">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => navigate(item.view)}
                  className={`flex items-center w-full px-3 py-3 rounded-md text-base font-medium ${
                    currentView === item.view 
                      ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' 
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <item.icon size={18} className="mr-3" />
                  {item.label}
                </button>
              ))}
              
              <div className="h-px bg-slate-100 dark:bg-slate-800 my-2"></div>
              
              <div className="px-3 py-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Idiomas</p>
                <div className="grid grid-cols-2 gap-2">
                  {APP_LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setCurrentLang(lang.code);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`text-sm px-2 py-1.5 rounded-md text-left ${
                         currentLang === lang.code ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900' : 'text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {renderView()}
      </main>

      {/* AI Assistant Chatbot - Passed currentLang so AI speaks the selected language */}
      <AIAssistant initialLanguage={currentLang} />

      <Footer />
    </div>
  );
};

export default App;