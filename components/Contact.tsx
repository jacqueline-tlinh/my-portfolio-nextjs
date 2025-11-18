'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');
    
    try {
      const response = await fetch('https://formspree.io/f/xgvpakep', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus(''), 3000);
      } else {
        setStatus('Failed to send message. Please try again.');
      }
    } catch (error) {
      setStatus('Error sending message. Please try again.');
    }
  };

  return (
    <section id="contact" className="min-h-screen flex flex-col justify-center bg-gradient-to-b from-purple-300 to-pink-100 py-20 px-4 md:px-10 fade-in scroll-section">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-gray-800">Contact</h2>
        <p className="text-gray-700 mb-10 text-lg">Here&apos;s how you can contact me:</p>
        <div className="bg-white/30 backdrop-blur-xl border border-white/40 shadow-xl rounded-2xl p-6 max-w-lg mx-auto mb-10 space-y-3">
          <p className="text-gray-800 font-semibold">
            📧 Email: <a href="mailto:nktr.linh@gmail.com" className="text-indigo-700 hover:underline">nktr.linh@email.com</a>
          </p>
          <p className="text-gray-800 font-semibold">
            💻 GitHub: <a href="https://github.com/jacqueline-tlinh" className="text-indigo-700 hover:underline">github.com/jacqueline-tlinh</a>
          </p>
        </div>

        <p className="text-gray-700 mb-10 text-lg">Or send me a message here:</p>
        <div className="bg-white/30 backdrop-blur-xl border border-white/40 shadow-xl rounded-2xl p-8 max-w-lg mx-auto space-y-6">
          <div className="text-left">
            <label htmlFor="name" className="block text-gray-800 font-semibold mb-2">Name</label>
            <input 
              type="text" 
              id="name" 
              name="name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Your name" 
              className="w-full p-3 rounded-lg border border-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white/70 text-gray-800" 
              required 
            />
          </div>
          <div className="text-left">
            <label htmlFor="email" className="block text-gray-800 font-semibold mb-2">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="your@email.com" 
              className="w-full p-3 rounded-lg border border-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white/70 text-gray-800" 
              required 
            />
          </div>
          <div className="text-left">
            <label htmlFor="message" className="block text-gray-800 font-semibold mb-2">Message</label>
            <textarea 
              id="message" 
              name="message"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              rows={4}
              placeholder="Write your message..." 
              className="w-full p-3 rounded-lg border border-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white/70 text-gray-800" 
              required
            ></textarea>
          </div>
          <button 
            onClick={handleSubmit}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-xl"
          >
            Send Message
          </button>
          {status && <p className="text-center text-gray-700 font-semibold">{status}</p>}
        </div>
      </div>
    </section>
  );
}