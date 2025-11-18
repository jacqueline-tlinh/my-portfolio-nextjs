'use client';

export default function Certifications() {
  const certs = [
    { title: 'IELTS Certificate', desc: '8.0 Overall' },
    { title: 'Galactic Problems Solver', desc: 'NASA Space Apps Challenge 2024 & 2025' },
    { title: 'Best Poster Award', desc: 'Conference on Earth Sciences and Sustainable Development 2024 (CESD 2024)' },
    { title: 'Certificate of Merit – Scientific Research', desc: 'Awarded by University of Science, VNU-HCM' }
  ];

  return (
    <section id="certifications" className="relative py-16 px-6 scroll-section overflow-hidden w-full">
      <div className="relative max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Certifications & Achievements</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {certs.map((cert, index) => (
            <div key={index} className="bg-white/25 backdrop-blur-xl border border-white/40 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
              <h3 className="text-xl font-semibold text-gray-800">{cert.title}</h3>
              <p className="text-gray-600">{cert.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}