import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Instagram, Facebook, Linkedin, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 pt-12 pb-8" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group" aria-label="A.Tec Home">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center text-white">
                <Cpu size={18} strokeWidth={2.5} aria-hidden="true" />
              </div>
              <span className="text-xl font-bold text-white">
                A<span className="text-brand-primary">.</span>Tec
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Uma divisão oficial Aponto. Especialistas em manutenção tecnológica, oferecendo segurança e agilidade para você e sua empresa.
            </p>

 {/* Division Buttons */}
            <div className="flex flex-wrap gap-2 pt-2">
               <a 
                 href="http://localhost:3000/" 
                 className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-600 transition-all group"
                 aria-label="Conheça a Aponto"
               >
                 Aponto
                 <ArrowUpRight size={12} className="opacity-50 group-hover:opacity-100 transition-opacity" />
               </a>
               <a 
                 href="http://localhost:3001/" 
                 className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-600 transition-all group"
                 aria-label="Conheça a A.Dev"
               >
                 A.Dev
                 <ArrowUpRight size={12} className="opacity-50 group-hover:opacity-100 transition-opacity" />
               </a>
            </div>

          {/*  <div className="flex space-x-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-brand-primary transition-colors" aria-label="Siga-nos no Instagram"><Instagram size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-brand-primary transition-colors" aria-label="Curta nossa página no Facebook"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-brand-primary transition-colors" aria-label="Conecte-se no LinkedIn"><Linkedin size={20} /></a>
            </div>*/}
          </div> 

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Navegação</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-brand-primary transition-colors">Início</Link></li>
              <li><Link to="/servicos" className="hover:text-brand-primary transition-colors">Serviços</Link></li>
              <li><Link to="/sobre" className="hover:text-brand-primary transition-colors">Sobre Nós</Link></li>
              <li><Link to="/contato" className="hover:text-brand-primary transition-colors">Contato</Link></li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Serviços</h3>
            <ul className="space-y-2">
              <li><Link to="/servicos" className="hover:text-brand-primary transition-colors">Manutenção de Smartphones</Link></li>
              <li><Link to="/servicos" className="hover:text-brand-primary transition-colors">Reparo de Notebooks</Link></li>
              <li><Link to="/servicos" className="hover:text-brand-primary transition-colors">Suporte Corporativo</Link></li>
              <li><Link to="/servicos" className="hover:text-brand-primary transition-colors">Visita Técnica</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Contato</h3>
            <ul className="space-y-3">
             {/* <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 text-brand-primary shrink-0" aria-hidden="true" />
                <span>Av. Tecnologia, 1000<br />Centro, São Paulo - SP</span>
              </li> */}
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-primary shrink-0" aria-hidden="true" />
                <span>(21) 99175-9712</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-primary shrink-0" aria-hidden="true" />
                <span>aponto.business@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-center md:text-left">
            &copy; {currentYear} A.Tec - Soluções Tecnológicas. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link to="/privacidade" className="hover:text-white transition-colors">Privacidade</Link>
            <Link to="/termos" className="hover:text-white transition-colors">Termos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;