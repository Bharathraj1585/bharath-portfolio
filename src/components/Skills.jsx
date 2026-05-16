import { useEffect, useRef, useState } from 'react'

const skillCategories = [
  {
    title: 'Languages',
    icon: '💻',
    color: 'from-indigo-500 to-blue-500',
    borderColor: 'border-indigo-500/30',
    glowColor: 'hover:shadow-indigo-500/20',
    skills: [
      { name: 'Java', level: 80, icon: '☕' },
      { name: 'JavaScript', level: 70, icon: '⚡' },
      { name: 'SQL', level: 72, icon: '🗄️' },
      { name: 'HTML5', level: 88, icon: '🏗️' },
    ],
  },
  {
    title: 'Web & Frontend',
    icon: '🌐',
    color: 'from-purple-500 to-pink-500',
    borderColor: 'border-purple-500/30',
    glowColor: 'hover:shadow-purple-500/20',
    skills: [
      { name: 'CSS3', level: 82, icon: '🎨' },
      { name: 'Frontend Dev', level: 75, icon: '🖥️' },
      { name: 'React', level: 65, icon: '⚛️' },
      { name: 'Tailwind CSS', level: 70, icon: '💨' },
    ],
  },
  {
    title: 'Tools & Concepts',
    icon: '🛠️',
    color: 'from-emerald-500 to-teal-500',
    borderColor: 'border-emerald-500/30',
    glowColor: 'hover:shadow-emerald-500/20',
    skills: [
      { name: 'Git & GitHub', level: 75, icon: '🔧' },
      { name: 'DSA (Learning)', level: 55, icon: '📊' },
      { name: 'OOP Concepts', level: 78, icon: '🧩' },
      { name: 'Problem Solving', level: 80, icon: '🧠' },
    ],
  },
]

function SkillBar({ name, level, icon, color, animate }) {
  return (
    <div className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{icon}</span>
          <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{name}</span>
        </div>
        <span className="text-xs font-semibold text-gray-500 group-hover:text-indigo-400 transition-colors">{level}%</span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: animate ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          setTimeout(() => setAnimate(true), 300)
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="section-padding relative z-10" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-indigo-600/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-72 h-72 bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-indigo-400 font-semibold text-sm tracking-widest uppercase mb-3">What I Know</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto" />
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            A collection of technologies and tools I've been working with
          </p>
        </div>

        {/* Skill cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((category, catIdx) => (
            <div
              key={category.title}
              className={`glass rounded-2xl p-6 border ${category.borderColor} hover:shadow-xl ${category.glowColor} transition-all duration-500 hover:-translate-y-2 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${catIdx * 150}ms` }}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-lg shadow-lg`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{category.title}</h3>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                {category.skills.map(skill => (
                  <SkillBar
                    key={skill.name}
                    {...skill}
                    color={category.color}
                    animate={animate}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech badges */}
        <div className={`mt-12 text-center transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-gray-500 text-sm mb-6 uppercase tracking-widest">Also familiar with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Full Stack Dev', 'AI/ML (Learning)', 'OOP', 'REST APIs', 'MySQL', 'Responsive Design', 'Algorithms', 'GitHub Workflows'].map(tech => (
              <span
                key={tech}
                className="px-4 py-2 glass rounded-full text-sm text-gray-400 border border-white/5 hover:border-indigo-500/30 hover:text-indigo-300 transition-all duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
