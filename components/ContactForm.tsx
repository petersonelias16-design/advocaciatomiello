import React, { useState } from 'react';
import Button from './Button';
import { useForm, SubmitHandler } from 'react-hook-form';
import { PHONE_LINK } from '../constants';

interface FormInputs {
  name: string;
  email: string;
  phone: string;
  message: string;
  terms: boolean;
}

const ContactForm: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormInputs>();

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    // In a real app, this would be an API call
    console.log(data);
    
    // Simulate API call
    setTimeout(() => {
        setIsSubmitted(true);
        // Construct WhatsApp message with form data
        const message = `Nome: ${data.name}%0AEmail: ${data.email}%0ATelefone: ${data.phone}%0AMensagem: ${data.message}`;
        window.open(`https://wa.me/${PHONE_LINK}?text=${message}`, '_blank');
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="bg-green-50 border border-green-200 p-8 rounded-lg text-center">
        <h3 className="text-xl font-heading font-semibold text-green-800 mb-2">Mensagem Recebida!</h3>
        <p className="text-green-700">Agradecemos o contato. Em breve retornaremos sua mensagem.</p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="mt-4 text-sm text-green-800 underline hover:text-green-900"
        >
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 shadow-xl rounded-sm border-t-4 border-gold-500">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-1">Nome Completo</label>
        <input 
          id="name"
          type="text" 
          className={`w-full px-4 py-3 border focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-colors ${errors.name ? 'border-red-500' : 'border-neutral-300'}`}
          placeholder="Seu nome"
          {...register("name", { required: "Nome é obrigatório" })}
        />
        {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name.message}</span>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">E-mail</label>
          <input 
            id="email"
            type="email" 
            className={`w-full px-4 py-3 border focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-colors ${errors.email ? 'border-red-500' : 'border-neutral-300'}`}
            placeholder="seu@email.com"
            {...register("email", { 
              required: "E-mail é obrigatório",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "E-mail inválido"
              }
            })}
          />
          {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-1">Telefone / WhatsApp</label>
          <input 
            id="phone"
            type="tel" 
            className={`w-full px-4 py-3 border focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-colors ${errors.phone ? 'border-red-500' : 'border-neutral-300'}`}
            placeholder="(11) 99999-9999"
            {...register("phone", { required: "Telefone é obrigatório" })}
          />
          {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone.message}</span>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-1">Como podemos ajudar?</label>
        <textarea 
          id="message"
          rows={4}
          className={`w-full px-4 py-3 border focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-colors ${errors.message ? 'border-red-500' : 'border-neutral-300'}`}
          placeholder="Descreva brevemente o seu caso..."
          {...register("message", { required: "Mensagem é obrigatória" })}
        ></textarea>
        {errors.message && <span className="text-red-500 text-xs mt-1">{errors.message.message}</span>}
      </div>

      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            id="terms"
            type="checkbox"
            className="focus:ring-gold-500 h-4 w-4 text-gold-600 border-gray-300 rounded"
            {...register("terms", { required: "Você deve aceitar os termos" })}
          />
        </div>
        <div className="ml-3 text-sm">
          <label htmlFor="terms" className="font-medium text-neutral-700">Concordo com a Política de Privacidade</label>
          <p className="text-neutral-500 text-xs mt-1">Seus dados estão seguros conosco e serão utilizados apenas para retorno do contato.</p>
          {errors.terms && <span className="text-red-500 text-xs">{errors.terms.message}</span>}
        </div>
      </div>

      <Button type="submit" fullWidth>Enviar Mensagem</Button>
    </form>
  );
};

export default ContactForm;