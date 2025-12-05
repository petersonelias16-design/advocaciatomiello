import React from 'react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import ContactForm from '../components/ContactForm';
import { SERVICES, OAB_NUMBER, LAWYER_NAME, PHONE_DISPLAY, EMAIL, WHATSAPP_LINK } from '../constants';
import { CheckCircle2, Award, Clock } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div>
      <Hero />

      {/* Services Section */}
      <section id="areas-de-atuacao" className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold-600 font-semibold tracking-widest text-sm uppercase">Nossas Especialidades</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-neutral-900">
              Atuação jurídica estratégica e especializada
            </h2>
            <p className="mt-4 text-neutral-600">
              Oferecemos suporte jurídico completo nas áreas que mais impactam sua vida e seus negócios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gold-100 rounded-full -z-10"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-neutral-100 rounded-full -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Símbolo da Justiça e Livros de Direito" 
                className="w-full h-[500px] object-cover rounded-sm shadow-2xl"
              />
              <div className="absolute bottom-8 left-8 bg-white p-6 shadow-lg max-w-xs border-l-4 border-gold-500">
                <p className="font-heading font-bold text-lg text-neutral-900">{LAWYER_NAME}</p>
                <p className="text-gold-600 text-sm font-medium">OAB {OAB_NUMBER}</p>
              </div>
            </div>
            
            <div>
              <span className="text-gold-600 font-semibold tracking-widest text-sm uppercase">Sobre o Escritório</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-neutral-900 mb-6">
                Compromisso com a verdade e com o seu direito
              </h2>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                Fundado com a missão de oferecer uma advocacia acessível, clara e combativa, o escritório Tomiello & Soldaini acumula mais de uma década de experiência. 
              </p>
              <p className="text-neutral-600 mb-8 leading-relaxed">
                Nossa abordagem combina técnica jurídica apurada com um atendimento verdadeiramente humanizado. Entendemos que por trás de cada processo existe uma história de vida que merece respeito e dedicação total.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gold-50 text-gold-600 rounded-full"><Award size={20} /></div>
                  <div>
                    <h4 className="font-bold text-neutral-900">Excelência Técnica</h4>
                    <p className="text-sm text-neutral-500">Constante atualização jurídica</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gold-50 text-gold-600 rounded-full"><Clock size={20} /></div>
                  <div>
                    <h4 className="font-bold text-neutral-900">Agilidade</h4>
                    <p className="text-sm text-neutral-500">Respostas rápidas e processos eficientes</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gold-50 text-gold-600 rounded-full"><CheckCircle2 size={20} /></div>
                  <div>
                    <h4 className="font-bold text-neutral-900">Transparência</h4>
                    <p className="text-sm text-neutral-500">Clareza em todas as etapas</p>
                  </div>
                </div>
              </div>

              <Link to="/sobre">
                <Button variant="outline">Conhecer Nossa História</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-neutral-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Precisa de orientação jurídica imediata?</h2>
          <p className="text-xl text-neutral-300 mb-10 font-light">
            Não deixe suas dúvidas se transformarem em problemas maiores. Fale com um especialista hoje mesmo.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <Button variant="primary">Agendar Consulta</Button>
             </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold-600 font-semibold tracking-widest text-sm uppercase">Contato</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-neutral-900">
              Estamos prontos para ouvir você
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-8">
               <div className="bg-white p-8 shadow-md rounded-sm">
                 <h3 className="text-xl font-heading font-bold mb-6 text-neutral-800">Canais de Atendimento</h3>
                 <p className="text-neutral-600 mb-8 text-sm leading-relaxed">
                   Entre em contato pelos canais abaixo ou preencha o formulário. Nosso tempo médio de resposta é de 2 horas em horário comercial.
                 </p>
                 
                 <div className="space-y-6">
                   <div className="flex items-start gap-4">
                     <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center text-gold-600 shrink-0">
                       <span className="text-xl">📞</span>
                     </div>
                     <div>
                       <p className="font-bold text-neutral-900">Telefone</p>
                       <p className="text-neutral-600">{PHONE_DISPLAY}</p>
                       <p className="text-xs text-neutral-400">Seg a Sex, 9h às 18h</p>
                     </div>
                   </div>
                   
                   <div className="flex items-start gap-4">
                     <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center text-gold-600 shrink-0">
                       <span className="text-xl">💬</span>
                     </div>
                     <div>
                       <p className="font-bold text-neutral-900">WhatsApp</p>
                       <p className="text-neutral-600">{PHONE_DISPLAY}</p>
                       <p className="text-xs text-neutral-400">Atendimento ágil</p>
                     </div>
                   </div>

                   <div className="flex items-start gap-4">
                     <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center text-gold-600 shrink-0">
                       <span className="text-xl">📧</span>
                     </div>
                     <div>
                       <p className="font-bold text-neutral-900">E-mail</p>
                       <p className="text-neutral-600">{EMAIL}</p>
                     </div>
                   </div>
                 </div>
               </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;