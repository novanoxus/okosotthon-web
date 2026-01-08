import React, { useState, useEffect } from 'react';
import { Home, Wifi, Thermometer, Lock, Lightbulb, Shield, Zap, CheckCircle, Menu, X } from 'lucide-react';
import Navbar from '../Components/Navbar';
import Hero from '../Components/Hero';
import ServiceCard from '../Components/ServiceCard';
import Footer from '../Components/Footer';
import CTA from '../Components/CTA';

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Thermometer className="w-8 h-8" />,
      title: "Okos Klimatizálás",
      description: "Intelligens termosztátok és fűtésirányítás távolról vezérelve"
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Okos Világítás",
      description: "Hangvezérelt és automatizált világítási rendszerek"
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Biztonsági Rendszerek",
      description: "Okos zárak, kamerák és riasztórendszerek"
    },
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "Központi Vezérlés",
      description: "Minden eszköz egy applikációból irányítható"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Energiahatékonyság",
      description: "Csökkentse az energiaköltségeket okos automatizálással"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "24/7 Támogatás",
      description: "Folyamatos technikai segítségnyújtás és karbantartás"
    }
  ];

  const benefits = [
    "Nincs szükség bontásra vagy felújításra",
    "Gyors, 1-2 napos telepítés",
    "Kompatibilis meglévő rendszerekkel",
    "Energiaköltség csökkentés akár 30%-kal",
    "Ingyenes konzultáció és helyszíni felmérés"
  ];

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-x-hidden relative">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full opacity-60 animate-ping"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400 rounded-full opacity-60 animate-ping" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-purple-400 rounded-full opacity-60 animate-ping" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-cyan-300 rounded-full opacity-60 animate-ping" style={{ animationDelay: '1.5s' }}></div>
      </div>
      
      <Navbar scrolled={scrolled} />
      <Hero />

      {/* Features Section */}
      <section id="szolgaltatasok" className="w-full py-20 px-6 lg:px-12 bg-slate-800/30">
        <div className="w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Szolgáltatásaink
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <ServiceCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="elonyok" className="w-full py-20 px-6 lg:px-12">
        <div className="w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Miért válasszon minket?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Több mint 500 sikeres projekt, elégedett ügyfelek és garantált minőség. Szakértő csapatunk készen áll, hogy otthonát a jövőbe vezesse.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <span className="text-gray-300 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 rounded-3xl blur-3xl opacity-40 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl border border-cyan-500/40 hover:border-cyan-400/60 transition-all duration-500">
                <div className="space-y-6">
                  <div className="bg-slate-700/50 p-6 rounded-xl hover:bg-slate-700/70 transition-all duration-300 hover:scale-105 border border-blue-500/20 hover:border-blue-400/40">
                    <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">500+</div>
                    <div className="text-gray-300">Sikeres Projekt</div>
                  </div>
                  <div className="bg-slate-700/50 p-6 rounded-xl hover:bg-slate-700/70 transition-all duration-300 hover:scale-105 border border-cyan-500/20 hover:border-cyan-400/40">
                    <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-2">98%</div>
                    <div className="text-gray-300">Ügyfél Elégedettség</div>
                  </div>
                  <div className="bg-slate-700/50 p-6 rounded-xl hover:bg-slate-700/70 transition-all duration-300 hover:scale-105 border border-green-500/20 hover:border-green-400/40">
                    <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-2">5 év</div>
                    <div className="text-gray-300">Garancia</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </div>
  );
}