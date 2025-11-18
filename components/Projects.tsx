'use client';

export default function Projects() {
  const projects = [
    {
      title: 'Noise Detection and Filters System using MATLAB',
      date: '05/2025 - 06/2025',
      tasks: [
        'Designed and implemented digital filters for detecting and reducing noise in signals.',
        'Developed a GUI to enhance usability and visualize results.',
        'Processed and analyzed signals; assessed filter effectiveness through visual and quantitative metrics (SNR).'
      ]
    },
    {
      title: 'Research on optimal measurement arrays for electrical resistivity imaging data to detect resistivity anomaly',
      date: '12/2024 - 12/2025',
      tasks: [
        'Simulated hypothetical models of geological structures.',
        'Assessed accuracy of each electrical array configuration using forward and inverse modelling.',
        'Optimized configurations to enhance anomaly detection and improve survey quality.'
      ]
    },
    {
      title: 'BloomCast: An Earth Observation Application for Global Flowering Phenology',
      date: '9/2025 - 10/2025',
      tasks: [
        'Transformed open Earth observation data into clear, accessible insights on global flowering phenology.',
        'Created a user-friendly interface with an interactive map of bloom intensity, dynamic dashboards, and time-series visualizations.',
        'Utilized and combined datasets from Sentinel-2, MODIS, and CHIRPS to interpret and reveal the patterns/relationship between environmental factors.'
      ]
    }
  ];

  return (
    <section id="projects" className="min-h-screen flex flex-col justify-center bg-gradient-to-b from-indigo-300 to-purple-300 py-20 px-4 md:px-10 fade-in scroll-section">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-gray-800">Projects</h2>
        <p className="text-gray-700 mb-6 text-lg">Below are some of the projects that I have participated in:</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="bg-white/40 backdrop-blur-lg rounded-xl shadow-md p-6 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-indigo-800 mb-1">{project.title}</h3>
              <h4 className="text-xl italic text-indigo-900 mb-4">{project.date}</h4>
              <div className="h-px bg-indigo-800/40 mb-5"></div>
              <ul className="space-y-3">
                {project.tasks.map((task, i) => (
                  <li key={i} className="flex text-left items-start border-b border-white/40 pb-3">
                    <input type="checkbox" checked readOnly className="pointer-events-none mt-1 mr-3 accent-indigo-700" />
                    <span className="text-gray-800 leading-relaxed ml-2">{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}