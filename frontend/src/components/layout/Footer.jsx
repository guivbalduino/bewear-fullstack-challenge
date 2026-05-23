import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white py-12 mt-auto">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center text-sm">
        <div className="mb-6 md:mb-0 flex flex-col items-center md:items-start">
          <h2 className="font-anton text-2xl uppercase tracking-wider">BEWEAR</h2>
          <p className="text-gray-500 text-xs mt-2 uppercase tracking-widest">
            © {new Date().getFullYear()} BEWEAR URBAN APPAREL. TODOS OS DIREITOS RESERVADOS.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 font-medium text-xs tracking-widest text-gray-400">
          <Link to="/" className="hover:text-white transition-colors uppercase">Termos de uso</Link>
          <Link to="/" className="hover:text-white transition-colors uppercase">Privacidade</Link>
          <Link to="/catalog" className="hover:text-white transition-colors uppercase">Produtos</Link>
          <Link to="/bag" className="hover:text-white transition-colors uppercase">Sacola</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
