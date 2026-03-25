import { Github, Linkedin, Mail } from 'lucide-react'

const LINKS = [
  {
    label: 'LinkedIn',
    href:  'https://linkedin.com/in/calebventura',
    icon:  Linkedin,
  },
  {
    label: 'GitHub',
    href:  'https://github.com/calebventura',
    icon:  Github,
  },
  {
    label: 'Email',
    href:  'mailto:caleb.ventura.v@gmail.com',
    icon:  Mail,
  },
] as const

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-bg-secondary">
      <div className="max-container px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Identity */}
          <div className="text-center sm:text-left">
            <p className="text-text-primary font-semibold text-sm">
              Caleb Ventura
            </p>
            <p className="text-text-secondary text-xs mt-0.5 font-mono">
              Cloud Solutions Architect · Microservices Engineer
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            {LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                aria-label={label}
                className="p-2 text-text-secondary hover:text-accent transition-colors rounded-lg hover:bg-surface"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-text-secondary text-xs font-mono">
            © {year} · Diseñado con criterio de arquitectura
          </p>
        </div>
      </div>
    </footer>
  )
}
