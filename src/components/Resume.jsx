import { useEffect, useRef, useState } from 'react'

const education = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science Engineering (CSE)',
    institution: 'Parul University, Vadodara, Gujarat',
    period: '2023 – 2027',
    status: 'Pursuing',
    description: 'Studying core CS concepts including Data Structures & Algorithms, Java, DBMS, Operating Systems, Web Technologies, and Software Engineering.',
    icon: '🎓',
  },
  {
    degree: 'Secondary Education (10th & 12th)',
    field: 'Science & Mathematics',
    institution: 'Naagarjuna High School',
    period: 'Completed',
    status: 'Completed',
    description: 'Completed schooling with a strong foundation in Mathematics and Sciences.',
    icon: '📚',
  },
]

const experience = [
  {
    role: 'Java Developer (Self-Taught)',
    company: 'Personal Projects',
    period: '2023 – Present',
    description: 'Built Java applications including a Todo App implementing CRUD operations, OOP concepts, and logical problem-solving techniques.',
    icon: '☕',
    tags: ['Java', 'OOP', 'CRUD', 'Problem Solving'],
  },
  {
    role: 'Frontend Developer (Learning)',
    company: 'Personal Projects',
    period: '2024 – Present',
    description: 'Building responsive web interfaces using HTML, CSS, JavaScript, and React. Exploring modern frontend frameworks and development workflows.',
    icon: '🌐',
    tags: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
]

const certifications = [
  { name: 'Java Programming Fundamentals', issuer: 'Online Platform', icon: '☕', color: 'text-orange-400' },
  { name: 'Full Stack Development', issuer: 'Learning', icon: '🌐', color: 'text-blue-400' },
  { name: 'AI/ML Concepts', issuer: 'Exploring', icon: '🤖', color: 'text-purple-400' },
  { name: 'Software Dev Fundamentals', issuer: 'Online Platform', icon: '💻', color: 'text-green-400' },
]

export default function Resume() {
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
    <section id="resume" className="section-padding relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-indigo-400 font-semibold text-sm tracking-widest uppercase mb-3">My Journey</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            <span className="gradient-text">Resume</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Education */}
          <div className={`transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-lg">
                🎓
              </div>
              <h3 className="text-xl font-bold text-white">Education</h3>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 to-transparent" />

              <div className="space-y-6">
                {education.map((item, i) => (
                  <div key={i} className="relative pl-14">
                    {/* Timeline dot */}
                    <div className="absolute left-3 top-4 w-4 h-4 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 border-2 border-gray-950 shadow-lg shadow-indigo-500/30" />

                    <div className="glass rounded-xl p-5 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h4 className="font-bold text-white text-sm">{item.degree}</h4>
                          <p className="text-indigo-400 text-xs font-medium">{item.field}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0 ${
                          item.status === 'Pursuing'
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                            : 'bg-green-500/20 text-green-400 border border-green-500/30'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-gray-500 text-xs mb-2">{item.institution}</p>
                      <p className="text-gray-400 text-xs leading-relaxed">{item.description}</p>
                      <div className="flex items-center gap-1.5 mt-3">
                        <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-gray-500 text-xs">{item.period}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg">
                💼
              </div>
              <h3 className="text-xl font-bold text-white">Experience</h3>
            </div>

            <div className="relative">
              <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 to-transparent" />

              <div className="space-y-6">
                {experience.map((item, i) => (
                  <div key={i} className="relative pl-14">
                    <div className="absolute left-3 top-4 w-4 h-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border-2 border-gray-950 shadow-lg shadow-purple-500/30" />

                    <div className="glass rounded-xl p-5 border border-white/5 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h4 className="font-bold text-white text-sm">{item.role}</h4>
                          <p className="text-purple-400 text-xs font-medium">{item.company}</p>
                        </div>
                        <span className="text-xs text-gray-500 flex-shrink-0">{item.period}</span>
                      </div>
                      <p className="text-gray-400 text-xs leading-relaxed mb-3">{item.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map(tag => (
                          <span key={tag} className="px-2 py-0.5 glass rounded text-xs text-gray-400 border border-white/5">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-lg">
                  🏆
                </div>
                <h3 className="text-xl font-bold text-white">Certifications</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {certifications.map(cert => (
                  <div key={cert.name} className="glass rounded-xl p-4 border border-white/5 hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-0.5">
                    <div className={`text-2xl mb-2 ${cert.color}`}>{cert.icon}</div>
                    <div className="text-white text-xs font-semibold">{cert.name}</div>
                    <div className="text-gray-500 text-xs mt-0.5">{cert.issuer}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Download Resume CTA */}
        <div className={`text-center mt-12 transition-all duration-700 delay-400 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="glass rounded-2xl p-8 border border-white/5 max-w-lg mx-auto">
            <div className="text-4xl mb-4">📄</div>
            <h3 className="text-xl font-bold text-white mb-2">Want the full picture?</h3>
            <p className="text-gray-400 text-sm mb-6">Download my resume for a complete overview of my skills, education, and projects.</p>
            <a
              href="/resume.pdf"
              download="Raju_Bharath_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold transition-all duration-300 hover:-translate-y-0.5 shadow-lg hover:shadow-indigo-500/30"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
