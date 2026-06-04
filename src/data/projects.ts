export type Project = {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  github?: string
  demo?: string
  category: 'web' | 'design' | 'photography' | 'opensource'
  featured: boolean
}

export const PROJECTS: Project[] = [
  {
    id: 'sharon-os',
    title: 'SharonOS Portfolio',
    description: 'A warm desktop OS portfolio built with React and TypeScript. Features draggable windows, a taskbar, and multiple apps.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/sharon/sharon-os',
    demo: 'https://sharon-os.com',
    category: 'web',
    featured: true,
  },
  {
    id: 'design-system',
    title: 'Earth Tones Design System',
    description: 'A comprehensive design system with earth-tone color palette, typography, and component library.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
    technologies: ['Figma', 'Design Tokens', 'CSS'],
    github: 'https://github.com/sharon/earth-design-system',
    demo: 'https://earth-design-system.com',
    category: 'design',
    featured: true,
  },
  {
    id: 'photography-archive',
    title: 'Digital Photography Archive',
    description: 'A searchable archive of personal photography work organized by location and theme.',
    image: 'https://images.unsplash.com/photo-1611532736Jul-9b8e0c1d-4f-4a7a7?w=400&h=300&fit=crop',
    technologies: ['Next.js', 'Prisma', 'AWS S3'],
    demo: 'https://sharon-photos.com',
    category: 'photography',
    featured: true,
  },
  {
    id: 'react-hooks-library',
    title: 'Custom React Hooks Library',
    description: 'A collection of reusable React hooks for common patterns like forms, animations, and data fetching.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
    technologies: ['React', 'TypeScript', 'Jest'],
    github: 'https://github.com/sharon/react-hooks-lib',
    demo: 'https://npm.js.com/react-hooks-lib',
    category: 'opensource',
    featured: false,
  },
  {
    id: 'weather-app',
    title: 'Minimal Weather App',
    description: 'A beautifully designed weather application with real-time forecasts and location-based services.',
    image: 'https://images.unsplash.com/photo-1469022563149-aa64dbd37aae?w=400&h=300&fit=crop',
    technologies: ['React', 'OpenWeather API', 'Tailwind CSS'],
    github: 'https://github.com/sharon/weather-app',
    demo: 'https://sharon-weather.vercel.app',
    category: 'web',
    featured: false,
  },
  {
    id: 'typography-exploration',
    title: 'Typography Exploration',
    description: 'A visual exploration of typeface combinations and their applications in digital design.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
    technologies: ['HTML', 'CSS', 'Typography'],
    demo: 'https://sharon-typography.com',
    category: 'design',
    featured: false,
  },
]
