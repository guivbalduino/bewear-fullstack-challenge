import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, getCollections } from '../api';
import ProductCard from '../components/ui/ProductCard';

const HomePage = () => {
  const [collections, setCollections] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [carouselPage, setCarouselPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const ITEMS_PER_PAGE = 4;

  const totalCarouselPages = Math.max(1, Math.ceil(allProducts.length / ITEMS_PER_PAGE));
  const carouselStart = carouselPage * ITEMS_PER_PAGE;
  const visibleProducts = allProducts.slice(carouselStart, carouselStart + ITEMS_PER_PAGE);

  const prevCarousel = () => setCarouselPage(p => p > 0 ? p - 1 : totalCarouselPages - 1);
  const nextCarousel = () => setCarouselPage(p => p < totalCarouselPages - 1 ? p + 1 : 0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [collectionsData, productsData] = await Promise.all([
          getCollections(),
          getProducts()
        ]);
        setCollections(collectionsData);
        setAllProducts(productsData);
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <main className="px-4 md:px-10 max-w-[1440px] mx-auto pt-6" data-purpose="hero-banner">
        <section className="relative hero-container aspect-[4/3] md:aspect-[1440/800] w-full bg-brand-purple flex items-center justify-center overflow-hidden">
          {/* Background Image Layer */}
          <div className="absolute inset-0 z-0">
            <img 
              alt="Modelo vestindo fleece cinza em fundo roxo com texto Vida Com Estilo" 
              className="w-full h-full object-cover" 
              src="/hero_image.png"
            />
          </div>
          
          {/* Hero Content Overlay */}
          <div className="absolute inset-0 z-10 w-full h-full p-6 md:p-16 text-white uppercase pointer-events-none">
            {/* Top Left Text */}
            <div className="absolute top-8 left-8 md:top-16 md:left-16">
              <p className="font-sans text-sm md:text-base font-medium leading-tight tracking-wide">Leve uma</p>
            </div>
            
            {/* Middle Left Text */}
            <div className="absolute bottom-8 md:bottom-12 left-8 md:left-16 hidden sm:block">
              <p className="font-sans text-sm md:text-base leading-tight font-medium tracking-wide flex items-center h-full">Vista-se<br />com atitude.</p>
            </div>
            
            {/* Bottom Right Text */}
            <div className="absolute bottom-8 md:bottom-12 right-8 md:right-16 text-right hidden md:block">
              <p className="font-sans text-sm md:text-base leading-tight font-medium tracking-wide flex items-center h-full">Conforto &<br />Personalidade.</p>
            </div>
            
            {/* CTA Button */}
            <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 pointer-events-auto z-20">
              <Link to="/catalog">
                <button className="hero-glass-button normal-case px-10 py-3 md:px-14 md:py-3.5 rounded-full text-white font-medium transition-all shadow-lg tracking-wide text-sm md:text-base cursor-pointer hover:scale-105">
                  Comprar
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Featured Collections Section */}
      <section className="section-spacing px-6 md:px-12 max-w-[1440px] mx-auto" data-purpose="featured-collections">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loading ? (
            <div className="col-span-2 h-64 flex items-center justify-center text-gray-400">Carregando coleções...</div>
          ) : (
            collections.map(col => (
              <Link 
                key={col.id} 
                to={`/catalog?category=${col.id === 'streetwear' ? 'outerwear,tops' : 'bottoms,accessories'}`}
                className="relative group overflow-hidden rounded-3xl aspect-square md:aspect-[4/5] cursor-pointer block"
              >
                <img 
                  alt={col.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src={col.image}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  <h3 className="font-anton text-4xl md:text-5xl uppercase mb-4 tracking-wide">{col.name}</h3>
                  <button className="bg-white text-black px-8 py-3 rounded-full font-semibold w-max hover:bg-brand-purple hover:text-white transition-colors uppercase text-sm tracking-wider">
                    {col.cta}
                  </button>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="section-spacing px-6 md:px-12 max-w-[1440px] mx-auto" data-purpose="best-sellers-grid">
        <div className="flex justify-between items-end mb-10">
          <h3 className="font-anton text-3xl md:text-4xl uppercase tracking-wide">Mais vendidos</h3>
          <div className="flex items-center space-x-4">
            <Link 
              to="/catalog" 
              className="text-xs md:text-sm font-semibold border-b-2 border-black pb-1 hover:text-brand-purple hover:border-brand-purple transition-colors uppercase tracking-wider"
            >
              Ver todos
            </Link>
            <div className="flex space-x-2 hidden md:flex">
              <button onClick={prevCarousel} className="p-3 border border-black rounded-full hover:bg-black hover:text-white transition-colors">
                <span className="material-symbols-outlined flex items-center justify-center">arrow_back</span>
              </button>
              <button onClick={nextCarousel} className="p-3 border border-black rounded-full hover:bg-black hover:text-white transition-colors">
                <span className="material-symbols-outlined flex items-center justify-center">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            <div className="col-span-4 h-64 flex items-center justify-center text-gray-400">Carregando produtos...</div>
          ) : (
            visibleProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </section>

      {/* Philosophy Block */}
      <section className="bg-black text-white py-24 px-6 md:px-12 my-20" data-purpose="philosophy-block">
        <div className="max-w-[1000px] mx-auto text-center">
          <h2 className="font-anton text-4xl md:text-7xl uppercase mb-8 leading-tight tracking-wide">
            WE DON'T JUST MAKE CLOTHES.<br />
            <span className="text-brand-purple">WE BUILD CONFIDENCE.</span>
          </h2>
          <p className="text-base md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-light">
            Every stitch, every fabric, every design choice is made to empower you. Welcome to the new standard of urban wear.
          </p>
          <Link 
            to="/catalog" 
            className="inline-block border-2 border-white px-10 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
          >
            Explore a Marca
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-spacing px-6 md:px-12 max-w-[800px] mx-auto text-center" data-purpose="newsletter">
        <h3 className="font-anton text-3xl md:text-5xl uppercase mb-4 tracking-wide">Join the System</h3>
        <p className="text-gray-500 mb-8 text-sm md:text-base">Inscreva-se para acesso antecipado a novos drops e coleções exclusivas.</p>
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input 
            className="flex-1 bg-brand-lightGray border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-brand-purple focus:outline-none text-black" 
            placeholder="Seu e-mail" 
            required 
            type="email"
          />
          <button 
            className="bg-brand-purple text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-black transition-colors" 
            type="submit"
          >
            Assinar
          </button>
        </form>
      </section>
    </div>
  );
};

export default HomePage;
