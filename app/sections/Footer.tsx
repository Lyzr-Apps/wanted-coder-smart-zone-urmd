import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

const socialLinks = [
  { icon: FaGithub, href: '#', label: 'GitHub' },
  { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
  { icon: FaEnvelope, href: '#', label: 'Email' },
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Reward Banner */}
        <div className="text-center mb-6">
          <p className="font-serif text-xl tracking-widest text-accent font-semibold">
            REWARD OFFERED
          </p>
          <div className="w-24 h-px bg-accent/40 mx-auto mt-2" />
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-6">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-border text-muted-foreground hover:text-accent hover:border-accent/50 transition-all duration-300"
            >
              <social.icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        {/* Notice */}
        <p className="text-center text-xs text-muted-foreground font-sans leading-relaxed max-w-lg mx-auto">
          All rights reserved. Any information leading to the capture of THE DEBUGGER will be rewarded.
          This wanted poster is maintained by the Bureau of Frontend Investigations.
        </p>

        <div className="mt-4 text-center">
          <p className="text-xs text-muted-foreground/50 font-mono">
            2024 Bureau of Frontend Investigations
          </p>
        </div>
      </div>
    </footer>
  )
}
