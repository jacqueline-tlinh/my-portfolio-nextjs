'use client';

import Experience from './Experience';
import Certifications from './Certifications';

export default function About() {
  const skills = [
    {
      title: 'Languages',
      icon: 'https://cdn-icons-png.flaticon.com/512/5968/5968350.png',
      gradient: 'from-blue-400/80 to-indigo-500/80',
      items: ['Python', 'MATLAB']
    },
    {
      title: 'Tools',
      icon: 'https://cdn-icons-png.flaticon.com/512/5969/5969059.png',
      gradient: 'from-indigo-400/80 to-purple-500/80',
      items: ['FastAPI', 'Docker', 'Firebase', 'Google Cloud']
    },
    {
      title: 'Focus Areas',
      icon: 'https://cdn-icons-png.flaticon.com/512/942/942748.png',
      gradient: 'from-violet-400/80 to-purple-500/80',
      items: ['Backend Architecture', 'DSP', 'Geophysics']
    },
    {
      title: 'Soft Skills',
      icon: 'https://cdn-icons-png.flaticon.com/512/1946/1946429.png',
      gradient: 'from-purple-400/80 to-pink-500/80',
      items: ['Collaboration', 'Adaptability', 'Problem-Solving']
    }
  ];

  return (
    <section id="about" className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-blue-200 to-indigo-300 py-24 px-6 scroll-section">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-12 text-center">About Me</h2>
      <div className="max-w-5xl text-center text-gray-700 leading-relaxed mb-20">
        <p className="mb-4 text-justify">
          I&apos;m a <span className="font-semibold text-indigo-700">backend developer</span> and
          <span className="font-semibold text-indigo-700"> student-researcher</span> with a focus on transforming complex ideas into functional systems. 
          On the development side, I work primarily with <span className="font-semibold">Python</span> to design and implement efficient backend architectures. 
          Academically, my research explores the intersection of <span className="font-semibold">geophysics, seismology, and digital signal processing (DSP)</span>,
          using <span className="font-semibold">MATLAB</span> to analyze and interpret seismic data. 
          My work bridges the gap between scientific exploration and computational design, connecting theory with practical applications.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 justify-center items-stretch w-full max-w-7xl px-4">
        {skills.map((skill, index) => (
          <div key={index} className="group relative bg-transparent rounded-2xl overflow-hidden shadow-lg h-72 flex-1">
            <div className="absolute inset-0 bg-white/30 backdrop-blur-sm border border-white/40 flex items-center justify-center transition-all duration-700 group-hover:opacity-0 group-hover:blur-md group-hover:scale-105">
              <h3 className="text-2xl font-semibold text-gray-800">{skill.title}</h3>
            </div>
            <div className={`absolute inset-0 bg-gradient-to-br ${skill.gradient} text-white rounded-2xl p-5 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-start items-center text-left`}>
              <img src={skill.icon} alt={`${skill.title} icon`} className="w-10 h-10 mb-4 opacity-80 mt-2" />
              <ul className="space-y-3 w-full">
                {skill.items.map((item, i) => (
                  <li key={i} className="flex items-center border-b border-white/40 pb-1">
                    <input type="checkbox" checked readOnly className="mr-2 accent-white pointer-events-none" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <Experience />
      <Certifications />
    </section>
  );
}