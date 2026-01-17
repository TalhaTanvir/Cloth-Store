import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiMenu, FiX, FiSearch, FiUser, FiHeart } from 'react-icons/fi';
import { useSelector, useDispatch } from 'react-redux';
import { toggleCart } from '../store/uiSlice';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const dispatch = useDispatch();
  const totalQuantity = useSelector(state => state.cart.totalQuantity);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleCartClick = () => {
    dispatch(toggleCart());
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'New Arrivals', path: '/new-arrivals' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <h1 className="text-2xl md:text-3xl font-bold font-heading">ELEGANCE</h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-700 hover:text-primary transition-colors duration-300 font-medium"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center space-x-4 md:space-x-6">
            {/* Search Icon */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-gray-700 hover:text-primary transition-colors duration-300"
              aria-label="Search"
            >
              <FiSearch className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            {/* User Icon */}
            <Link
              to="/account"
              className="hidden md:block text-gray-700 hover:text-primary transition-colors duration-300"
              aria-label="Account"
            >
              <FiUser className="w-5 h-5 md:w-6 md:h-6" />
            </Link>

            {/* Wishlist Icon */}
            <Link
              to="/wishlist"
              className="hidden md:block text-gray-700 hover:text-primary transition-colors duration-300"
              aria-label="Wishlist"
            >
              <FiHeart className="w-5 h-5 md:w-6 md:h-6" />
            </Link>

            {/* Cart Icon */}
            <button
              onClick={handleCartClick}
              className="relative text-gray-700 hover:text-primary transition-colors duration-300"
              aria-label="Shopping cart"
            >
              <FiShoppingBag className="w-5 h-5 md:w-6 md:h-6" />
              {totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                  {totalQuantity}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden text-gray-700 hover:text-primary transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <FiX className="w-6 h-6" />
              ) : (
                <FiMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="py-4 border-t border-gray-200">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                autoFocus
              />
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <nav className="container-custom py-4">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={toggleMobileMenu}
                  className="text-gray-700 hover:text-primary transition-colors duration-300 font-medium py-2"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center space-x-6 pt-4 border-t border-gray-200">
                <Link
                  to="/account"
                  onClick={toggleMobileMenu}
                  className="text-gray-700 hover:text-primary transition-colors duration-300 flex items-center space-x-2"
                >
                  <FiUser className="w-5 h-5" />
                  <span>Account</span>
                </Link>
                <Link
                  to="/wishlist"
                  onClick={toggleMobileMenu}
                  className="text-gray-700 hover:text-primary transition-colors duration-300 flex items-center space-x-2"
                >
                  <FiHeart className="w-5 h-5" />
                  <span>Wishlist</span>
                </Link>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
