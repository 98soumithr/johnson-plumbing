'use client'

import { useState, useCallback, useRef } from 'react'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface ChatState {
  messages: Message[]
  isOpen: boolean
  isLoading: boolean
  isStreaming: boolean
  error: string | null
}

const EMERGENCY_KEYWORDS = ['gas leak', 'smell gas', 'explosion', 'burst pipe', 'flooding']

function isEmergency(text: string): boolean {
  const lowerText = text.toLowerCase()
  return EMERGENCY_KEYWORDS.some(keyword => lowerText.includes(keyword))
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isStreaming, setIsStreaming] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)
    setIsStreaming(true)
    setError(null)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: messages.map(m => ({
            role: m.role,
            content: m.content,
          })),
          userMessage: content,
          isEmergency: isEmergency(content),
        }),
      })

      if (!response.ok) throw new Error('Failed to get response')

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No response stream')

      const decoder = new TextDecoder()
      let assistantMessage = ''
      const assistantId = `assistant-${Date.now()}`

      setMessages(prev => [
        ...prev,
        {
          id: assistantId,
          role: 'assistant',
          content: '',
          timestamp: new Date(),
        },
      ])

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        assistantMessage += chunk

        setMessages(prev =>
          prev.map(m =>
            m.id === assistantId
              ? { ...m, content: assistantMessage }
              : m
          )
        )
      }

      scrollToBottom()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      // Fallback response
      const fallbackMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: "Thanks for reaching out! Call us at (941) 879-6430 or fill out our contact form.",
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, fallbackMessage])
    } finally {
      setIsLoading(false)
      setIsStreaming(false)
    }
  }, [messages, scrollToBottom])

  const toggleOpen = useCallback(() => {
    setIsOpen(prev => !prev)
    if (!isOpen) {
      setTimeout(scrollToBottom, 100)
    }
  }, [isOpen, scrollToBottom])

  const clearChat = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return {
    messages,
    isOpen,
    isLoading,
    isStreaming,
    error,
    sendMessage,
    toggleOpen,
    clearChat,
    messagesEndRef,
  }
}
