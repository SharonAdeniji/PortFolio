import { useState } from 'react'
import { motion } from 'framer-motion'

type Section = 'bio' | 'story' | 'values' | 'funfacts'

const PAPER_TEXTURE = `data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' fill='%23F5EFE6' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E`

export default function AboutApp() {
  const [activeSection, setActiveSection] = useState<Section>('bio')

  const NAV_ITEMS: { id: Section; label: string }[] = [
    { id: 'bio', label: 'Bio' },
    { id: 'story', label: 'Story' },
    { id: 'values', label: 'Values' },
    { id: 'funfacts', label: 'Fun Facts' },
  ]

  return (
    <div className="flex h-full bg-cream">
      {/* Sidebar */}
      <div className="w-60 bg-parchment border-r border-stone border-opacity-20 p-6 flex flex-col overflow-y-auto">
        {/* Profile Section */}
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-32 h-32 rounded-full bg-stone bg-opacity-10 border-4 border-bark flex items-center justify-center mb-4"
          >
            <span className="text-stone text-sm font-mono">Photo</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-soil text-center mb-1">Sharon</h2>
          <p className="font-mono text-xs text-stone text-center">Creative Developer & Photographer</p>
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full text-left px-4 py-2.5 font-mono text-sm transition-all border-l-2 ${
                activeSection === item.id
                  ? 'bg-cream text-soil border-clay'
                  : 'text-stone border-transparent hover:text-soil'
              }`}
              whileHover={{ x: 4 }}
              whileTap={{ x: 2 }}
            >
              {item.label}
            </motion.button>
          ))}
        </nav>
      </div>

      {/* Content Pane */}
      <motion.div
        className="flex-1 overflow-y-auto"
        style={{
          backgroundColor: '#F5EFE6',
          backgroundImage: `url("${PAPER_TEXTURE}")`,
          backgroundSize: '100px 100px',
        }}
      >
        <div className="px-12 py-8 max-w-2xl font-body text-soil text-base leading-relaxed">
          {activeSection === 'bio' && <BioSection />}
          {activeSection === 'story' && <StorySection />}
          {activeSection === 'values' && <ValuesSection />}
          {activeSection === 'funfacts' && <FunFactsSection />}
        </div>
      </motion.div>
    </div>
  )
}

function BioSection() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold text-clay mb-6">About Me</h1>

      <p>
        Hi, I'm Sharon—a creative developer and photographer passionate about building beautiful digital experiences.
        I believe that great design is invisible, seamlessly blending aesthetics with function to create moments of
        genuine delight.
      </p>

      <p>
        With a background in both design and development, I approach problems holistically. Whether I'm crafting React
        components, composing photographs, or architecting user experiences, I'm always thinking about the human on the
        other side of the screen. Every pixel, every interaction, every frame should tell a story.
      </p>

      <p>
        When I'm not coding or behind the camera, you'll find me exploring new places, reading design theory, or
        tinkering with side projects. This portfolio—designed as a warm desktop OS—is a reflection of my design
        philosophy: thoughtful, human-centered, and just a little bit nostalgic.
      </p>
    </div>
  )
}

function StorySection() {
  const milestones = [
    { year: '2015', description: 'Started learning web development through online courses and self-directed projects.' },
    { year: '2017', description: 'Completed my first freelance web design project. Fell in love with React shortly after.' },
    { year: '2019', description: 'Transitioned to full-time web development. Picked up photography as a creative outlet.' },
    { year: '2021', description: 'Launched personal photography brand and began exhibition work.' },
    { year: '2023', description: 'Started exploring the intersection of design systems and creative coding.' },
    { year: '2025', description: 'Building thoughtful digital experiences and continuing to grow.' },
  ]

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold text-clay mb-8">My Journey</h1>

      {milestones.map((milestone, idx) => (
        <div key={idx} className="flex gap-4 pb-4 border-b border-stone border-opacity-20 last:border-0">
          <span className="font-mono font-bold text-clay min-w-fit">{milestone.year}</span>
          <p className="text-stone">{milestone.description}</p>
        </div>
      ))}
    </div>
  )
}

function ValuesSection() {
  const values = [
    {
      title: 'Intentionality',
      description:
        'Every design decision should have purpose. I believe in creating interfaces that are predictable, learnable, and delightful.',
    },
    {
      title: 'Accessibility',
      description:
        'Technology should be for everyone. I prioritize inclusive design practices to ensure my work is usable and enjoyable for all.',
    },
    {
      title: 'Craftsmanship',
      description:
        "Quality matters. Whether it's clean code or pixel-perfect design, I care deeply about the details and the people who use what I create.",
    },
    {
      title: 'Growth',
      description:
        'The best developers never stop learning. I embrace challenges as opportunities to expand my skills and perspective.',
    },
  ]

  return (
    <div className="space-y-8">
      <h1 className="font-display text-3xl font-bold text-clay mb-8">My Values</h1>

      {values.map((value, idx) => (
        <div key={idx}>
          <h2 className="font-display text-xl font-bold text-soil mb-2">{value.title}</h2>
          <p className="text-stone leading-relaxed">{value.description}</p>
        </div>
      ))}
    </div>
  )
}

function FunFactsSection() {
  const facts = [
    "I always have a camera with me, even on days I don't plan to take photos.",
    'My favorite programming language is the one that best solves the problem at hand.',
    'I can recite the entire Playfair Display specimen sheet from memory (just kidding, but I do love that typeface).',
    'I have a strong preference for terminal interfaces and once tried to redesign my entire OS as one.',
    'I maintain a journal where I sketch UI ideas and write terrible poetry in equal measure.',
    'My ideal vacation involves visiting museums, bookstores, and undiscovered cafés.',
    'I believe that bugs are just features waiting to be discovered in a different way.',
    'I once spent an entire weekend perfecting the hover animation on a single button.',
  ]

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold text-clay mb-8">Fun Facts</h1>

      <ol className="space-y-3 list-decimal list-inside">
        {facts.map((fact, idx) => (
          <li key={idx} className="text-stone leading-relaxed">
            <span className="text-soil">{fact}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
