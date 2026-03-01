'use client'

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { GiSpyglass } from 'react-icons/gi'
import { FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa'

const skills = [
  'React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'GraphQL',
  'Redux', 'Jest', 'Figma', 'Git', 'AWS', 'Docker',
  'PostgreSQL', 'MongoDB', 'REST APIs', 'CI/CD',
]

const stats = [
  { label: 'Years Active', value: '8+' },
  { label: 'Projects Solved', value: '50+' },
  { label: 'Technologies', value: '20+' },
  { label: 'Certifications', value: '12+' },
]

export function WantedPoster() {
  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Main Wanted Poster Card */}
        <Card className="bg-card border-2 border-accent/30 shadow-2xl shadow-accent/5 overflow-hidden">
          <CardContent className="p-0">
            {/* Top decorative strip */}
            <div className="bg-accent/10 border-b border-accent/20 px-6 py-3 flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground tracking-wide">
                BUREAU OF FRONTEND INVESTIGATIONS
              </span>
              <span className="font-mono text-xs text-muted-foreground tracking-wide">
                CLASSIFIED
              </span>
            </div>

            {/* WANTED Header */}
            <div className="text-center pt-8 pb-4 px-6">
              <div className="w-full border-b-2 border-t-2 border-accent/40 py-4 border-dashed">
                <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-widest text-foreground font-bold">
                  WANTED
                </h1>
                <p className="font-serif text-lg md:text-xl tracking-widest text-accent mt-2 font-medium">
                  DEAD OR ALIVE
                </p>
              </div>
            </div>

            {/* Profile Section */}
            <div className="px-6 md:px-12 pb-8">
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                {/* Mugshot */}
                <div className="flex-shrink-0">
                  <div className="w-48 h-56 md:w-56 md:h-64 border-2 border-accent/30 bg-secondary/50 rounded-sm flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
                    <div className="text-center z-10">
                      <GiSpyglass className="w-16 h-16 text-accent/60 mx-auto mb-3" />
                      <span className="font-serif text-3xl font-bold text-foreground/80">DB</span>
                    </div>
                    {/* Measurement lines */}
                    <div className="absolute bottom-0 left-0 right-0 h-8 border-t border-accent/20 flex items-center justify-center">
                      <span className="text-xs font-mono text-muted-foreground">MUGSHOT</span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground tracking-wide">
                    John Doe
                  </h2>
                  <Badge className="mt-2 bg-accent text-accent-foreground font-mono text-sm tracking-widest px-4 py-1">
                    THE DEBUGGER
                  </Badge>
                  <p className="mt-3 text-sm font-sans text-muted-foreground leading-relaxed">
                    Senior Frontend Developer
                  </p>
                  <div className="flex items-center gap-2 mt-2 justify-center md:justify-start">
                    <FaMapMarkerAlt className="h-3 w-3 text-accent/70" />
                    <span className="text-sm font-sans text-muted-foreground">
                      Remote / Worldwide
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-sans text-foreground/80 leading-relaxed max-w-lg">
                    Notorious for crafting pixel-perfect user interfaces and dismantling the most
                    complex bugs known to the development world. Last seen deploying production-grade
                    applications at alarming speed. Approach with a challenging project.
                  </p>
                </div>
              </div>
            </div>

            {/* Charges (Skills) */}
            <div className="px-6 md:px-12 pb-8">
              <div className="border-t border-dashed border-accent/20 pt-6">
                <h3 className="font-serif text-lg tracking-widest text-accent font-semibold mb-4 text-center md:text-left">
                  CHARGES
                </h3>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="border-accent/40 text-foreground/80 font-mono text-xs tracking-wide hover:bg-accent/10 hover:border-accent/60 transition-all duration-200"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Bounty (Stats) */}
            <div className="px-6 md:px-12 pb-8">
              <div className="border-t border-dashed border-accent/20 pt-6">
                <h3 className="font-serif text-lg tracking-widest text-accent font-semibold mb-4 text-center md:text-left">
                  BOUNTY
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {stats.map((stat) => (
                    <Card key={stat.label} className="bg-secondary/50 border-border">
                      <CardContent className="p-4 text-center">
                        <p className="font-mono text-3xl font-bold text-accent">
                          {stat.value}
                        </p>
                        <p className="font-sans text-xs text-muted-foreground mt-1 tracking-wide">
                          {stat.label}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="px-6 md:px-12 pb-10 text-center">
              <Link href="/projects">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 font-sans tracking-wide px-8 py-3 text-sm transition-all duration-300 hover:shadow-lg hover:shadow-accent/20">
                  View Case Files
                  <FaArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </Link>
            </div>

            {/* Bottom decorative strip */}
            <div className="bg-accent/10 border-t border-accent/20 px-6 py-2 text-center">
              <span className="font-mono text-xs text-muted-foreground tracking-widest">
                IF SEEN, DO NOT ATTEMPT TO DEBUG ALONE
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
