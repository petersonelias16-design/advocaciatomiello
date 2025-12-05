import React from 'react';
import ContactForm from '../components/ContactForm';
import { ADDRESS, EMAIL, PHONE_DISPLAY, WHATSAPP_LINK } from '../constants';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-16 bg-neutral-50 min-h-screen">
       <div className="bg-neutral-900 text-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Entre em Contato</h1>
          <p className="text-neutral-400 max-w-2xl mx-auto">Estamos à disposição para atender você com agilidade e eficiência.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 shadow-md rounded-sm border-l-4 border-gold-500">
               <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
                 <MapPin className="text-gold-500" /> Endereço
               </h3>
               <p className="text-neutral-600">{ADDRESS}</p>
            </div>

            <div className="bg-white p-6 shadow-md rounded-sm border-l-4 border-gold-500">
               <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
                 <Phone className="text-gold-500" /> Telefones
               </h3>
               <p className="text-neutral-600 mb-2 font-medium">{PHONE_DISPLAY}</p>
               <a 
                 href={WHATSAPP_LINK} 
                 className="inline-flex items-center text-sm text-green-600 hover:underline font-semibold"
                 target="_blank"
                 rel="noopener noreferrer"
               >
                 <MessageCircle size={16} className="mr-1" /> Chamar no WhatsApp
               </a>
            </div>

            <div className="bg-white p-6 shadow-md rounded-sm border-l-4 border-gold-500">
               <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
                 <Mail className="text-gold-500" /> E-mail
               </h3>
               <p className="text-neutral-600 break-all">{EMAIL}</p>
            </div>

            <div className="bg-white p-6 shadow-md rounded-sm border-l-4 border-gold-500">
               <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
                 <Clock className="text-gold-500" /> Horário
               </h3>
               <p className="text-neutral-600">Segunda a Sexta: 09h às 18h</p>
               <p className="text-neutral-500 text-sm mt-1">Atendimento Online para todo o Brasil.</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 shadow-lg rounded-sm">
              <h2 className="text-2xl font-heading font-bold mb-6 text-neutral-900">Envie sua mensagem</h2>
              <p className="text-neutral-600 mb-8">
                Preencha o formulário abaixo descrevendo brevemente o seu caso. Retornaremos o mais breve possível.
              </p>
              <ContactForm />
            </div>
          </div>

        </div>

        {/* Map Placeholder */}
        <div className="mt-16 bg-white p-4 shadow-md rounded-sm">
           <div className="w-full h-[400px] bg-neutral-200 flex items-center justify-center relative overflow-hidden rounded">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197577884224!2d-46.65215688502219!3d-23.56385158468155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001310-100!5e0!3m2!1spt-BR!2sbr!4v1625680000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={false} 
                loading="lazy"
                title="Localização do Escritório"
              ></iframe>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;