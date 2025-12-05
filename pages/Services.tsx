import React from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, Cpu, Briefcase, Truck, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';

const Services: React.FC = () => {
  const serviceCategories = [
    {
      id: 'reparos',
      title: "Assistência e Reparos",
      description: "Soluções rápidas para os problemas mais comuns do dia a dia.",
      icon: <Smartphone size={40} className="text-brand-primary" />,
      items: [
        "Troca de tela de smartphone",
        "Troca de bateria",
        "Manutenção em placas lógicas",
        "Reparos em notebooks e PCs",
        "Limpeza interna e troca de pasta térmica",
        "Formatação e otimização de sistemas",
        "Remoção de vírus e recuperação de dados"
      ]
    },
    {
      id: 'avancado',
      title: "Serviços Técnicos Avançados",
      description: "Expertise profunda para demandas complexas de hardware e software.",
      icon: <Cpu size={40} className="text-brand-primary" />,
      items: [
        "Montagem e configuração de computadores (Gamer/Workstation)",
        "Instalação e configuração de Linux e Windows",
        "Upgrade de memória, SSD e componentes",
        "Diagnóstico avançado de falhas intermitentes",
        "Correção de problemas de hardware e software"
      ]
    },
    {
      id: 'corporativo',
      title: "Atendimento Corporativo",
      description: "Mantenha sua empresa funcionando sem interrupções.",
      icon: <Briefcase size={40} className="text-brand-primary" />,
      items: [
        "Suporte técnico continuado para empresas",
        "Manutenção preventiva e corretiva",
        "Contratos mensais de suporte",
        "Consultoria em infraestrutura básica de TI",
        "Gestão de ativos de TI"
      ]
    },
    {
      id: 'domicilio',
      title: "Presencial e A Domicílio",
      description: "A qualidade da assistência técnica no conforto do seu local.",
      icon: <Truck size={40} className="text-brand-primary" />,
      items: [
        "Visitas técnicas agendadas",
        "Suporte emergencial no local",
        "Configuração de redes Wi-Fi residenciais",
        "Instalação de periféricos (Impressoras, Scanners)",
        "Retirada e entrega de equipamentos"
      ]
    }
  ];

  return (
    <div className="bg-slate-950 min-h-screen py-12">
      <SEO 
        title="Nossos Serviços - Manutenção e Suporte TI"
        description="Confira a lista completa de serviços da A.Tec: Reparo de celulares, manutenção de notebooks, suporte corporativo e visitas técnicas."
      />

      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Nossos Serviços</h1>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto">
          Da tela quebrada à infraestrutura da sua empresa, a A.Tec oferece excelência técnica em cada detalhe.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {serviceCategories.map((category, index) => (
          <section 
            key={category.id} 
            aria-labelledby={`service-title-${category.id}`}
            className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
          >
            {/* Visual Side */}
            <div className="w-full md:w-1/2">
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl relative overflow-hidden group hover:border-brand-primary/30 transition-all">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity scale-150" aria-hidden="true">
                   {category.icon}
                </div>
                <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center mb-6 text-brand-primary" aria-hidden="true">
                  {category.icon}
                </div>
                <h2 id={`service-title-${category.id}`} className="text-3xl font-bold text-white mb-4">{category.title}</h2>
                <p className="text-slate-400 mb-8 text-lg">{category.description}</p>
                <div className="w-full h-px bg-slate-800 mb-8" aria-hidden="true"></div>
                <Link to="/contato" className="text-brand-primary font-semibold hover:text-white transition-colors flex items-center gap-2">
                  Solicitar este serviço <span className="text-lg" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* List Side */}
            <div className="w-full md:w-1/2">
              <ul className="space-y-4">
                {category.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-900/50 transition-colors">
                    <CheckCircle2 className="text-brand-primary mt-1 shrink-0" size={20} aria-hidden="true" />
                    <span className="text-slate-200 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
      
      {/* Bottom CTA */}
      <div className="max-w-4xl mx-auto px-4 mt-24 text-center">
        <div className="bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20 border border-white/10 rounded-2xl p-12">
            <h3 className="text-2xl font-bold text-white mb-4">Não encontrou o que precisa?</h3>
            <p className="text-slate-300 mb-8">Entre em contato conosco. Nossa equipe técnica adora um desafio e provavelmente podemos ajudar.</p>
            <Link to="/contato" className="inline-block bg-white text-slate-900 font-bold py-3 px-8 rounded-lg hover:bg-brand-primary transition-colors shadow-lg">
                Fale Conosco
            </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;