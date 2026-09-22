import { navLinks } from '../constants/navLinks'
import { socials } from '../constants/socials'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
        <div className="text-center md:text-left">
          <a href="#home" className="font-display font-bold text-xl">
            Abdul<span className="text-gradient">.dev</span>
          </a>
          <p className="text-sm text-ink-400 mt-3 max-w-xs">
            AI Developer & Machine Learning Engineer building thoughtful, fast, accessible
            products.
          </p>
          <div className="flex justify-center md:justify-start gap-3 mt-5">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="w-9 h-9 rounded-full glass flex items-center justify-center hover:text-neon-blue transition-colors"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-center md:text-left">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-400 hover:text-neon-blue transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-ink-400 mt-10 font-mono">
        © {new Date().getFullYear()} Abdul Rehman. All rights reserved.
      </p>
    </footer>
  )
}
