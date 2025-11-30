import { BusinessInfo, Product } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Papelaria Mzungu",
  legalName: "MZUNGU COMERCIAL. SU LDA",
  nuit: "402076232",
  phone: "861660402",
  whatsapp: "861660402",
  email: "mzungu.joaquim@gmail.com",
  province: "Zambézia",
  district: "Morrumbala",
  location: "Mercado Central de Morrumbala",
  currency: "MT"
};

export const MOCK_PRODUCTS: Product[] = [
  // Material Escolar Básico
  {
    id: "1",
    name: "Kit Escolar Completo",
    originalPrice: 1200,
    salePrice: 950,
    image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=600&q=80",
    category: "Material Escolar",
    description: "O essencial para o sucesso: Mochila básica, 5 cadernos, estojo, canetas e lápis.",
    stock: 50
  },
  {
    id: "2",
    name: "Pack Cadernos A4 (10 Unidades)",
    originalPrice: 600,
    salePrice: 450,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
    category: "Material Escolar",
    description: "Cadernos de linha ou quadriculados, capa dura resistente. Ideal para todas as disciplinas.",
    stock: 150
  },
  {
    id: "3",
    name: "Mochila Escolar Resistente",
    originalPrice: 1500,
    salePrice: 1100,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    category: "Material Escolar",
    description: "Mochila reforçada com compartimento para laptop e vários bolsos. Várias cores.",
    stock: 30
  },

  // Material de Escritório
  {
    id: "4",
    name: "Resma de Papel A4 (500 folhas)",
    originalPrice: 400,
    salePrice: 320,
    image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80",
    category: "Escritório",
    description: "Papel branco de alta qualidade (75g). Essencial para impressões e documentos oficiais.",
    stock: 200
  },
  {
    id: "5",
    name: "Conjunto de Pastas de Arquivo",
    originalPrice: 250,
    salePrice: 180,
    image: "https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=600&q=80",
    category: "Escritório",
    description: "Pack de 5 pastas de arquivo AZ ou suspensas. Organize o seu escritório ou negócio.",
    stock: 80
  },

  // Material Artístico/Criativo
  {
    id: "6",
    name: "Caixa Lápis de Cor (24 Cores)",
    originalPrice: 350,
    salePrice: 250,
    image: "https://images.unsplash.com/photo-1515965885361-f1e0095517ea?auto=format&fit=crop&w=600&q=80",
    category: "Artes",
    description: "Cores vivas e mina resistente. Perfeito para aulas de desenho e jovens artistas.",
    stock: 60
  },
  {
    id: "7",
    name: "Caderno de Desenho Profissional",
    originalPrice: 300,
    salePrice: 220,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
    category: "Artes",
    description: "Papel de gramatura alta, ideal para grafite, carvão e tinta.",
    stock: 40
  },

  // Serviços
  {
    id: "8",
    name: "Serviço de Impressão e Fotocópias",
    originalPrice: 10,
    salePrice: 5,
    image: "https://images.unsplash.com/photo-1616499370260-485b3e5ed653?auto=format&fit=crop&w=600&q=80",
    category: "Serviços",
    description: "Preço por página (P/B). Qualidade laser. Fazemos encadernações na hora.",
    stock: 9999
  },

  // Conveniência
  {
    id: "9",
    name: "Agenda / Planner 2025",
    originalPrice: 500,
    salePrice: 350,
    image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=600&q=80",
    category: "Conveniência",
    description: "Organize o seu ano com estilo. Capa em couro sintético e separadores mensais.",
    stock: 45
  }
];