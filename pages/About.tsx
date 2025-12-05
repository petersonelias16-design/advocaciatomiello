import React from 'react';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { LAWYER_NAME, OAB_NUMBER } from '../constants';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <div className="bg-neutral-900 text-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Sobre o Escritório</h1>
          <p className="text-neutral-400 max-w-2xl mx-auto">Conheça a história e os valores que guiam nossa advocacia.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Lawyer Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div className="order-2 lg:order-1">
             <h2 className="text-3xl font-heading font-bold text-neutral-900 mb-2">{LAWYER_NAME}</h2>
             <p className="text-gold-600 font-semibold mb-6">Advogado Fundador - OAB/SP {OAB_NUMBER}</p>
             
             <div className="prose prose-neutral text-neutral-600">
               <p className="mb-4">
                 Com mais de uma década de atuação, Cristopher Tomiello Soldaini consolidou sua carreira pautada na ética, na combatividade e, acima de tudo, na humanização do Direito.
               </p>
               <p className="mb-4">
                 Especialista em Direito Processual Civil e do Trabalho, fundou o escritório com a visão de que a advocacia moderna exige não apenas conhecimento técnico profundo, mas também uma capacidade singular de entender a dor do cliente e transformá-la em estratégia jurídica vencedora.
               </p>
               <p>
                 Sua trajetória é marcada por importantes vitórias em casos complexos de Direito do Consumidor e Família, sempre buscando a solução mais célere e eficaz para seus constituintes.
               </p>
             </div>

             <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-4 bg-neutral-50 rounded border border-neutral-100">
                   <GraduationCap className="text-gold-500 mb-2" />
                   <h4 className="font-bold text-neutral-900">Formação</h4>
                   <p className="text-sm text-neutral-600">Bacharel em Direito com Especialização em Processo Civil.</p>
                </div>
                <div className="p-4 bg-neutral-50 rounded border border-neutral-100">
                   <Briefcase className="text-gold-500 mb-2" />
                   <h4 className="font-bold text-neutral-900">Experiência</h4>
                   <p className="text-sm text-neutral-600">Mais de 10 anos de atuação contenciosa e consultiva.</p>
                </div>
             </div>
          </div>
          <div className="order-1 lg:order-2">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt={LAWYER_NAME}
              className="w-full h-auto rounded-sm shadow-2xl object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>

        {/* Values */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-neutral-900">Nossa Filosofia</h2>
            <div className="w-20 h-1 bg-gold-500 mx-auto mt-4"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
             <div className="p-8 bg-white shadow-lg rounded-sm hover:-translate-y-2 transition-transform duration-300">
               <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center text-gold-500 mx-auto mb-6">
                 <span className="text-2xl">⚖️</span>
               </div>
               <h3 className="text-xl font-bold mb-4">Justiça Acessível</h3>
               <p className="text-neutral-600">Democratizar o acesso aos direitos, explicando o "juridiquês" de forma simples e direta.</p>
             </div>
             
             <div className="p-8 bg-white shadow-lg rounded-sm hover:-translate-y-2 transition-transform duration-300">
               <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center text-gold-500 mx-auto mb-6">
                 <span className="text-2xl">🤝</span>
               </div>
               <h3 className="text-xl font-bold mb-4">Atendimento Humanizado</h3>
               <p className="text-neutral-600">Cada cliente é único. Tratamos cada caso com a empatia e a atenção exclusiva que ele merece.</p>
             </div>

             <div className="p-8 bg-white shadow-lg rounded-sm hover:-translate-y-2 transition-transform duration-300">
               <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center text-gold-500 mx-auto mb-6">
                 <span className="text-2xl">🎯</span>
               </div>
               <h3 className="text-xl font-bold mb-4">Estratégia Focada</h3>
               <p className="text-neutral-600">Não buscamos apenas entrar com processos, mas sim resolver problemas da forma mais inteligente possível.</p>
             </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gold-50 rounded-2xl p-12 text-center">
           <h2 className="text-2xl md:text-3xl font-heading font-bold text-neutral-900 mb-6">
             Identificou-se com nossa forma de trabalhar?
           </h2>
           <p className="text-neutral-600 mb-8 max-w-2xl mx-auto">
             Agende uma conversa inicial para entendermos seu caso e traçarmos juntos a melhor estratégia.
           </p>
           <Link to="/contato">
             <Button>Falar com Dr. Cristopher</Button>
           </Link>
        </div>
      </div>
    </div>
  );
};

export default About;