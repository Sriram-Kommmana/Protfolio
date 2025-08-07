import React, { useState } from 'react';
import { HyperText } from '@/components/magicui/hyper-text';
import { Menu, X } from 'lucide-react';

type NavItem = {
  label: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-[rgba(0,0,0,0.75)] backdrop-blur-md">
      <div className="max-w-6xl !mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <div className="flex-shrink-0">
            <HyperText className="text-white text-2xl sm:text-3xl font-black whitespace-nowrap">
              &lt;SRIRAM/&gt;
            </HyperText>
          </div>

          <div className="hidden md:flex items-center !space-x-8 !lg:space-x-12">
            {navItems.map(item => (
              <a
                key={item.label}
                href={item.href}
                className="relative russo-one-regular !text-lg lg:text-base text-white transition-colors duration-200
                           after:absolute after:left-0 after:bottom-0 after:h-[2px]
                           after:w-0 after:bg-white after:transition-all after:duration-300
                           hover:after:w-full hover:text-gray-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="md:hidden">
                      <button
              onClick={() => setIsOpen(prev => !prev)}
              className="text-white p-2 rounded-md transition-colors duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
        isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-black/90 backdrop-blur-md border-t border-white/10">
          <div className="px-4 py-6 space-y-4">
            {navItems.map(item => (
              <a
                key={item.label}
                href={item.href}
                className="block text-white text-lg py-2 px-3 rounded-md transition-colors duration-200 
                          hover:bg-white/10 hover:text-gray-200"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;