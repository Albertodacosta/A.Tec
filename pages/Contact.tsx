import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import SEO from '../components/SEO';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormState({ name: '', email: '', phone: '', message: '' });
    }, 1500);
  };

  return (
    <div className="bg-slate-950 min-h-screen py-12">
      <SEO 
        title="Contato - Fale Conosco" 
        description="Entre em contato com a A.Tec para solicitar orçamentos, agendar visitas técnicas ou tirar dúvidas. Atendimento via WhatsApp, E-mail e Telefone."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Entre em Contato</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Estamos prontos para atender você. Solicite um orçamento, agende uma visita ou tire suas dúvidas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
                <h2 className="text-2xl font-bold text-white mb-6">Informações de Contato</h2>
                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0" aria-hidden="true">
                            <Phone size={24} />
                        </div>
                        <div>
                            <h3 className="text-white font-semibold text-lg">Telefone / WhatsApp</h3>
                            <p className="text-slate-400">(21) 99175-9712</p>
                            <p className="text-slate-500 text-sm mt-1">Atendimento rápido</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0" aria-hidden="true">
                            <Mail size={24} />
                        </div>
                        <div>
                            <h3 className="text-white font-semibold text-lg">E-mail</h3>
                            <p className="text-slate-400">aponto.business@gmail.com</p>
                            <p className="text-slate-500 text-sm mt-1">Para orçamentos corporativos</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0" aria-hidden="true">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h3 className="text-white font-semibold text-lg">Localização</h3>
                            <p className="text-slate-400">Rio de Janeiro - RJ</p>
                            <p className="text-slate-500 text-sm mt-1">Madureira</p>
                        </div>
                    </div>

                 {/*   <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0" aria-hidden="true">
                            <Clock size={24} />
                        </div>
                        <div>
                            <h3 className="text-white font-semibold text-lg">Horário de Atendimento</h3>
                            <p className="text-slate-400">Segunda a Sexta: 09h às 18h</p>
                            <p className="text-slate-400">Sábado: 09h às 13h</p>
                        </div>
                    </div>
                */}
                </div>
            </div>
            
            <div className="p-6 bg-brand-primary/10 border border-brand-primary/20 rounded-2xl">
                <p className="text-brand-primary font-medium text-center">
                    Para suporte emergencial fora do horário comercial, entre em contato via WhatsApp.
                </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Envie uma mensagem</h2>
            <p className="text-slate-600 mb-8">Preencha o formulário abaixo e retornaremos o mais breve possível.</p>

            {isSent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle size={40} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Mensagem Enviada!</h3>
                    <p className="text-slate-600">Obrigado pelo contato. Nossa equipe responderá em breve.</p>
                    <button 
                        onClick={() => setIsSent(false)} 
                        className="mt-8 text-brand-primary font-semibold hover:underline"
                    >
                        Enviar outra mensagem
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Nome Completo</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formState.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all text-slate-900"
                            placeholder="Seu nome"
                            autoComplete="name"
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">E-mail</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formState.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all text-slate-900"
                                placeholder="seu@email.com"
                                autoComplete="email"
                            />
                        </div>
                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Telefone / WhatsApp</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                required
                                value={formState.phone}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all text-slate-900"
                                placeholder="(11) 99999-9999"
                                autoComplete="tel"
                            />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Como podemos ajudar?</label>
                        <textarea
                            id="message"
                            name="message"
                            required
                            rows={4}
                            value={formState.message}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all text-slate-900"
                            placeholder="Descreva seu problema ou solicitação..."
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full flex items-center justify-center gap-2 bg-brand-primary hover:bg-cyan-600 text-white font-bold py-4 rounded-lg transition-all ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                        {isSubmitting ? 'Enviando...' : (
                            <>
                                Enviar Mensagem
                                <Send size={18} aria-hidden="true" />
                            </>
                        )}
                    </button>
                </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;