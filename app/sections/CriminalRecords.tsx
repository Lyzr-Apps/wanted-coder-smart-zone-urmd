'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { FaCheckCircle } from 'react-icons/fa'
import { GiPoliceBadge } from 'react-icons/gi'

const timeline = [
  { period: '2022 - Present', role: 'Senior Frontend Developer', company: 'TechCorp Global', description: 'Leading frontend architecture for enterprise SaaS products. Managing team of 5 developers.' },
  { period: '2020 - 2022', role: 'Frontend Developer', company: 'StartupXYZ', description: 'Built and shipped 3 production applications. Introduced TypeScript and testing practices.' },
  { period: '2018 - 2020', role: 'Junior Developer', company: 'WebAgency Inc', description: 'Developed responsive websites and SPAs for diverse clients across industries.' },
  { period: '2016 - 2018', role: 'Freelance Developer', company: 'Self-Employed', description: 'Built custom websites and web applications for small businesses and startups.' },
]

const certifications = [
  { name: 'AWS Certified Developer', issuer: 'Amazon Web Services', date: '2023', verified: true },
  { name: 'Meta Frontend Professional', issuer: 'Meta (Coursera)', date: '2023', verified: true },
  { name: 'Google UX Design', issuer: 'Google', date: '2022', verified: true },
  { name: 'TypeScript Expert', issuer: 'Microsoft', date: '2022', verified: true },
]

const skillCategories = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Next.js', level: 88 },
      { name: 'CSS / Tailwind', level: 92 },
      { name: 'Vue.js', level: 75 },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Docker', level: 78 },
      { name: 'AWS', level: 72 },
      { name: 'CI/CD', level: 80 },
    ],
  },
  {
    category: 'Design',
    skills: [
      { name: 'Figma', level: 85 },
      { name: 'UI/UX', level: 80 },
    ],
  },
]

export function CriminalRecords() {
  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GiPoliceBadge className="h-6 w-6 text-accent" />
            <h1 className="font-serif text-3xl md:text-4xl tracking-widest text-foreground font-bold">
              CRIMINAL RECORDS
            </h1>
          </div>
          <div className="w-24 h-px bg-accent/40 mx-auto" />
        </div>

        {/* ARREST RECORD (Timeline) */}
        <div className="mb-16">
          <h2 className="font-serif text-xl tracking-widest text-accent font-semibold mb-8 text-center">
            ARREST RECORD
          </h2>
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-border" />

            {timeline.map((entry, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start mb-8 last:mb-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-2 border-card z-10 mt-1.5" />

                {/* Content */}
                <div className={`ml-10 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                  <Card className="bg-card border-border hover:border-accent/30 transition-all duration-300 inline-block w-full">
                    <CardContent className="p-5">
                      <Badge variant="outline" className="border-accent/40 text-accent font-mono text-xs mb-2">
                        {entry.period}
                      </Badge>
                      <h3 className="font-serif text-lg font-semibold text-foreground tracking-wide mt-1">
                        {entry.role}
                      </h3>
                      <p className="font-sans text-sm text-accent/80 mt-0.5">
                        {entry.company}
                      </p>
                      <p className="font-sans text-sm text-muted-foreground leading-relaxed mt-2">
                        {entry.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* KNOWN ALIASES (Certifications) */}
        <div className="mb-16">
          <h2 className="font-serif text-xl tracking-widest text-accent font-semibold mb-8 text-center">
            KNOWN ALIASES
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <Card key={index} className="bg-card border-border hover:border-accent/30 transition-all duration-300">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-serif text-sm font-semibold text-foreground tracking-wide">
                        {cert.name}
                      </h3>
                      <p className="font-sans text-xs text-muted-foreground mt-1">
                        {cert.issuer}
                      </p>
                      <Badge variant="outline" className="border-border text-muted-foreground font-mono text-xs mt-2">
                        {cert.date}
                      </Badge>
                    </div>
                    {cert.verified && (
                      <FaCheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-1" />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* THREAT LEVEL ASSESSMENT (Skill Bars) */}
        <div>
          <h2 className="font-serif text-xl tracking-widest text-accent font-semibold mb-8 text-center">
            THREAT LEVEL ASSESSMENT
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((category) => (
              <Card key={category.category} className="bg-card border-border">
                <CardContent className="p-5">
                  <h3 className="font-serif text-sm tracking-widest text-accent font-semibold mb-4 uppercase">
                    {category.category}
                  </h3>
                  <div className="space-y-4">
                    {Array.isArray(category.skills) && category.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="font-sans text-sm text-foreground/80">
                            {skill.name}
                          </span>
                          <span className="font-mono text-xs text-accent">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress value={skill.level} className="h-2 bg-secondary" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
