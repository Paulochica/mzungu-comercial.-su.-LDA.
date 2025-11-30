import React from 'react';
import { BUSINESS_INFO, MOCK_PRODUCTS } from './constants';
import CountDown from './components/CountDown';
import ProductCard from './components/ProductCard';
import Assistant from './components/Assistant';
import { Phone, MapPin, Mail, ShoppingBag, Menu, MessageCircle, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-gray-100 selection:bg-brand-red selection:text-white font-sans">
      
      {/* Top Bar */}
      <div className="bg-brand-red text-white text-xs md:text-sm py-2 px-4 text-center font-bold tracking-wider">
        PROMOÇÃO BLACK FRIDAY - ATÉ 50% DE DESCONTO - ENTREGAS EM MORRUMBALA
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-black/90 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-brand-red" size={28} />
            <h1 className="text-2xl font-black italic tracking-tighter text-white">
              MZUNGU<span className="text-brand-red">.</span>
            </h1>
          </div>
          <nav className="hidden md:flex gap-6 font-bold text-sm text-gray-300">
            <a href="#home" className="hover:text-brand-red transition-colors">INÍCIO</a>
            <a href="#offers" className="hover:text-brand-red transition-colors">OFERTAS</a>
            <a href="#location" className="hover:text-brand-red transition-colors">LOCALIZAÇÃO</a>
          </nav>
          <a 
            href={`https://wa.me/258${BUSINESS_INFO.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition-transform hover:scale-105"
          >
            <MessageCircle size={18} />
            <span className="hidden md:inline">WhatsApp</span>
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative py-20 px-4 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800 via-black to-black opacity-50 -z-10"></div>
          
          <div className="container mx-auto text-center max-w-4xl">
            <div className="inline-block bg-brand-red text-white px-3 py-1 text-sm font-black uppercase mb-6 transform -rotate-2">
              Não perca esta oportunidade
            </div>
            <h2 className="text-5xl md:text-8xl font-black text-white mb-6 leading-tight tracking-tighter">
              BLACK <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-red-800">FRIDAY</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Os melhores preços da Zambézia. Material escolar, eletrónicos e muito mais com preços inacreditáveis na {BUSINESS_INFO.name}.
            </p>
            
            <CountDown />
            
            <div className="mt-10">
              <a href="#offers" className="bg-white text-black text-lg md:text-xl font-black px-8 py-4 rounded-lg hover:bg-brand-red hover:text-white transition-all duration-300 inline-flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(217,4,41,0.6)]">
                VER OFERTAS AGORA
              </a>
            </div>
          </div>
        </section>

        {/* Benefits Banner */}
        <div className="bg-brand-dark border-y border-gray-800 py-8">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-gray-800 p-3 rounded-full mb-3 text-brand-red">
                <AlertTriangle size={24} />
              </div>
              <h3 className="font-bold text-white mb-1">Stock Limitado</h3>
              <p className="text-gray-400 text-sm">Aproveite antes que acabe</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-gray-800 p-3 rounded-full mb-3 text-brand-red">
                <ShoppingBag size={24} />
              </div>
              <h3 className="font-bold text-white mb-1">Qualidade Garantida</h3>
              <p className="text-gray-400 text-sm">Produtos originais e duráveis</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-gray-800 p-3 rounded-full mb-3 text-brand-red">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold text-white mb-1">Fácil Acesso</h3>
              <p className="text-gray-400 text-sm">{BUSINESS_INFO.district} - Centro</p>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <section id="offers" className="py-20 container mx-auto px-4">
          <div className="flex items-end justify-between mb-10 border-b border-gray-800 pb-4">
            <div>
              <h3 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-2">Grande Liquidação</h3>
              <h2 className="text-3xl md:text-5xl font-black text-white">Destaques</h2>
            </div>
            <a href={`https://wa.me/258${BUSINESS_INFO.whatsapp}`} className="hidden md:block text-gray-400 hover:text-white text-sm font-bold underline">
              Ver catálogo completo no WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
             <a href={`https://wa.me/258${BUSINESS_INFO.whatsapp}`} className="text-gray-400 hover:text-white text-sm font-bold underline">
              Ver catálogo completo no WhatsApp
            </a>
          </div>
        </section>

        {/* Location & Info */}
        <section id="location" className="bg-brand-dark py-20 border-t border-gray-800">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-black text-white">Visite a nossa loja</h2>
              <p className="text-gray-400">
                Estamos localizados no coração de Morrumbala. Venha ver os produtos pessoalmente e aproveitar o atendimento personalizado.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-4">
                  <MapPin className="text-brand-red mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Endereço</h4>
                    <p className="text-gray-400">{BUSINESS_INFO.location}, {BUSINESS_INFO.district}, {BUSINESS_INFO.province}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-brand-red mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Contacto</h4>
                    <p className="text-gray-400">{BUSINESS_INFO.phone}</p>
                    <p className="text-gray-400 text-sm">Seg - Sáb: 08:00 - 18:00</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="text-brand-red mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Email</h4>
                    <p className="text-gray-400">{BUSINESS_INFO.email}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-800 p-2 rounded-xl h-80 relative overflow-hidden group">
               {/* Placeholder for Map - Since we can't embed a real GMaps iframe without API Key in this constraint context effectively, using a stylized placeholder image */}
               <img 
                 src="https://picsum.photos/800/600?grayscale" 
                 alt="Mapa Morrumbala" 
                 className="w-full h-full object-cover rounded-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500"
               />
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="bg-brand-red text-white p-3 rounded-full shadow-lg animate-bounce">
                    <MapPin size={32} fill="white" />
                 </div>
               </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black border-t border-gray-900 py-10">
        <div className="container mx-auto px-4 text-center">
          <p className="font-black text-2xl text-white mb-2">{BUSINESS_INFO.legalName}</p>
          <p className="text-gray-500 text-sm mb-4">NUIT: {BUSINESS_INFO.nuit}</p>
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Todos os direitos reservados. Preços válidos salvo erro tipográfico ou ruptura de stock.
          </p>
        </div>
      </footer>

      {/* Sticky Call to Action Buttons */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
         {/* WhatsApp Button */}
        <a 
          href={`https://wa.me/258${BUSINESS_INFO.whatsapp}`}
          target="_blank" 
          rel="noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
          aria-label="Contactar no WhatsApp"
        >
          <MessageCircle size={24} fill="white" className="text-white" />
        </a>
      </div>
      
      {/* Gemini Assistant */}
      <Assistant />

    </div>
  );
};

export default App;