import React from 'react';
import { motion } from 'framer-motion';
import { WHATSAPP_LINK } from '../constants';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Escritório de Advocacia - Justiça" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-neutral-900/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-6 px-4 py-1 border border-gold-500 rounded-full bg-neutral-900/50 backdrop-blur-sm">
             <span className="text-gold-500 text-sm font-semibold uppercase tracking-widest">Mais de 10 anos de experiência</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 leading-tight">
            Defesa jurídica com <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
              excelência e transparência
            </span>
          </h1>

          <p className="text-lg md:text-xl text-neutral-300 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
            Especialistas em Direito do Consumidor, Família e Trabalhista. 
            Transformamos desafios jurídicos em soluções estratégicas para você.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <Button>Falar com Advogado</Button>
            </a>
            <a href="#areas-de-atuacao">
              <Button variant="outline">Conhecer Áreas</Button>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white/50 rounded-full"></div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;