"use client"

import { useState, useCallback } from "react"
import { Header } from "@/components/header"
import { Translator } from "@/components/translator"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"
import { SampleTexts } from "@/components/sample-texts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { History, Clock } from "lucide-react"

interface TranslationHistory {
  id: string
  original: string
  translated: string
  timestamp: Date
}

export default function Home() {
  const [history, setHistory] = useState<TranslationHistory[]>([])
  const [inputText, setInputText] = useState("")

  const handleTranslationComplete = useCallback((original: string, translated: string) => {
    const newEntry: TranslationHistory = {
      id: Date.now().toString(),
      original,
      translated,
      timestamp: new Date(),
    }
    setHistory((prev) => [newEntry, ...prev].slice(0, 5))
  }, [])

  const handleSelectSample = useCallback((text: string) => {
    setInputText(text)
    // Trigger input change in translator
    const event = new CustomEvent("sample-selected", { detail: text })
    window.dispatchEvent(event)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-8 lg:py-12 bg-primary/5 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-3 text-balance">
            English to Hindi Translation Service
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            Accurate, context-aware, and standardized translations for government organizations
          </p>
          <p className="text-sm text-muted-foreground mt-2 max-w-xl mx-auto">
            Designed to improve accessibility and communication with Hindi-speaking citizens
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 py-8 lg:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Translator Section */}
            <div className="xl:col-span-3">
              <TranslatorWithSample
                onTranslationComplete={handleTranslationComplete}
                sampleText={inputText}
              />
            </div>

            {/* Sidebar */}
            <div className="xl:col-span-1 space-y-6">
              {/* Sample Texts */}
              <SampleTexts onSelectSample={handleSelectSample} />

              {/* Translation History */}
              {history.length > 0 && (
                <Card className="border-border">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold flex items-center gap-2">
                      <History className="h-4 w-4 text-primary" />
                      <span>Recent History</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      {history.map((item) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-lg bg-muted/50 border border-border/50"
                        >
                          <p className="text-xs text-muted-foreground line-clamp-2 mb-1">
                            {item.original}
                          </p>
                          <p className="text-sm text-foreground line-clamp-2 font-medium">
                            {item.translated}
                          </p>
                          <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {item.timestamp.toLocaleTimeString("hi-IN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <Features />
      <Footer />
    </div>
  )
}

// Wrapper component to handle sample text selection
function TranslatorWithSample({
  onTranslationComplete,
  sampleText,
}: {
  onTranslationComplete: (original: string, translated: string) => void
  sampleText: string
}) {
  const [key, setKey] = useState(0)
  const [currentInput, setCurrentInput] = useState("")

  // Update input when sample text changes
  if (sampleText && sampleText !== currentInput) {
    setCurrentInput(sampleText)
    setKey((prev) => prev + 1)
  }

  return (
    <TranslatorWithInput
      key={key}
      initialText={currentInput}
      onTranslationComplete={onTranslationComplete}
    />
  )
}

// Extended translator with initial text support
function TranslatorWithInput({
  initialText,
  onTranslationComplete,
}: {
  initialText: string
  onTranslationComplete: (original: string, translated: string) => void
}) {
  return (
    <TranslatorExtended
      initialText={initialText}
      onTranslationComplete={onTranslationComplete}
    />
  )
}

// Client component that wraps Translator with initial text
function TranslatorExtended({
  initialText,
  onTranslationComplete,
}: {
  initialText: string
  onTranslationComplete: (original: string, translated: string) => void
}) {
  const [inputText, setInputText] = useState(initialText)
  const [outputText, setOutputText] = useState("")
  const [context, setContext] = useState("general")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleTranslate = useCallback(async () => {
    if (!inputText.trim()) {
      setError("Please enter text to translate")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: inputText,
          context: context !== "general" ? context : undefined,
        }),
      })

      if (!response.ok) {
        throw new Error("Translation failed")
      }

      const data = await response.json()
      setOutputText(data.translation)
      onTranslationComplete(inputText, data.translation)
    } catch {
      setError("Translation error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }, [inputText, context, onTranslationComplete])

  const handleCopy = useCallback(async () => {
    if (!outputText) return
    try {
      await navigator.clipboard.writeText(outputText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      console.error("Failed to copy")
    }
  }, [outputText])

  const handleClear = () => {
    setInputText("")
    setOutputText("")
    setError(null)
  }

  const handleSpeak = useCallback(() => {
    if (!outputText || typeof window === "undefined") return
    const utterance = new SpeechSynthesisUtterance(outputText)
    utterance.lang = "hi-IN"
    speechSynthesis.speak(utterance)
  }, [outputText])

  const DOCUMENT_CONTEXTS = [
    { value: "general", label: "General" },
    { value: "legal", label: "Legal" },
    { value: "administrative", label: "Administrative" },
    { value: "financial", label: "Financial" },
    { value: "technical", label: "Technical" },
    { value: "educational", label: "Educational" },
    { value: "health", label: "Health" },
    { value: "agriculture", label: "Agriculture" },
  ]

  return (
    <div className="w-full space-y-6">
      {/* Context Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span className="text-sm font-medium text-foreground">Document Type:</span>
        </div>
        <select
          value={context}
          onChange={(e) => setContext(e.target.value)}
          className="w-full sm:w-[280px] h-10 px-3 rounded-md border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {DOCUMENT_CONTEXTS.map((ctx) => (
            <option key={ctx.value} value={ctx.value}>
              {ctx.label}
            </option>
          ))}
        </select>
      </div>

      {/* Translation Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Input Card */}
        <div className="border border-border rounded-lg shadow-sm bg-card">
          <div className="p-4 lg:p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary px-2 py-1 bg-primary/10 rounded">
                  English
                </span>
                <span className="text-xs text-muted-foreground">Source</span>
              </div>
              <span className="text-xs text-muted-foreground">{inputText.length} / 5000</span>
            </div>
            <textarea
              placeholder="Enter English text here for translation..."
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value)
                setError(null)
              }}
              maxLength={5000}
              className="w-full min-h-[200px] lg:min-h-[280px] resize-none border-0 bg-transparent p-0 focus:outline-none text-base leading-relaxed placeholder:text-muted-foreground/60"
              aria-label="English text input"
            />
          </div>
        </div>

        {/* Output Card */}
        <div className="border border-border rounded-lg shadow-sm bg-card">
          <div className="p-4 lg:p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent bg-accent/10 px-2 py-1 rounded">
                  हिन्दी
                </span>
                <span className="text-xs text-muted-foreground">Hindi</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleSpeak}
                  disabled={!outputText}
                  className="h-8 w-8 rounded-md flex items-center justify-center hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Listen to translation"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                </button>
                <button
                  onClick={handleCopy}
                  disabled={!outputText}
                  className="h-8 w-8 rounded-md flex items-center justify-center hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Copy translation"
                >
                  {copied ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            <div
              className="min-h-[200px] lg:min-h-[280px] text-base leading-relaxed whitespace-pre-wrap"
              aria-live="polite"
              aria-label="Hindi translation output"
            >
              {isLoading ? (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Translating...</span>
                </div>
              ) : outputText ? (
                <p className="font-sans">{outputText}</p>
              ) : (
                <p className="text-muted-foreground/60">
                  Translation will appear here...
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm" role="alert">
          {error}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={handleTranslate}
          disabled={isLoading || !inputText.trim()}
          className="w-full sm:w-auto min-w-[200px] h-11 px-6 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Translating...
            </>
          ) : (
            <>
              Translate
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </>
          )}
        </button>
        <button
          onClick={handleClear}
          disabled={!inputText && !outputText}
          className="w-full sm:w-auto h-11 px-6 rounded-md border border-border bg-transparent text-foreground font-medium hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Clear
        </button>
      </div>
    </div>
  )
}
