'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

// Exchange Widget Component
function ExchangeWidget() {
  const [currency, setCurrency] = useState('USD');
  const [rate, setRate] = useState('Loading...');

  const fetchRate = async (selectedCurrency: string) => {
    setRate('Loading...');
    try {
      const response = await fetch(`https://open.er-api.com/v6/latest/${selectedCurrency}`);
      const data = await response.json();
      
      if (data.result === "success") {
        const vndRate = data.rates.VND;
        setRate(vndRate.toLocaleString('en-US', { maximumFractionDigits: 0 }));
      } else {
        throw new Error("Invalid data");
      }
    } catch (error) {
      setRate('Error fetching rate');
    }
  };

  useEffect(() => {
    fetchRate(currency);
  }, [currency]);

  return (
    <div 
      id="exchange-widget" 
      className="bg-white rounded-xl shadow-lg p-6 w-80 mx-auto mt-10 transition-transform duration-250 hover:scale-103"
    >
      <h3 className="text-xl font-semibold mb-4 text-gray-700 text-center">Exchange Rate</h3>
      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-gray-600 text-sm mb-1">Select currency:</label>
          <select 
            id="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full border rounded-lg p-2 text-gray-700"
          >
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="JPY">JPY - Japanese Yen</option>
            <option value="GBP">GBP - British Pound</option>
            <option value="AUD">AUD - Australian Dollar</option>
          </select>
        </div>

        <button 
          id="refreshRate"
          onClick={() => fetchRate(currency)}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
        >
          Refresh
        </button>

        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <p className="text-gray-600 text-sm">1 <span id="baseCurrency">{currency}</span> =</p>
          <p id="rate" className="text-2xl font-bold text-green-600">{rate}</p>
          <p className="text-gray-600 text-sm">VND (Vietnamese Dong)</p>
        </div>
      </div>
    </div>
  );
}

interface HeroProps {
  widgetVisible: boolean;
}

export default function Hero({ widgetVisible }: HeroProps) {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center bg-gradient-to-b from-blue-100 to-blue-200 pt-24 md:pt-24 px-4 md:px-10 fade-in scroll-section">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-16">
        <div className="flex-1 text-center md:text-left md:ml-10 max-w-2xl">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-gray-800 leading-tight md:whitespace-nowrap">
            Nguyen Kim Truc Linh
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 mb-2">
            Backend Developer | Student-researcher
          </p>
          <p className="max-w-md md:max-w-3xl text-gray-600 leading-relaxed">
            I am a backend developer and student-researcher passionate about building systems where logic and data drive meaningful outcomes. 
            I specialize in creating backend architectures that efficiently process complex modules and support scalable applications.
          </p>
        </div>

        <div className="relative w-80 h-80 md:ml-16">
          <Image
            src="/profile.JPG"
            alt="Profile Picture"
            width={320}
            height={320}
            className="rounded-full border-4 border-blue-300 shadow-lg w-full h-full object-cover z-10 relative"
            priority
          />
          <div className="absolute -bottom-2 -left-2 w-10 h-10 bg-blue-300 rounded-full opacity-50 animate-bounce-slow"></div>
          <div className="absolute -top-10 -right-10 w-20 h-20 bg-blue-300 rounded-full opacity-60 animate-bounce-slow"></div>
        </div>
      </div>
      {widgetVisible && <ExchangeWidget />} 
    </section>
  );
}