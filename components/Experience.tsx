'use client';

import Image from 'next/image';

export default function Experience() {
  const experiences = [
    {
      title: 'NASA Space Apps Challenge 2024',
      role: 'Participant · Oct 2024',
      image: '/nasa2024.jpg',
      color: 'bg-blue-400',
      imagePosition: 'right' as const
    },
    {
      title: 'Conference on Earth Sciences and Sustainable Development (CESD 2024)',
      role: 'Presenter & Volunteer · Nov 2024',
      image: '/cesd2024.jpg',
      color: 'bg-indigo-400',
      imagePosition: 'left' as const
    },
    {
      title: 'NASA Space Apps Challenge 2025',
      role: 'Participant · Oct 2025',
      image: '/nasa2025.jpg',
      color: 'bg-purple-500',
      imagePosition: 'right' as const
    },
    {
      title: 'TMA SDC',
      role: 'Intern · Aug – Nov 2025',
      image: '/tma.jpg',
      color: 'bg-purple-600',
      imagePosition: 'left' as const
    }
  ];

  return (
    <section id="experience" className="py-16 px-6 scroll-section bg-transparent w-full">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Experience</h2>
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-[3px] border-gray-400/60"></div>
          <div className="space-y-24">
            {experiences.map((exp, index) => (
              <div key={index} className="relative flex flex-col md:flex-row items-center md:justify-between">
                {exp.imagePosition === 'right' ? (
                  <>
                    <div className="md:w-5/12 mt-6 md:mt-0 text-left md:text-right order-2 md:order-1">
                      <h3 className="text-2xl font-semibold text-gray-700">{exp.title}</h3>
                      <p className="text-gray-500 italic">{exp.role}</p>
                    </div>
                    <div className={`absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full ${exp.color}`}></div>
                    <div className="md:w-5/12 flex justify-center md:justify-start order-1 md:order-2">
                      <Image 
                        src={exp.image} 
                        alt={exp.title} 
                        width={256}
                        height={256}
                        className="w-64 h-auto rounded-lg shadow-lg border border-white/40 object-contain backdrop-blur-md bg-white/10 transition-transform duration-300 hover:scale-105" 
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="md:w-5/12 flex justify-center md:justify-end">
                      <Image 
                        src={exp.image} 
                        alt={exp.title} 
                        width={256}
                        height={256}
                        className="w-64 h-auto rounded-lg shadow-lg border border-white/40 object-contain backdrop-blur-md bg-white/10 transition-transform duration-300 hover:scale-105" 
                      />
                    </div>
                    <div className={`absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full ${exp.color}`}></div>
                    <div className="md:w-5/12 mt-6 md:mt-0 text-left md:text-left">
                      <h3 className="text-2xl font-semibold text-gray-700">{exp.title}</h3>
                      <p className="text-gray-500 italic">{exp.role}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}