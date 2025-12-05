import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Clock, Wrench, Laptop, Award } from 'lucide-react';
import SEO from '../components/SEO';

// Componente auxiliar para animação de Fade In ao rolar
const FadeInSection: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Opcional: Desconectar após animar uma vez para evitar re-animação ao rolar para cima
          if (domRef.current) observer.unobserve(domRef.current);
        }
      });
    }, { threshold: 0.1 }); // 10% visível para disparar

    if (domRef.current) observer.observe(domRef.current);

    return () => {
      if (domRef.current) observer.unobserve(domRef.current);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const Home: React.FC = () => {
  // URLs de imagens atualizadas
  const HERO_BG = "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"; // Circuitos azul escuro
  const IMG_SMARTPHONE = "https://images.unsplash.com/photo-1596558450255-7c0b8571ebdd?q=80&w=800&auto=format&fit=crop"; // Reparo celular
  const IMG_NOTEBOOK = "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=800&auto=format&fit=crop"; // Hardware laptop
  const IMG_CORPORATE = "https://images.unsplash.com/photo-1558494949-ef526b0042a0?q=80&w=800&auto=format&fit=crop"; // Servidores
  const IMG_CLEANING = "https://images.unsplash.com/photo-1588508065123-287b28e013da?q=80&w=800&auto=format&fit=crop"; // Limpeza técnica

  return (
    <div className="flex flex-col w-full">
      <SEO 
        title="Início - Reparo de Celulares e Notebooks" 
        description="A.Tec oferece assistência técnica especializada para smartphones, computadores e empresas. Troca de tela, bateria e manutenção com garantia."
      />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden" aria-label="Introdução A.Tec">
        {/* Background effects */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] hover:scale-105"
          style={{ backgroundImage: `url('${HERO_BG}')` }}
          aria-hidden="true"
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/80 to-slate-950" aria-hidden="true"></div>
        
        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center z-10">
          <FadeInSection>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-sm font-medium mb-8 backdrop-blur-sm">
              <Award size={16} aria-hidden="true" />
              <span>Excelência em Assistência Técnica</span>
            </div>
          </FadeInSection>
          
          <FadeInSection delay={200}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Soluções rápidas para <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
                seu mundo digital
              </span>
            </h1>
          </FadeInSection>
          
          <FadeInSection delay={400}>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-300 mb-10 leading-relaxed shadow-black drop-shadow-md">
              Assistência técnica especializada para smartphones, computadores e empresas. 
              Atendimento local e a domicílio com a qualidade A.Tec.
            </p>
          </FadeInSection>
          
          <FadeInSection delay={600}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/contato" 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-cyan-400 text-slate-900 px-8 py-4 rounded-lg text-lg font-bold transition-all shadow-lg shadow-brand-primary/25 hover:shadow-brand-primary/40 hover:-translate-y-1"
                title="Solicitar um orçamento agora"
              >
                Solicitar Orçamento
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <Link 
                to="/servicos" 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/30 px-8 py-4 rounded-lg text-lg font-semibold transition-all backdrop-blur-sm hover:-translate-y-1"
              >
                Nossos Serviços
              </Link>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Differentials Grid */}
      <section className="py-20 bg-slate-950" aria-labelledby="diferenciais-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="diferenciais-title" className="sr-only">Nossos Diferenciais</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <ShieldCheck size={32} className="text-brand-primary" />,
                title: "Garantia e Segurança",
                desc: "Peças originais e garantia em todos os serviços realizados. Seus dados sempre protegidos."
              },
              {
                icon: <Clock size={32} className="text-brand-primary" />,
                title: "Agilidade no Reparo",
                desc: "Diagnóstico rápido e reparos expressos. Respeitamos o seu tempo e urgência."
              },
              {
                icon: <Laptop size={32} className="text-brand-primary" />,
                title: "Visita Técnica",
                desc: "Atendimento presencial na sua casa ou empresa para maior comodidade e conforto."
              }
            ].map((item, idx) => (
              <FadeInSection key={idx} delay={idx * 200}>
                <article className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-brand-primary/30 transition-all hover:-translate-y-2 hover:shadow-lg hover:shadow-brand-primary/5 group h-full">
                  <div className="mb-6 w-14 h-14 rounded-xl bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors" aria-hidden="true">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                </article>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Main Services Highlight */}
      <section className="py-20 bg-slate-900/50" aria-labelledby="servicos-destaque-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <h2 id="servicos-destaque-title" className="text-3xl md:text-4xl font-bold text-white mb-4">No que podemos ajudar?</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Cuidamos de toda a sua infraestrutura tecnológica, desde o celular no seu bolso até o servidor da sua empresa.</p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               { title: "Smartphones", img: IMG_SMARTPHONE, alt: "Reparo de tela de smartphone e troca de bateria" },
               { title: "Notebooks e PCs", img: IMG_NOTEBOOK, alt: "Manutenção interna de notebook e hardware" },
               { title: "Empresas", img: IMG_CORPORATE, alt: "Suporte técnico corporativo para empresas" },
               { title: "Limpeza & Otimização", img: IMG_CLEANING, alt: "Limpeza de hardware e otimização de sistema" }
             ].map((service, idx) => (
               <FadeInSection key={idx} delay={idx * 150} className="h-full">
                 <Link to="/servicos" className="relative h-72 rounded-2xl overflow-hidden group cursor-pointer block shadow-xl border border-slate-800/50" aria-label={`Ver serviços de ${service.title}`}>
                   <img 
                      src={service.img} 
                      alt={service.alt} 
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 transition-opacity" aria-hidden="true" />
                   <div className="absolute bottom-0 left-0 p-6 w-full">
                     <div className="w-10 h-1 bg-brand-primary mb-3 rounded-full transform origin-left group-hover:scale-x-150 transition-transform"></div>
                     <h3 className="text-xl font-bold text-white flex items-center justify-between">
                       {service.title}
                       <ArrowRight size={20} className="text-brand-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" aria-hidden="true" />
                     </h3>
                   </div>
                 </Link>
               </FadeInSection>
             ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 bg-gradient-to-r from-brand-primary/10 to-brand-secondary/10 border-y border-brand-primary/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent"></div>
        <FadeInSection>
          <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Precisa de um diagnóstico urgente?</h2>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto">Nossos especialistas estão prontos para atender você agora mesmo via WhatsApp ou formulário. Não deixe seu equipamento parado.</p>
            <Link to="/contato" className="inline-block bg-brand-primary hover:bg-cyan-400 text-slate-900 font-bold py-4 px-10 rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-brand-primary/20">
              Falar com um Técnico
            </Link>
          </div>
        </FadeInSection>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-950" aria-labelledby="depoimentos-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <h2 id="depoimentos-title" className="text-3xl font-bold text-white mb-16 text-center">O que dizem nossos clientes</h2>
          </FadeInSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Carlos Silva", role: "Empresário", text: "A A.Tec salvou os computadores do meu escritório. Atendimento rápido e preço justo. Recomendo fortemente!" },
              { name: "Mariana Costa", role: "Designer", text: "Trocaram a tela do meu iPhone em tempo recorde e ficou perfeito. O atendimento a domicílio facilitou muito minha vida." },
              { name: "Ricardo Oliveira", role: "Engenheiro", text: "Profissionais extremamente qualificados. Resolveram um problema de rede que ninguém mais conseguia." }
            ].map((t, i) => (
              <FadeInSection key={i} delay={i * 200}>
                <figure className="bg-slate-900 p-8 rounded-2xl border border-slate-800 relative h-full hover:border-slate-700 transition-colors">
                  <div className="text-brand-primary text-5xl absolute top-4 right-6 opacity-10 font-serif" aria-hidden="true">"</div>
                  <blockquote className="text-slate-300 mb-6 italic relative z-10">"{t.text}"</blockquote>
                  <figcaption className="mt-auto pt-4 border-t border-slate-800">
                    <h4 className="text-white font-bold">{t.name}</h4>
                    <span className="text-sm text-brand-primary font-medium">{t.role}</span>
                  </figcaption>
                </figure>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;