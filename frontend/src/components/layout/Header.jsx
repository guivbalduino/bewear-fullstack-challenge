import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ cartCount = 0, onOpenCart }) => {
  const location = useLocation();

  return (
    <header className="w-full top-0 sticky bg-white z-50 border-b border-brand-border">
      <nav className="flex justify-between items-center w-full px-6 py-4 md:px-12 max-w-[1440px] mx-auto">
        <div className="flex items-center gap-12">
          {/* Logo */}
          <Link to="/" className="font-display text-4xl uppercase tracking-tighter text-black flex items-center">
            BEWEAR<sup className="text-xs align-super font-bold ml-0.5">®</sup>
          </Link>
          
          {/* Navigation Links */}
          <ul className="hidden md:flex gap-8 font-body-md text-sm uppercase tracking-wider items-center">
            <li>
              <Link 
                to="/catalog" 
                className={`transition-colors duration-200 ${
                  location.pathname === '/catalog' 
                    ? 'text-black font-bold border-b-2 border-black pb-1' 
                    : 'text-gray-500 pb-1 hover:text-black'
                }`}
              >
                SHOP ALL
              </Link>
            </li>
            <li>
              <Link 
                to="/catalog?category=outerwear" 
                className="text-gray-500 pb-1 hover:text-black transition-colors duration-200"
              >
                COLLECTIONS
              </Link>
            </li>
            <li>
              <Link 
                to="/" 
                className="text-gray-500 pb-1 hover:text-black transition-colors duration-200"
              >
                ABOUT
              </Link>
            </li>
          </ul>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6">
          <Link to="/catalog" className="cursor-pointer hover:opacity-75 transition-opacity text-black flex items-center">
            <span className="material-symbols-outlined">search</span>
          </Link>
          <button 
            onClick={onOpenCart} 
            className="cursor-pointer hover:opacity-75 transition-opacity text-black flex items-center relative focus:outline-none bg-transparent border-0 p-0"
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-purple text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <Link to="/orders" className="cursor-pointer hover:opacity-75 transition-opacity text-black flex items-center">
            <span className="material-symbols-outlined">person</span>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;

