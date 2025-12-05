import React from 'react';
import { SERVICES, WHATSAPP_LINK } from '../constants';
import { CheckCircle } from 'lucide-react';
import Button from '../components/Button';

// Helper function to get reliable image URLs
const getImageUrl = (id: string) => {
  const params = "?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
  
  switch (id) {
    case 'consumidor':
      // Credit card / Payment transaction - Reliable URL
      return `https://images.unsplash.com/photo-1556742043-38e84f88ae1e${params}`;
    case 'familia':
      // Happy family smiling - Reliable URL
      return `https://images.unsplash.com/photo-1609220136736-443140cffec6${params}`;
    case 'trabalhista':
      // Professional Handshake - Reliable URL
      return `https://images.unsplash.com/photo-1521791136064-7986c2920216${params}`;
    case 'processual':
      // Judge Gavel / Court - Reliable URL
      return `https://images.unsplash.com/photo-1589829545856-d10d557cf95f${params}`;
    default:
      // Scales of Justice (Fallback)
      return `https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33${params}`;
  }
};

const PracticeAreas: React.FC = () => {
  return (
    <div className="pt-24 pb-16">
      <div className="bg-neutral-900 text-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Áreas de Atuação</h1>
          <p className="text-neutral-400 max-w-2xl mx-auto">Soluções jurídicas completas para pessoas físicas e empresas.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {SERVICES.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div key={service.id} id={service.id} className={`flex flex-col lg:flex-row gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-50 text-gold-700 rounded-full text-sm font-semibold uppercase tracking-wider">
                  <service.icon size={16} />
                  <span>Especialidade</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900">
                  {service.title}
                </h2>
                <p className="text-lg text-neutral-600 leading-relaxed">
                  {service.description}
                </p>
                <div className="bg-white border border-neutral-100 p-6 rounded-lg shadow-sm">
                  <h4 className="font-bold text-neutral-900 mb-4 border-b pb-2">Como podemos ajudar:</h4>
                  <ul className="space-y-3">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="text-gold-500 shrink-0 mt-1" size={18} />
                        <span className="text-neutral-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4">
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                    <Button>Agendar Consulta nesta área</Button>
                  </a>
                </div>
              </div>
              <div className="flex-1 w-full">
                <div className="relative">
                    <img 
                      src={getImageUrl(service.id)}
                      alt={service.title} 
                      className="w-full h-[400px] object-cover rounded-sm shadow-xl bg-neutral-100"
                      onError={(e) => {
                        // Fallback in case even the specific URL fails, though unlikely
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                      }}
                    />
                    <div className={`absolute -bottom-4 -right-4 w-full h-full border-2 border-gold-500 rounded-sm -z-10 ${!isEven ? '-left-4' : '-right-4'}`}></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-24 bg-neutral-100 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-heading font-bold mb-6">Não encontrou o que procura?</h2>
          <p className="text-neutral-600 mb-8">
            O Direito é vasto e cada caso possui suas particularidades. Entre em contato para avaliarmos sua situação específica.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white">Fale Conosco</Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default PracticeAreas;