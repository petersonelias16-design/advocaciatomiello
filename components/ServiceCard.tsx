import React from 'react';
import { LucideIcon, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  details: string[];
}

const ServiceCard: React.FC<ServiceCardProps> = ({ id, title, description, icon: Icon, details }) => {
  return (
    <motion.div 
      className="group bg-white p-8 border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-300 rounded-sm relative overflow-hidden flex flex-col h-full"
      whileHover={{ y: -5 }}
    >
      <div className="absolute top-0 left-0 w-1 h-0 bg-gold-500 group-hover:h-full transition-all duration-300"></div>
      
      <div className="mb-6 inline-block p-4 bg-neutral-50 rounded-full text-gold-600 group-hover:bg-gold-600 group-hover:text-white transition-colors duration-300 self-start">
        <Icon size={32} strokeWidth={1.5} />
      </div>
      
      <h3 className="text-xl font-heading font-bold text-neutral-900 mb-3 group-hover:text-gold-600 transition-colors">
        {title}
      </h3>
      
      <p className="text-neutral-600 mb-6 leading-relaxed text-sm">
        {description}
      </p>

      <ul className="space-y-2 mb-8 border-t border-neutral-100 pt-6 flex-grow">
        {details.slice(0, 3).map((detail, index) => (
          <li key={index} className="flex items-start text-sm text-neutral-500">
            <span className="mr-2 text-gold-500 shrink-0">•</span>
            {detail}
          </li>
        ))}
      </ul>

      <Link 
        to={`/atuacao#${id}`} 
        className="inline-flex items-center text-sm font-semibold text-gold-600 uppercase tracking-wider group-hover:gap-2 transition-all mt-auto"
      >
        Saiba mais <ArrowRight size={16} className="ml-2" />
      </Link>
    </motion.div>
  );
};

export default ServiceCard;