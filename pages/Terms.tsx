import React from 'react';
import SEO from '../components/SEO';

const Terms: React.FC = () => {
  return (
    <div className="bg-slate-950 min-h-screen py-16">
      <SEO 
        title="Termos de Serviço" 
        description="Conheça os termos de serviço da A.Tec, incluindo prazos, garantias, condições de pagamento e políticas de retirada de equipamentos."
        canonical="https://atec.com.br/termos"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 p-8 md:p-12 rounded-2xl border border-slate-800">
          <h1 className="text-3xl font-bold text-white mb-8 pb-4 border-b border-slate-800">Termos de Serviço</h1>
          
          <div className="space-y-8 text-slate-300 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">1. Orçamentos</h2>
              <p>
                A avaliação inicial para diagnóstico é gratuita em nossa loja física. Para visitas técnicas, pode ser cobrada uma taxa de deslocamento, informada previamente. Orçamentos têm validade de 10 dias.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">2. Prazos de Entrega</h2>
              <p>
                Os prazos informados são estimativas baseadas na disponibilidade de peças e complexidade do serviço. A A.Tec se compromete a comunicar qualquer alteração no prazo estipulado.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">3. Garantia</h2>
              <p className="mb-2">Oferecemos garantia legal de 90 dias sobre o serviço prestado e peças substituídas, exceto em casos de:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Mau uso comprovado;</li>
                <li>Danos por líquidos ou quedas posteriores ao reparo;</li>
                <li>Violação dos selos de garantia da A.Tec.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">4. Retirada de Equipamentos</h2>
              <p>
                Equipamentos prontos devem ser retirados em até 90 dias após a notificação. Após esse prazo, poderão ser descartados ou vendidos para custear o serviço, conforme legislação vigente.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-3">5. Backup de Dados</h2>
              <p>
                A responsabilidade pelos dados armazenados no dispositivo é do cliente. Embora tenhamos todo o cuidado, falhas de hardware podem ocasionar perda de dados. Recomendamos backup prévio.
              </p>
            </section>
            
            <p className="text-sm text-slate-500 pt-8">Ao solicitar nossos serviços, o cliente concorda com estes termos.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;