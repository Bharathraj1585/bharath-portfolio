import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    title: 'Todo App',
    description:
      'A Todo Application built in Java implementing full CRUD operations. Designed functionalities for task creation, updating, deletion, and task management using OOP concepts.',
    tags: ['Java', 'OOP', 'CRUD', 'GitHub'],
    gradient: 'from-indigo-500 via-purple-500 to-pink-500',
    bgGradient: 'from-indigo-900/20 to-purple-900/20',
    borderColor: 'border-indigo-500/20 hover:border-indigo-500/50',
    glowColor: 'hover:shadow-indigo-500/20',
    icon: '✅',
    features: [
      'CRUD operations (Create, Read, Update, Delete)',
      'OOP concepts & logical problem-solving',
      'Debugging & application structure',
      'Version control with GitHub',
    ],
    github: 'https://github.com/Bharathraj1585',
    demo: '#',
    status: 'Completed',
  },
  {
    title: 'Portfolio Website',
    description:
      'A modern, responsive personal portfolio website built with React and Tailwind CSS featuring glassmorphism design, smooth animations, particle background, and interactive components.',
    tags: ['React', 'Tailwind CSS', 'JavaScript', 'Vite'],
    gradient: 'from-purple-500 via-pink-500 to-rose-500',
    bgGradient: 'from-purple-900/20 to-pink-900/20',
    borderColor: 'border-purple-500/20 hover:border-purple-500/50',
    glowColor: 'hover:shadow-purple-500/20',
    icon: '🌐',
    features: [
      'Glassmorphism dark UI',
      'Animated particle background',
      'Typewriter hero section',
      'Fully mobile responsive',
    ],
    github: 'https://github.com/Bharathraj1585',
    demo: '#',
    status: 'Live',
  },
  {
    title: 'More Coming Soon',
    description:
      'Currently learning Full Stack Development and exploring AI/ML concepts. Exciting new projects are in the pipeline using Java, JavaScript, and modern web technologies.',
    tags: ['Java', 'Full Stack', 'AI/ML', 'Web Dev'],
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    bgGradient: 'from-emerald-900/20 to-teal-900/20',
    borderColor: 'border-emerald-500/20 hover:border-emerald-500/50',
    glowColor: 'hover:shadow-emerald-500/20',
    icon: '🚀',
    features: [
      'Full Stack projects in progress',
      'Exploring AI/ML applications',
      'Software Dev fundamentals',
      'Stay tuned on GitHub',
    ],
    github: 'https://github.com/Bharathraj1585',
    demo: '#',
    status: 'In Progress',
  },
]

const statusColors = {
  Completed: 'bg-green-500/20 text-green-400 border-green-500/30',
  Live: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'In Progress': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
}

export default function Projects() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" className="section-padding relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-indigo-400 font-semibold text-sm tracking-widest uppercase mb-3">What I've Built</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto" />
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            A showcase of projects I've built while learning and growing as a developer
          </p>
        </div>

        {/* Project cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className={`group relative glass rounded-2xl overflow-hidden border ${project.borderColor} hover:shadow-2xl ${project.glowColor} transition-all duration-500 hover:-translate-y-3 flex flex-col ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              {/* Card top gradient banner */}
              <div className={`relative h-40 bg-gradient-to-br ${project.bgGradient} overflow-hidden`}>
                {/* Animated gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                {/* Grid pattern */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />

                {/* Project icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-4xl shadow-2xl group-hover:scale-110 transition-transform duration-500`}>
                    {project.icon}
                  </div>
                </div>

                {/* Status badge */}
                <div className="absolute top-3 right-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${statusColors[project.status]}`}>
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Card content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                {/* Features */}
                <ul className="space-y-1 mb-5">
                  {project.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.gradient} flex-shrink-0`} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 glass rounded-md text-xs font-medium text-gray-400 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg glass border border-white/10 hover:border-gray-500/50 text-gray-400 hover:text-white text-sm font-medium transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                    Code
                  </a>
                  <a
                    href={project.demo}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r ${project.gradient} text-white text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg opacity-90 hover:opacity-100`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className={`text-center mt-12 transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <a
            href="https://github.com/Bharathraj1585"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl glass border border-white/10 hover:border-indigo-500/40 text-white font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/10 group"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            View All Projects on GitHub
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
