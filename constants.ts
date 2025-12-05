import { Scale, Users, Briefcase, FileText, Gavel } from 'lucide-react';
import { ServiceArea, NavItem } from './types';

export const COMPANY_NAME = "TOMIELLO & SOLDAINI";
export const LAWYER_NAME = "Cristopher Tomiello Soldaini";
export const OAB_NUMBER = "336068/SP";
export const ADDRESS = "Av. Paulista, 1000 - Bela Vista, São Paulo - SP"; // Placeholder address
export const PHONE_DISPLAY = "(11) 98221-1528";
export const PHONE_LINK = "5511982211528";
export const EMAIL = "contato@tomielloesoldaini.com.br";
export const WHATSAPP_LINK = "https://wa.me/5511982211528";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '/' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Áreas de Atuação', href: '/atuacao' },
  { label: 'Contato', href: '/contato' },
];

export const SERVICES: ServiceArea[] = [
  {
    id: 'consumidor',
    title: 'Direito do Consumidor',
    description: 'Defesa contra abusos de empresas, bancos, companhias aéreas e prestadores de serviços.',
    icon: Scale,
    details: [
      'Indenização por danos morais e materiais',
      'Problemas com voos (atraso, cancelamento)',
      'Cobranças indevidas e negativacao no SPC/Serasa',
      'Planos de saúde e contratos bancários'
    ]
  },
  {
    id: 'familia',
    title: 'Direito de Família',
    description: 'Soluções humanizadas para conflitos familiares, divórcios e guarda de filhos.',
    icon: Users,
    details: [
      'Divórcio judicial e extrajudicial',
      'Ação de alimentos (pensão)',
      'Guarda e regulamentação de visitas',
      'Inventários e partilha de bens'
    ]
  },
  {
    id: 'trabalhista',
    title: 'Direito do Trabalho',
    description: 'Proteção dos direitos do trabalhador contra demissões injustas e irregularidades.',
    icon: Briefcase,
    details: [
      'Reversão de justa causa',
      'Horas extras e verbas rescisórias',
      'Assédio moral no trabalho',
      'Reconhecimento de vínculo empregatício'
    ]
  },
  {
    id: 'processual',
    title: 'Processual Civil e do Trabalho',
    description: 'Atuação técnica e estratégica em processos judiciais complexos.',
    icon: Gavel,
    details: [
      'Recursos em instâncias superiores',
      'Execução de sentenças',
      'Defesa em ações indenizatórias',
      'Consultoria preventiva para empresas'
    ]
  }
];