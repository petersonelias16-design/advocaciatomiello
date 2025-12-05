import React from 'react';
import { NavLink } from 'react-router-dom';
import { Scale, MapPin, Phone, Mail, Instagram, Facebook, Linkedin } from 'lucide-react';
import { COMPANY_NAME, ADDRESS, PHONE_DISPLAY, EMAIL, OAB_NUMBER } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white pt-16 pb-8 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Scale className="text-gold-500" size={32} />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl tracking-widest">
                  TOMIELLO & <span className="text-gold-500">SOLDAINI</span>
                </span>
                <span className="text-xs tracking-[0.3em] uppercase text-neutral-400">
                  Advocacia
                </span>
              </div>
            </div>
            <p className="text-neutral-400 leading-relaxed text-sm">
              Mais de 10 anos de experiência transformando desafios em soluções jurídicas com excelência e transparência.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-neutral-400 hover:text-gold-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-neutral-400 hover:text-gold-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-neutral-400 hover:text-gold-500 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6 border-b border-neutral-800 pb-2 inline-block">Menu Rápido</h3>
            <ul className="space-y-3">
              <li><NavLink to="/" className="text-neutral-400 hover:text-gold-500 transition-colors text-sm">Início</NavLink></li>
              <li><NavLink to="/sobre" className="text-neutral-400 hover:text-gold-500 transition-colors text-sm">Sobre o Advogado</NavLink></li>
              <li><NavLink to="/atuacao" className="text-neutral-400 hover:text-gold-500 transition-colors text-sm">Áreas de Atuação</NavLink></li>
              <li><NavLink to="/contato" className="text-neutral-400 hover:text-gold-500 transition-colors text-sm">Contato</NavLink></li>
              <li><NavLink to="/politica-privacidade" className="text-neutral-400 hover:text-gold-500 transition-colors text-sm">Política de Privacidade</NavLink></li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6 border-b border-neutral-800 pb-2 inline-block">Áreas de Atuação</h3>
            <ul className="space-y-3">
              <li><NavLink to="/atuacao" className="text-neutral-400 hover:text-gold-500 transition-colors text-sm">Direito do Consumidor</NavLink></li>
              <li><NavLink to="/atuacao" className="text-neutral-400 hover:text-gold-500 transition-colors text-sm">Direito de Família</NavLink></li>
              <li><NavLink to="/atuacao" className="text-neutral-400 hover:text-gold-500 transition-colors text-sm">Direito do Trabalho</NavLink></li>
              <li><NavLink to="/atuacao" className="text-neutral-400 hover:text-gold-500 transition-colors text-sm">Direito Processual</NavLink></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6 border-b border-neutral-800 pb-2 inline-block">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-neutral-400 text-sm">
                <MapPin className="text-gold-500 shrink-0 mt-1" size={16} />
                <span>{ADDRESS}</span>
              </li>
              <li className="flex items-center gap-3 text-neutral-400 text-sm">
                <Phone className="text-gold-500 shrink-0" size={16} />
                <span>{PHONE_DISPLAY}</span>
              </li>
              <li className="flex items-center gap-3 text-neutral-400 text-sm">
                <Mail className="text-gold-500 shrink-0" size={16} />
                <span>{EMAIL}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 mt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm text-neutral-500">
          <p>&copy; {currentYear} {COMPANY_NAME}. Todos os direitos reservados. OAB/SP {OAB_NUMBER}</p>
          <p className="mt-2 md:mt-0">Desenvolvido com excelência.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;