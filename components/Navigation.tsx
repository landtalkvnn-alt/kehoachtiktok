
import React, { useState, useEffect } from 'react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Mục tiêu', href: '#objectives' },
    { name: 'Định vị', href: '#positioning' },
    { name: 'Tuyến nội dung', href: '#pillars' },
    { name: 'Gợi ý video', href: '#ideas' },
    { name: 'Cấu trúc clip', href: '#structure' },
    { name: 'Lịch đăng', href: '#schedule' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-bold text-white">KA</div>
          <span className={`font-bold text-xl uppercase tracking-wider ${isScrolled ? 'text-gray-900' : 'text-white md:text-gray-900 lg:text-white'}`}>HEAD Khánh An</span>
        </div>
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`text-sm font-medium hover:text-red-600 transition-colors ${isScrolled ? 'text-gray-600' : 'text-white md:text-gray-600 lg:text-white'}`}
            >
              {item.name}
            </a>
          ))}
        </div>
        <a href="#ideas" className="bg-red-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20">
          Xem gợi ý nội dung
        </a>
      </div>
    </nav>
  );
};

export default Navigation;
