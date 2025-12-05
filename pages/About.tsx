import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, Heart, Shield, Cpu, Users } from 'lucide-react';
import SEO from '../components/SEO';

const About: React.FC = () => {
  return (
    <div className="bg-slate-950 min-h-screen">
      <SEO 
        title="Sobre Nós - A.Tec Soluções Tecnológicas" 
        description="Conheça a história da A.Tec, nossa missão, visão e valores. Especialistas em manutenção tecnológica com transparência e foco no cliente."
      />

      {/* Hero About */}
      <div className="relative py-20 bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Sobre a A.Tec</h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Somos a divisão técnica oficial da <strong>Aponto</strong>, nascida para resolver problemas tecnológicos com transparência e competência.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
            <div>
                <h2 className="text-3xl font-bold text-white mb-6">Nossa História</h2>
                <div className="space-y-4 text-slate-300 leading-relaxed">
                    <p>
                        A A.Tec surgiu da necessidade de oferecer ao mercado um serviço de assistência técnica que aliasse conhecimento profundo de hardware com um atendimento humano e transparente.
                    </p>
                    <p>
                        Como parte do grupo <strong>Aponto</strong>, trazemos em nosso DNA a organização, a segurança e o compromisso corporativo, aplicando esses padrões tanto no atendimento a grandes empresas quanto ao cliente final que precisa de um reparo rápido em seu smartphone.
                    </p>
                    <p>
                        Não somos apenas "trocadores de peças". Somos técnicos apaixonados por tecnologia, dedicados a estender a vida útil dos seus equipamentos e garantir que sua infraestrutura digital nunca pare.
                    </p>
                </div>
            </div>
            <div className="relative">
                <div className="absolute inset-0 bg-brand-primary/20 blur-3xl rounded-full opacity-20" aria-hidden="true"></div>
                <img 
                    src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=2070&auto=format&fit=crop" 
                    alt="Técnico da A.Tec realizando manutenção em hardware eletrônico" 
                    loading="lazy"
                    className="relative rounded-2xl shadow-2xl border border-slate-800 z-10"
                />
            </div>
        </div>

        {/* Mission, Vision, Values */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24" aria-label="Missão, Visão e Valores">
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-center">
                <div className="w-16 h-16 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center mx-auto mb-6" aria-hidden="true">
                    <Target size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Missão</h3>
                <p className="text-slate-400">Proporcionar tranquilidade tecnológica através de serviços de manutenção ágeis, precisos e transparentes.</p>
            </div>
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-center">
                <div className="w-16 h-16 bg-brand-secondary/10 text-brand-secondary rounded-full flex items-center justify-center mx-auto mb-6" aria-hidden="true">
                    <Eye size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Visão</h3>
                <p className="text-slate-400">Ser a referência regional em suporte técnico, reconhecida pela integridade e capacidade de resolução.</p>
            </div>
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-center">
                <div className="w-16 h-16 bg-cyan-400/10 text-cyan-400 rounded-full flex items-center justify-center mx-auto mb-6" aria-hidden="true">
                    <Heart size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Valores</h3>
                <p className="text-slate-400">Honestidade no diagnóstico, respeito ao cliente, qualidade técnica e segurança de dados.</p>
            </div>
        </section>

        {/* Differentials List */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 border border-slate-800">
            <h2 className="text-3xl font-bold text-white mb-10 text-center">Por que escolher a A.Tec?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="flex items-start gap-4">
                    <Shield className="text-brand-primary shrink-0" size={24} aria-hidden="true" />
                    <div>
                        <h4 className="text-white font-semibold mb-1">Transparência Total</h4>
                        <p className="text-slate-400 text-sm">Explicamos exatamente qual é o defeito e o que será feito. Sem surpresas na conta.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <Cpu className="text-brand-primary shrink-0" size={24} aria-hidden="true" />
                    <div>
                        <h4 className="text-white font-semibold mb-1">Especialização</h4>
                        <p className="text-slate-400 text-sm">Técnicos certificados e em constante atualização com as novas tecnologias.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <Users className="text-brand-primary shrink-0" size={24} aria-hidden="true" />
                    <div>
                        <h4 className="text-white font-semibold mb-1">Foco no Cliente</h4>
                        <p className="text-slate-400 text-sm">Entendemos que por trás de cada dispositivo existe uma pessoa que precisa dele funcionando.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;