import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: '3+', label: 'Years Learning' },
  { value: '5+', label: 'Projects Built' },
  { value: '6+', label: 'Technologies' },
  { value: '100%', label: 'Dedication' },
]

export default function About() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="section-padding relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-indigo-400 font-semibold text-sm tracking-widest uppercase mb-3">Get To Know Me</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Avatar & Stats */}
          <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            {/* Avatar */}
            <div className="relative mx-auto w-64 h-64 sm:w-80 sm:h-80 mb-10">
              {/* Rotating border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-spin-slow p-0.5">
                <div className="w-full h-full rounded-full bg-gray-950" />
              </div>
              {/* Avatar content */}
              <div className="absolute inset-2 rounded-full bg-gradient-to-br from-indigo-900/50 to-purple-900/50 glass flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <div className="text-8xl font-black gradient-text-animated">RB</div>
                  <div className="text-gray-400 text-sm font-medium mt-1">Raju Bharath</div>
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-2 -right-2 glass px-3 py-1.5 rounded-full text-xs font-semibold text-indigo-300 border border-indigo-500/30 animate-float">
                BTech Student
              </div>
              <div className="absolute -bottom-2 -left-2 glass px-3 py-1.5 rounded-full text-xs font-semibold text-purple-300 border border-purple-500/30 animate-float" style={{ animationDelay: '3s' }}>
                Developer
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="glass rounded-xl p-4 text-center border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Text content */}
          <div className={`transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              Passionate Developer &{' '}
              <span className="gradient-text">Lifelong Learner</span>
            </h3>

            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I'm <span className="text-white font-semibold">Raju Bharath</span>, a BTech Computer Science Engineering
                student at <span className="text-indigo-400 font-medium">Parul University, Vadodara</span> with a deep passion
                for software development and technology.
              </p>
              <p>
                I'm motivated by strong problem-solving and analytical skills, passionate about Java programming,
                web technologies, and building scalable applications using modern development practices.
              </p>
              <p>
                A quick learner who enjoys working collaboratively in team environments and contributing to
                real-world software projects. Currently exploring Full Stack Development and AI/ML concepts.
              </p>
            </div>

            {/* Info cards */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                { icon: '🎓', label: 'Education', value: 'BTech CSE — Parul University' },
                { icon: '📍', label: 'Location', value: 'Vadodara, Gujarat, India' },
                { icon: '💼', label: 'Status', value: 'Open to Opportunities' },
                { icon: '🌐', label: 'Languages', value: 'English, Tamil, Telugu, Hindi' },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-3 glass rounded-xl p-4 border border-white/5 hover:border-indigo-500/20 transition-all duration-300">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide">{item.label}</div>
                    <div className="text-white text-sm font-medium mt-0.5">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 shadow-lg hover:shadow-indigo-500/30"
              >
                Let's Connect
              </button>
              <button
                onClick={() => document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 rounded-xl glass border border-white/10 hover:border-indigo-500/40 text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                View Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
