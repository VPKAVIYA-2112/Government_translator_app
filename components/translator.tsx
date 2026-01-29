"use client"

import React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, Copy, Check, Loader2, FileText, RotateCcw, Volume2 } from "lucide-react"

const DOCUMENT_CONTEXTS = [
  { value: "general", label: "सामान्य / General" },
  { value: "legal", label: "विधिक / Legal" },
  { value: "administrative", label: "प्रशासनिक / Administrative" },
  { value: "financial", label: "वित्तीय / Financial" },
  { value: "technical", label: "तकनीकी / Technical" },
  { value: "educational", label: "शैक्षिक / Educational" },
  { value: "health", label: "स्वास्थ्य / Health" },
  { value: "agriculture", label: "कृषि / Agriculture" },
]

interface TranslatorProps {
  onTranslationComplete?: (original: string, translated: string) => void
}

export function Translator({ onTranslationComplete }: TranslatorProps) {
  const [inputText, setInputText] = useState("")
  const [outputText, setOutputText] = useState("")
  const [context, setContext] = useState("general")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [charCount, setCharCount] = useState(0)

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    setInputText(value)
    setCharCount(value.length)
    setError(null)
  }

  const handleTranslate = useCallback(async () => {
    if (!inputText.trim()) {
      setError("कृपया अनुवाद के लिए टेक्स्ट दर्ज करें / Please enter text to translate")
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
      onTranslationComplete?.(inputText, data.translation)
    } catch {
      setError("अनुवाद में त्रुटि हुई। कृपया पुनः प्रयास करें। / Translation error. Please try again.")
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
    setCharCount(0)
    setError(null)
  }

  const handleSpeak = useCallback(() => {
    if (!outputText || typeof window === "undefined") return
    const utterance = new SpeechSynthesisUtterance(outputText)
    utterance.lang = "hi-IN"
    speechSynthesis.speak(utterance)
  }, [outputText])

  return (
    <div className="w-full space-y-6">
      {/* Context Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">दस्तावेज़ प्रकार / Document Type:</span>
        </div>
        <Select value={context} onValueChange={setContext}>
          <SelectTrigger className="w-full sm:w-[280px] bg-card border-border">
            <SelectValue placeholder="Select context" />
          </SelectTrigger>
          <SelectContent>
            {DOCUMENT_CONTEXTS.map((ctx) => (
              <SelectItem key={ctx.value} value={ctx.value}>
                {ctx.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Translation Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Input Card */}
        <Card className="border-border shadow-sm">
          <CardContent className="p-4 lg:p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary px-2 py-1 bg-primary/10 rounded">
                  English
                </span>
                <span className="text-xs text-muted-foreground">अंग्रेज़ी</span>
              </div>
              <span className="text-xs text-muted-foreground">{charCount} / 5000</span>
            </div>
            <Textarea
              placeholder="Enter English text here for translation...&#10;&#10;अनुवाद के लिए यहाँ अंग्रेज़ी टेक्स्ट दर्ज करें..."
              value={inputText}
              onChange={handleInputChange}
              maxLength={5000}
              className="min-h-[200px] lg:min-h-[280px] resize-none border-0 bg-transparent p-0 focus-visible:ring-0 text-base leading-relaxed placeholder:text-muted-foreground/60"
              aria-label="English text input"
            />
          </CardContent>
        </Card>

        {/* Output Card */}
        <Card className="border-border shadow-sm bg-card">
          <CardContent className="p-4 lg:p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent bg-accent/10 px-2 py-1 rounded">
                  हिन्दी
                </span>
                <span className="text-xs text-muted-foreground">Hindi</span>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleSpeak}
                  disabled={!outputText}
                  aria-label="Listen to translation"
                >
                  <Volume2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleCopy}
                  disabled={!outputText}
                  aria-label="Copy translation"
                >
                  {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            <div
              className="min-h-[200px] lg:min-h-[280px] text-base leading-relaxed whitespace-pre-wrap"
              aria-live="polite"
              aria-label="Hindi translation output"
            >
              {isLoading ? (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>अनुवाद हो रहा है... / Translating...</span>
                </div>
              ) : outputText ? (
                <p className="font-sans">{outputText}</p>
              ) : (
                <p className="text-muted-foreground/60">
                  अनुवाद यहाँ दिखाई देगा...
                  <br />
                  <span className="text-sm">Translation will appear here...</span>
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm" role="alert">
          {error}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Button
          onClick={handleTranslate}
          disabled={isLoading || !inputText.trim()}
          className="w-full sm:w-auto min-w-[200px] bg-primary hover:bg-primary/90 text-primary-foreground"
          size="lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              अनुवाद हो रहा है...
            </>
          ) : (
            <>
              अनुवाद करें / Translate
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
        <Button
          onClick={handleClear}
          variant="outline"
          className="w-full sm:w-auto bg-transparent"
          size="lg"
          disabled={!inputText && !outputText}
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          साफ़ करें / Clear
        </Button>
      </div>
    </div>
  )
}
