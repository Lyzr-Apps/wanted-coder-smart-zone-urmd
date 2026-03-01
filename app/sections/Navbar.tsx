'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { GiHandcuffs } from 'react-icons/gi'
import { HiMenu } from 'react-icons/hi'

const navLinks = [
  { href: '/', label: 'Wanted Poster' },
  { href: '/projects', label: 'Case Files' },
  { href: '/records', label: 'Criminal Records' },
  { href: '/contact', label: 'Tip Line' },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Case Number */}
          <div className="flex items-center gap-3">
            <GiHandcuffs className="h-5 w-5 text-accent" />
            <Badge variant="outline" className="border-accent/50 text-accent font-mono text-xs tracking-wide">
              CASE NO. 2024-FE-001
            </Badge>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-sans tracking-wide transition-all duration-200 rounded-md ${isActive ? 'bg-accent text-accent-foreground font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'}`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <HiMenu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-card border-border w-72">
                <SheetHeader>
                  <SheetTitle className="text-foreground font-serif tracking-widest text-left">
                    NAVIGATION
                  </SheetTitle>
                  <SheetDescription className="text-muted-foreground text-left text-xs">
                    Select a case file section
                  </SheetDescription>
                </SheetHeader>
                <nav className="flex flex-col gap-2 mt-6">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`px-4 py-3 text-sm font-sans tracking-wide rounded-md transition-all duration-200 ${isActive ? 'bg-accent text-accent-foreground font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'}`}
                      >
                        {link.label}
                      </Link>
                    )
                  })}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
