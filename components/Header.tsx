'use client';

import { useState } from 'react';

interface HeaderProps {
  widgetVisible: boolean;
  setWidgetVisible: (visible: boolean) => void;
}

export default function Header({ widgetVisible, setWidgetVisible }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed w-full bg-white shadow-md z-10">
        <nav className="container mx-auto flex justify-between items-center py-6 px-6 relative">
          <a href="#hero" className="font-bold text-2xl text-gray-800 hover:text-blue-400 transition-colors duration-300">
            Linh Nguyen&apos;s Portfolio
          </a>

          <button 
            id="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            className="block md:hidden focus:outline-none z-20 relative"
            aria-label="Toggle menu"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 25 25">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 5h16M10 12h16M10 19h16" />
            </svg>
          </button>

          <ul 
            id="menu"
            className={`${menuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row items-start md:items-center
            absolute md:static top-full left-0 w-full md:w-auto
            bg-white md:bg-transparent shadow-md md:shadow-none
            transition-all duration-300 ease-in-out
            space-y-6 md:space-y-0 md:gap-8 py-6 px-8 md:py-0 md:px-0 z-20`}
          >
            <li><a href="#about" className="block text-lg hover:text-blue-500">About</a></li>
            <li><a href="#projects" className="block text-lg hover:text-blue-500">Projects</a></li>
            <li><a href="#contact" className="block text-lg hover:text-blue-500">Contact</a></li>
            <li><a href="#others" className="block text-lg hover:text-blue-500">Others</a></li>
          </ul>
        </nav>

        <div className="absolute top-24 right-6 flex items-center gap-2 toggle-container">
          <label className="text-sm font-medium text-gray-700">Exchange Widget</label>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              id="toggleWidget"
              checked={widgetVisible}
              onChange={(e) => setWidgetVisible(e.target.checked)}
              className="sr-only peer" 
            />
            <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-500 transition-all"></div>
            <span className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-5"></span>
          </label>
        </div>
      </header>
    </>
  );
}