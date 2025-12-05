import React from 'react';
import SEO from '../components/SEO';

const Privacy: React.FC = () => {
  return (
    <div className="bg-slate-950 min-h-screen py-16">
      <SEO 
        title="Política de Privacidade" 
        description="Leia nossa política de privacidade e entenda como a A.Tec coleta e protege seus dados pessoais durante a prestação de serviços."
        canonical="https://atec.com.br/privacidade"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 p-8 md:p-12 rounded-2xl border border-slate-800">
          <h1 className="text-3xl font-bold text-white mb-8 pb-4 border-b border-slate-800">Política de Privacidade</h1>
          
          <div className="space-y-8 text-slate-300 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">1. Introdução</h2>
              <p>
                A A.Tec valoriza a sua privacidade. Esta política descreve como coletamos, usamos e protegemos suas informações pessoais ao utilizar nosso site e serviços de assistência técnica.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">2. Coleta de Dados</h2>
              <p className="mb-2">Coletamos apenas as informações necessárias para a prestação de nossos serviços:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Informações de contato (Nome, E-mail, Telefone);</li>
                <li>Dados do equipamento (Modelo, Senha de desbloqueio quando necessária para testes);</li>
                <li>Endereço para visitas técnicas.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">3. Uso das Informações</h2>
              <p>
                Seus dados são utilizados exclusivamente para comunicação sobre o andamento de serviços, orçamentos, agendamentos e emissão de nota fiscal. Não compartilhamos suas informações com terceiros para fins de marketing.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">4. Segurança e Dados nos Dispositivos</h2>
              <p>
                A A.Tec adota medidas rigorosas para proteger os dados contidos nos dispositivos deixados para reparo. No entanto, recomendamos sempre que o cliente realize um backup prévio. Não acessamos arquivos pessoais (fotos, documentos) a menos que seja estritamente necessário para a recuperação de dados solicitada pelo cliente.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">5. Contato</h2>
              <p>
                Para dúvidas sobre esta política, entre em contato através do e-mail: privacidade@atec.com.br.
              </p>
            </section>

            <p className="text-sm text-slate-500 pt-8">Última atualização: Outubro de 2023.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;