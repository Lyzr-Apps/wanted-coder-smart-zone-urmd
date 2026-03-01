'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FaExternalLinkAlt } from 'react-icons/fa'
import { GiFiles } from 'react-icons/gi'

const projects = [
  { id: 1, caseNo: 'CASE #2024-001', name: 'FinTrack Pro', description: 'A comprehensive financial dashboard with real-time market data visualization, portfolio tracking, and automated reporting.', type: 'Fintech', tech: ['React', 'TypeScript', 'D3.js', 'Node.js'], status: 'SOLVED' },
  { id: 2, caseNo: 'CASE #2024-002', name: 'ShopSphere', description: 'Full-stack e-commerce platform with AI-powered recommendations, payment processing, and inventory management.', type: 'E-commerce', tech: ['Next.js', 'Tailwind', 'Prisma', 'Stripe'], status: 'SOLVED' },
  { id: 3, caseNo: 'CASE #2024-003', name: 'MediConnect', description: 'Mobile-first healthcare app connecting patients with providers, featuring appointment scheduling and telemedicine.', type: 'Mobile', tech: ['React Native', 'TypeScript', 'GraphQL', 'AWS'], status: 'ONGOING' },
  { id: 4, caseNo: 'CASE #2023-004', name: 'Project Phantom', description: 'Enterprise-grade SaaS platform under NDA. Involved complex data pipelines and real-time collaboration features.', type: 'Confidential', tech: ['Vue.js', 'Python', 'Docker', 'K8s'], status: 'SOLVED' },
  { id: 5, caseNo: 'CASE #2023-005', name: 'TradeWise', description: 'Algorithmic trading interface with candlestick charts, order management, and risk analysis tools.', type: 'Fintech', tech: ['React', 'Redux', 'WebSocket', 'PostgreSQL'], status: 'SOLVED' },
  { id: 6, caseNo: 'CASE #2024-006', name: 'CloudCart Mobile', description: 'Cross-platform mobile shopping app with offline-first architecture and push notifications.', type: 'Mobile', tech: ['Flutter', 'Dart', 'Firebase', 'REST'], status: 'ONGOING' },
]

const filterOptions = ['All', 'Fintech', 'E-commerce', 'Mobile', 'Confidential']

export function CaseFiles() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.type === activeFilter)

  const solvedCount = projects.filter((p) => p.status === 'SOLVED').length
  const solveRate = Math.round((solvedCount / projects.length) * 100)

  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GiFiles className="h-6 w-6 text-accent" />
            <h1 className="font-serif text-3xl md:text-4xl tracking-widest text-foreground font-bold">
              CLASSIFIED CASE FILES
            </h1>
          </div>
          <div className="w-24 h-px bg-accent/40 mx-auto" />
        </div>

        {/* Stats Strip */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm text-muted-foreground">Total Cases:</span>
            <span className="font-mono text-sm font-bold text-accent">{projects.length}</span>
          </div>
          <div className="w-px h-5 bg-border" />
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm text-muted-foreground">Solve Rate:</span>
            <span className="font-mono text-sm font-bold text-accent">{solveRate}%</span>
          </div>
          <div className="w-px h-5 bg-border" />
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm text-muted-foreground">Technologies:</span>
            <span className="font-mono text-sm font-bold text-accent">15+</span>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filterOptions.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter(filter)}
              className={activeFilter === filter ? 'bg-accent text-accent-foreground hover:bg-accent/90 font-mono text-xs tracking-wide' : 'border-border text-muted-foreground hover:text-foreground hover:border-accent/50 font-mono text-xs tracking-wide'}
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="bg-card border-border hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 group">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-accent tracking-wide">
                    {project.caseNo}
                  </span>
                  <Badge
                    variant="outline"
                    className={project.status === 'SOLVED' ? 'border-green-700/50 text-green-500 font-mono text-xs' : 'border-yellow-700/50 text-yellow-500 font-mono text-xs'}
                  >
                    {project.status === 'ONGOING' && (
                      <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-1.5 animate-pulse inline-block" />
                    )}
                    {project.status}
                  </Badge>
                </div>
                <CardTitle className="font-serif text-xl tracking-wide text-foreground group-hover:text-accent transition-colors duration-200">
                  {project.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-sans text-muted-foreground leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {Array.isArray(project.tech) && project.tech.map((t) => (
                    <Badge key={t} variant="secondary" className="bg-secondary text-secondary-foreground font-mono text-xs">
                      {t}
                    </Badge>
                  ))}
                </div>
                <Badge variant="outline" className="text-muted-foreground border-border font-mono text-xs">
                  {project.type}
                </Badge>
                <div className="mt-4 pt-3 border-t border-dashed border-border">
                  <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80 hover:bg-accent/10 font-mono text-xs tracking-wide p-0 h-auto">
                    Open Case File
                    <FaExternalLinkAlt className="ml-2 h-2.5 w-2.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
