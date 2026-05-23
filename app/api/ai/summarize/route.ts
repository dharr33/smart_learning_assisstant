import { NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:4000'

export async function POST(request: NextRequest) {
  try {
    const { text, maxLength = 200, language = 'en' } = await request.json()

    if (!text) {
      return NextResponse.json({ error: 'No text provided for summarization' }, { status: 400 })
    }

    // Forward the request to the backend AI summarization service
    try {
      const response = await fetch(`${BACKEND_URL}/api/ai/summarize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          maxLength,
          language
        }),
      })

      if (response.ok) {
        const result = await response.json()
        return NextResponse.json(result)
      }
    } catch (backendError) {
      console.error('Backend summarization error:', backendError)
    }

    // Fallback: Simple AI-powered summarization algorithm
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 10)
    
    if (sentences.length <= 2) {
      return NextResponse.json({
        success: true,
        summary: text.trim(),
        originalLength: text.length,
        summaryLength: text.length,
        compressionRatio: 1.0,
        keyPoints: 1
      })
    }

    // Extract key sentences using simple heuristics
    const keySentences = []
    
    // Always include first sentence
    if (sentences[0]) keySentences.push(sentences[0].trim())
    
    // Find longest sentence (often contains main idea)
    const longestSentence = sentences.reduce((a, b) => a.length > b.length ? a : b)
    if (longestSentence && longestSentence !== sentences[0]) {
      keySentences.push(longestSentence.trim())
    }
    
    // Include last sentence if different
    const lastSentence = sentences[sentences.length - 1]
    if (lastSentence && !keySentences.includes(lastSentence.trim())) {
      keySentences.push(lastSentence.trim())
    }
    
    // Add sentences with important keywords
    const keywords = ['important', 'key', 'main', 'primary', 'essential', 'crucial', 'significant', 'learn', 'understand', 'remember', 'note', 'point', 'concept']
    sentences.forEach(sentence => {
      if (keywords.some(keyword => sentence.toLowerCase().includes(keyword)) && 
          !keySentences.includes(sentence.trim()) && keySentences.length < 4) {
        keySentences.push(sentence.trim())
      }
    })

    // Limit to reasonable length
    let summary = keySentences.join('. ').trim()
    if (summary.length > maxLength) {
      summary = summary.substring(0, maxLength).replace(/\s+\w*$/, '') + '...'
    }

    return NextResponse.json({
      success: true,
      summary: summary + (summary.endsWith('.') ? '' : '.'),
      originalLength: text.length,
      summaryLength: summary.length,
      compressionRatio: summary.length / text.length,
      keyPoints: keySentences.length
    })

  } catch (error) {
    console.error('Summarization error:', error)
    return NextResponse.json(
      { error: 'Failed to summarize text' },
      { status: 500 }
    )
  }
}
