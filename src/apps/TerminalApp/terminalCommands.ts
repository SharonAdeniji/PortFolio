import { ReactNode } from 'react'

export type TerminalOutput = {
  type: 'input' | 'output' | 'error'
  text: string | ReactNode
}

export const COMMANDS = {
  help: 'Show all available commands',
  about: 'Learn about Sharon',
  projects: 'View project list',
  skills: 'View skills and proficiencies',
  contact: 'Get contact information',
  clear: 'Clear terminal history',
  whoami: 'Display current user',
  date: 'Show current date and time',
  echo: 'Echo text back to terminal',
  ls: 'List files in current directory',
  cat: 'Display file contents',
  open: 'Open an app window',
  weather: 'Display fake weather',
  admin: 'Access admin panel (requires password)',
  coffee: '☕ Brew some coffee',
}

export function executeCommand(
  command: string,
  args: string[],
  openWindow?: (appId: string, title: string) => void,
  showAdminPrompt?: () => void
): TerminalOutput[] {
  const output: TerminalOutput[] = []
  const cmd = command.toLowerCase()

  switch (cmd) {
    case 'help':
      output.push({
        type: 'output',
        text: Object.entries(COMMANDS)
          .map(([name, desc]) => `${name} - ${desc}`)
          .join('\n'),
      })
      break

    case 'about':
      output.push({
        type: 'output',
        text: `Hi, I'm Sharon—a creative developer and photographer. I build beautiful digital experiences
with React, TypeScript, and modern web technologies. When I'm not coding, I'm exploring
new places through my camera lens. Driven by intentionality, accessibility, and craftsmanship.`,
      })
      break

    case 'projects':
      output.push({
        type: 'output',
        text:
          '1. SharonOS Portfolio - React, TypeScript, Tailwind, Framer Motion\n' +
          '2. Photography Archive - Next.js, Prisma, AWS S3\n' +
          '3. React Hooks Library - React, TypeScript, Jest\n' +
          '4. Design System - Figma, Design Tokens, CSS\n' +
          '5. Weather App - React, OpenWeather API, Tailwind',
      })
      break

    case 'skills':
      output.push({
        type: 'output',
        text:
          'Frontend: React, TypeScript, Tailwind CSS, Framer Motion\n' +
          'Backend: Node.js, Python, PostgreSQL, GraphQL\n' +
          'Tools: Git, Docker, AWS, Figma, VS Code\n' +
          'Design: UI/UX, Typography, Design Systems\n' +
          'Photography: Composition, Lighting, Post-processing',
      })
      break

    case 'contact':
      output.push({
        type: 'output',
        text:
          'Email: sharon@example.com\n' +
          'GitHub: github.com/sharon\n' +
          'LinkedIn: linkedin.com/in/sharon\n' +
          'Instagram: @sharon.photos',
      })
      break

    case 'clear':
      return [{ type: 'output', text: 'CLEAR' }]

    case 'whoami':
      output.push({
        type: 'output',
        text: 'sharon\n✨ The one writing this very terminal',
      })
      break

    case 'date':
      output.push({
        type: 'output',
        text: new Date().toString(),
      })
      break

    case 'echo':
      output.push({
        type: 'output',
        text: args.join(' '),
      })
      break

    case 'ls':
      output.push({
        type: 'output',
        text: 'about.txt     projects/     skills.txt     contact.txt     resume.pdf',
      })
      break

    case 'cat':
      if (args[0] === 'about.txt') {
        return executeCommand('about', [], openWindow, showAdminPrompt)
      }
      output.push({
        type: 'error',
        text: `cat: ${args[0] || 'file'}: No such file or directory`,
      })
      break

    case 'open':
      if (args[0] && openWindow) {
        const appMap: Record<string, string> = {
          about: 'about',
          projects: 'projects',
          skills: 'skills',
          contact: 'contact',
          terminal: 'terminal',
        }
        const appId = appMap[args[0].toLowerCase()]
        if (appId) {
          openWindow(appId, args[0].charAt(0).toUpperCase() + args[0].slice(1))
          output.push({
            type: 'output',
            text: `Opening ${args[0]}...`,
          })
        } else {
          output.push({
            type: 'error',
            text: `Cannot open '${args[0]}': app not found`,
          })
        }
      } else {
        output.push({
          type: 'error',
          text: 'open: missing app name',
        })
      }
      break

    case 'weather':
      output.push({
        type: 'output',
        text: 'Lagos, Nigeria\n🌞 Sunny, 32°C\nPerfect day to code',
      })
      break

    case 'admin':
      if (showAdminPrompt) {
        showAdminPrompt()
        output.push({
          type: 'output',
          text: 'Attempting to access admin panel...',
        })
      } else {
        output.push({
          type: 'error',
          text: 'Admin panel not available',
        })
      }
      break

    case 'coffee':
      output.push({
        type: 'error',
        text: 'Error: Coffee dependency not found.',
      })
      output.push({
        type: 'output',
        text: 'Attempting install... ☕',
      })
      output.push({
        type: 'output',
        text: '✓ Done. Coffee module loaded.',
      })
      break

    default:
      output.push({
        type: 'error',
        text: `command not found: ${command}. Type 'help' for available commands.`,
      })
  }

  return output
}
