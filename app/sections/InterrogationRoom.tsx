'use client'

import { useState, useRef, useEffect } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { GiMagnifyingGlass } from 'react-icons/gi'
import { FaUser, FaRobot } from 'react-icons/fa'
import { Loader2 } from 'lucide-react'

const AGENT_ID = '69a3b4217eac7fea2082388d'

interface ChatMessage {
  role: 'user' | 'agent'
  content: string
  confidence?: string
  sources?: string
}

function parseAgentResponse(result: Record<string, unknown>): { response: string; confidence: string; sources_used: string } {
  const fallback = { response: '', confidence: '', sources_used: '' }

  const resultObj = result as { success?: boolean; error?: string; response?: { result?: unknown; message?: string } }

  if (!resultObj?.success) return { ...fallback, response: (resultObj?.error as string) || 'Intel unavailable' }

  let parsed = resultObj?.response?.result
  if (typeof parsed === 'string') {
    try { parsed = JSON.parse(parsed) } catch { return { ...fallback, response: parsed as string } }
  }
  if (parsed && typeof parsed === 'object') {
    const p = parsed as Record<string, string>
    return {
      response: p.response || p.text || p.message || '',
      confidence: p.confidence || '',
      sources_used: p.sources_used || '',
    }
  }
  return { ...fallback, response: resultObj?.response?.message || 'No intel found' }
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-1.5">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### '))
          return <h4 key={i} className="font-semibold text-sm mt-2 mb-1">{line.slice(4)}</h4>
        if (line.startsWith('## '))
          return <h3 key={i} className="font-semibold text-base mt-2 mb-1">{line.slice(3)}</h3>
        if (line.startsWith('# '))
          return <h2 key={i} className="font-bold text-lg mt-3 mb-1">{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* '))
          return <li key={i} className="ml-4 list-disc text-sm">{formatInline(line.slice(2))}</li>
        if (/^\d+\.\s/.test(line))
          return <li key={i} className="ml-4 list-decimal text-sm">{formatInline(line.replace(/^\d+\.\s/, ''))}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm">{formatInline(line)}</p>
      })}
    </div>
  )
}

function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold">{part}</strong> : part
  )
}

export function InterrogationRoom() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'agent',
      content: 'Welcome to the Interrogation Room. I have access to classified files on THE DEBUGGER. What would you like to know about their skills, experience, or projects?',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    const trimmed = input.trim()
    if (!trimmed || loading) return

    const userMsg: ChatMessage = { role: 'user', content: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const result = await callAIAgent(trimmed, AGENT_ID)
      const parsed = parseAgentResponse(result as unknown as Record<string, unknown>)
      const agentMsg: ChatMessage = {
        role: 'agent',
        content: parsed.response,
        confidence: parsed.confidence,
        sources: parsed.sources_used,
      }
      setMessages((prev) => [...prev, agentMsg])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'agent', content: 'Connection to classified database lost. Please try again.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <Card className="bg-card border-border border-2 border-dashed h-full flex flex-col">
      <CardHeader className="pb-3 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3">
          <GiMagnifyingGlass className="h-5 w-5 text-accent" />
          <CardTitle className="font-serif text-lg tracking-widest text-foreground">
            INTERROGATION ROOM
          </CardTitle>
        </div>
        <p className="text-xs text-muted-foreground font-mono mt-1">
          AI-powered intel on THE DEBUGGER
        </p>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0 min-h-0">
        {/* Messages Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[300px] max-h-[420px]">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'agent' && (
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center mt-0.5">
                  <FaRobot className="h-3.5 w-3.5 text-accent" />
                </div>
              )}

              <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-first' : ''}`}>
                <div className={`rounded-lg px-3.5 py-2.5 ${msg.role === 'user' ? 'bg-accent text-accent-foreground' : 'bg-muted text-foreground'}`}>
                  {msg.role === 'agent' ? renderMarkdown(msg.content) : (
                    <p className="text-sm font-sans">{msg.content}</p>
                  )}
                </div>
                {msg.role === 'agent' && (msg.confidence || msg.sources) && (
                  <div className="flex flex-wrap gap-2 mt-1.5 px-1">
                    {msg.confidence && (
                      <Badge variant="outline" className="border-border text-muted-foreground font-mono text-xs py-0">
                        Confidence: {msg.confidence}
                      </Badge>
                    )}
                    {msg.sources && (
                      <Badge variant="outline" className="border-border text-muted-foreground font-mono text-xs py-0">
                        Sources: {msg.sources}
                      </Badge>
                    )}
                  </div>
                )}
              </div>

              {msg.role === 'user' && (
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-secondary flex items-center justify-center mt-0.5">
                  <FaUser className="h-3 w-3 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center">
                <FaRobot className="h-3.5 w-3.5 text-accent" />
              </div>
              <div className="bg-muted rounded-lg px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span className="font-mono text-xs">Searching case files...</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-border flex-shrink-0">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about THE DEBUGGER..."
              disabled={loading}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground font-sans text-sm"
            />
            <Button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-mono text-xs tracking-wide flex-shrink-0"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Submit'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
