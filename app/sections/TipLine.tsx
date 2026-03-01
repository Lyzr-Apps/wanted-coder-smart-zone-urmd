'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { FaEnvelope, FaGithub, FaLinkedin, FaPaperPlane, FaCheckCircle } from 'react-icons/fa'
import { GiRotaryPhone } from 'react-icons/gi'
import { Loader2 } from 'lucide-react'
import { InterrogationRoom } from './InterrogationRoom'

const contactChannels = [
  { icon: FaEnvelope, label: 'Email', value: 'debugger@portfolio.dev', href: 'mailto:debugger@portfolio.dev' },
  { icon: FaGithub, label: 'GitHub', value: 'github.com/thedebugger', href: '#' },
  { icon: FaLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/thedebugger', href: '#' },
]

export function TipLine() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return
    setSending(true)
    // Simulate send
    await new Promise((r) => setTimeout(r, 1200))
    setSending(false)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GiRotaryPhone className="h-6 w-6 text-accent" />
            <h1 className="font-serif text-3xl md:text-4xl tracking-widest text-foreground font-bold">
              TIP LINE
            </h1>
          </div>
          <p className="text-sm text-muted-foreground font-sans max-w-md mx-auto">
            Have information about THE DEBUGGER? Submit an anonymous tip or use the Interrogation Room to access classified intel.
          </p>
          <div className="w-24 h-px bg-accent/40 mx-auto mt-4" />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Contact Info + Form */}
          <div className="space-y-6">
            {/* Contact Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {contactChannels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Card className="bg-card border-border hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 group">
                    <CardContent className="p-4 text-center">
                      <channel.icon className="h-6 w-6 text-accent mx-auto mb-2 group-hover:scale-110 transition-transform duration-200" />
                      <p className="font-serif text-sm font-semibold text-foreground tracking-wide">
                        {channel.label}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground mt-1 truncate">
                        {channel.value}
                      </p>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>

            {/* Contact Form */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="font-serif text-lg tracking-widest text-foreground">
                  SUBMIT ANONYMOUS TIP
                </CardTitle>
              </CardHeader>
              <CardContent>
                {submitted && (
                  <div className="mb-4 p-3 bg-green-900/20 border border-green-700/30 rounded-md flex items-center gap-2">
                    <FaCheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <p className="text-sm text-green-400 font-sans">
                      Tip submitted successfully. Our agents will review your intel.
                    </p>
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="font-sans text-sm text-muted-foreground">Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Your alias"
                      className="bg-input border-border text-foreground placeholder:text-muted-foreground mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="font-sans text-sm text-muted-foreground">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="your@email.com"
                      className="bg-input border-border text-foreground placeholder:text-muted-foreground mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="subject" className="font-sans text-sm text-muted-foreground">Subject</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                      placeholder="Re: Case #2024-FE-001"
                      className="bg-input border-border text-foreground placeholder:text-muted-foreground mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message" className="font-sans text-sm text-muted-foreground">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="Provide your tip here..."
                      rows={5}
                      className="bg-input border-border text-foreground placeholder:text-muted-foreground mt-1 resize-none"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={sending || !formData.name || !formData.email || !formData.message}
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-mono tracking-wide text-sm"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Transmitting...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane className="mr-2 h-3 w-3" />
                        Send Anonymous Tip
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Interrogation Room */}
          <div>
            <InterrogationRoom />
          </div>
        </div>

        {/* Agent Status */}
        <div className="mt-12">
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="font-mono text-xs text-muted-foreground">
                    Portfolio Intel Agent - Online
                  </span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  Powered by knowledge base analysis
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
