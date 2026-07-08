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
          <div className="w-40 h-48 rounded-3xl overflow-hidden border-4 border-bark/80 bg-stone bg-opacity-10 mb-4 shadow-lg shadow-bark/25 ring-2 ring-cream/40">
            <img
              src="/images/s.jpg"
              alt="Sharon portrait"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <h2 className="font-display text-2xl font-bold text-soil text-center mb-1">Sharon</h2>
          <p className="font-mono text-xs text-stone text-center">Creative Developer</p>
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
        Hello, and welcome to my workspace. I'm Sharon Adeniji, a Computer Science student who enjoys building
        software that's both functional and enjoyable to use. My journey into tech has been driven by curiosity and a
        desire to understand how great digital products are made. Along the way, I've worked with technologies like
        React, Next.js, TypeScript, Tailwind CSS, GraphQL, Node.js, and MongoDB to create projects that strengthen both
        my technical skills and problem-solving ability. Outside of development, photography gives me a creative outlet
        and has shaped my appreciation for detail, composition, and user experience. Whether I'm designing an interface
        or developing an API, I aim to create work that is thoughtful, reliable, and always leaves room for learning.
      </p>
    </div>
  )
}

function StorySection() {
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold text-clay mb-8">My Journey</h1>

      <div className="space-y-4 text-stone">
        <p>
          My journey into technology began in <strong>2022</strong>, shortly after completing secondary school. I
          was immediately drawn to web development because it combined creativity with problem-solving in a way that
          felt exciting and meaningful. What started as a curiosity quickly became a passion, and I committed myself to
          learning and building consistently.
        </p>

        <p>
          Along the way, I was admitted to study <strong>Computer Science</strong> at university, where I expanded my
          knowledge through courses in Python, C++, and C#. Outside the classroom, I continued exploring modern web
          technologies, progressing from HTML and CSS to JavaScript, React, TypeScript, GraphQL, Tailwind CSS, Next.js,
          Node.js, MongoDB, and Cloudinary. Each new technology has strengthened my understanding of how to build
          applications that are both functional and enjoyable to use.
        </p>

        <p>
          In <strong>2023</strong>, I also discovered photography. What began as another creative interest has had a
          lasting impact on how I approach software development. Photography taught me to pay attention to composition,
          balance, storytelling, and the small details that shape a user's experience. Those lessons continue to
          influence the way I design interfaces and build digital products.
        </p>

        <p>
          Today, I'm still learning, experimenting, and challenging myself with every project I build. I believe that
          great software comes from combining technical knowledge with creativity, and I'm excited to keep growing as
          both a developer and a creative.
        </p>
      </div>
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
    '✓ Started coding before university',
    '✓ Can spend hours learning something new when curious',
    '✓ Photographer by passion, developer by obsession',
    '✓ Always collecting new skills',
    '✓ Enjoys a good challenge',
    '✓ Believes every project has a story behind it',
    '✓ Likes turning random ideas into experiments',
    '✓ Probably has too many things she wants to learn at once 😄',
  ]

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold text-clay mb-8">Fun Facts.exe</h1>

      <ul className="space-y-3 list-inside">
        {facts.map((fact, idx) => (
          <li key={idx} className="text-stone leading-relaxed">
            <span className="text-soil">{fact}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}