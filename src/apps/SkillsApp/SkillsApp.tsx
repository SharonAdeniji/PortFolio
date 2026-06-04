import { motion } from 'framer-motion'

type SkillCategory = {
  label: string
  skills: {
    name: string
    proficiency?: number // 1-3 dots
  }[]
}

const SKILL_GROUPS: SkillCategory[] = [
  {
    label: 'Frontend',
    skills: [
      { name: 'React', proficiency: 3 },
      { name: 'TypeScript', proficiency: 3 },
      { name: 'Tailwind CSS', proficiency: 3 },
      { name: 'Framer Motion', proficiency: 2 },
      { name: 'Vue.js', proficiency: 2 },
      { name: 'HTML/CSS', proficiency: 3 },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js', proficiency: 3 },
      { name: 'Python', proficiency: 2 },
      { name: 'PostgreSQL', proficiency: 2 },
      { name: 'MongoDB', proficiency: 2 },
      { name: 'REST APIs', proficiency: 3 },
      { name: 'GraphQL', proficiency: 2 },
    ],
  },
  {
    label: 'Tools & DevOps',
    skills: [
      { name: 'Git', proficiency: 3 },
      { name: 'Docker', proficiency: 2 },
      { name: 'AWS', proficiency: 2 },
      { name: 'CI/CD', proficiency: 2 },
      { name: 'Vercel', proficiency: 3 },
      { name: 'VS Code', proficiency: 3 },
    ],
  },
  {
    label: 'Design',
    skills: [
      { name: 'Figma', proficiency: 3 },
      { name: 'UI/UX Design', proficiency: 3 },
      { name: 'Typography', proficiency: 2 },
      { name: 'Design Systems', proficiency: 2 },
      { name: 'Prototyping', proficiency: 2 },
      { name: 'Color Theory', proficiency: 2 },
    ],
  },
  {
    label: 'Photography',
    skills: [
      { name: 'Composition', proficiency: 3 },
      { name: 'Lighting', proficiency: 3 },
      { name: 'Post-processing', proficiency: 2 },
      { name: 'Color Grading', proficiency: 2 },
      { name: 'Portrait', proficiency: 2 },
      { name: 'Landscape', proficiency: 3 },
    ],
  },
]

export default function SkillsApp() {
  return (
    <div className="flex flex-col h-full bg-cream overflow-hidden">
      {/* Overview Bar */}
      <motion.div
        className="bg-soil p-8 text-cream shrink-0"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="grid grid-cols-3 gap-8 max-w-4xl">
          {/* Developer Stats */}
          <div className="flex flex-col items-center text-center">
            <p className="font-display text-5xl font-bold text-clay mb-1">12</p>
            <p className="font-mono text-xs text-stone uppercase tracking-widest">Technologies</p>
          </div>

          {/* Designer Stats */}
          <div className="flex flex-col items-center text-center">
            <p className="font-display text-5xl font-bold text-clay mb-1">5+</p>
            <p className="font-mono text-xs text-stone uppercase tracking-widest">Design Tools</p>
          </div>

          {/* Human Stats */}
          <div className="flex flex-col items-center text-center">
            <p className="font-display text-5xl font-bold text-clay mb-1">∞</p>
            <p className="font-mono text-xs text-stone uppercase tracking-widest">Growth Mindset</p>
          </div>
        </div>
      </motion.div>

      {/* Skill Groups */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl space-y-8">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            >
              {/* Group Header */}
              <h3 className="font-mono text-xs text-stone uppercase tracking-widest pb-3 mb-4 border-b border-bark border-opacity-30">
                {group.label}
              </h3>

              {/* Skills Grid */}
              <div className="flex flex-wrap gap-4 items-center">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-2">
                    {/* Fixed Element: Only the pill itself scales on hover */}
                    <motion.div 
                      className="px-4 py-2 bg-sand text-soil rounded-full font-mono text-sm font-medium cursor-pointer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      {skill.name}
                    </motion.div>

                    {/* Proficiency Dots (Kept outside the scale animation to prevent distortion) */}
                    {skill.proficiency && (
                      <div className="flex gap-1 shrink-0">
                        {[1, 2, 3].map((dot) => (
                          <div
                            key={dot}
                            className={`w-1.5 h-1.5 rounded-full ${
                              dot <= skill.proficiency! ? 'bg-clay' : 'bg-stone bg-opacity-20'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* System Uptime */}
        <motion.div
          className="mt-12 pt-8 border-t border-stone border-opacity-20 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="font-mono text-xs text-stone">Developer since: 2021 — Uptime: 4 years, 0 crashes</p>
        </motion.div>
      </div>
    </div>
  )
}