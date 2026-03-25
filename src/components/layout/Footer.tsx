import { Github, Linkedin, Mail } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

const LINKS = [
  { id: 'linkedin', href: 'https://www.linkedin.com/in/caleb-ventura', icon: Linkedin },
  { id: 'github',   href: 'https://github.com/calebventura',      icon: Github  },
  { id: 'email',    href: 'mailto:caleb.ventura.v@gmail.com',     icon: Mail    },
] as const

export default function Footer() {
  const year  = new Date().getFullYear()
  const { t } = useLanguage()

  const ariaLabels = {
    linkedin: t.contact.linkedin,
    github:   t.contact.github,
    email:    t.contact.email,
  }

  return (
    <footer className="border-t border-border bg-bg-secondary">
      <div className="max-container px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Identity */}
          <div className="text-center sm:text-left">
            <p className="text-text-primary font-semibold text-sm">Caleb Ventura</p>
            <p className="text-text-secondary text-xs mt-0.5 font-mono">{t.footer.role}</p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            {LINKS.map(({ id, href, icon: Icon }) => (
              <a
                key={id}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                aria-label={ariaLabels[id]}
                className="p-2 text-text-secondary hover:text-accent transition-colors rounded-lg hover:bg-surface"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-text-secondary text-xs font-mono">
            © {year} · {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}
