"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Upload, 
  FileText, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  RotateCcw,
  Download,
  BookOpen,
  Clock,
  Sparkles,
  Search,
  Eye,
  FileSearch,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
  CheckCircle,
  Info
} from "lucide-react"
import { useTTS } from "@/hooks/use-tts"
import { usePDFStorage } from "@/hooks/use-pdf-storage"
import { api, APIError } from "@/lib/api"

interface PDFReaderProps {
  onTextExtracted?: (text: string) => void
  onError?: (error: string) => void
}

export function PDFReader({ onTextExtracted, onError }: PDFReaderProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [extractedText, setExtractedText] = useState("")
  const [textSummary, setTextSummary] = useState("")
  const [isSummarizing, setIsSummarizing] = useState(false)
  const [pdfInfo, setPdfInfo] = useState<{ pages: number; title?: string } | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playbackProgress, setPlaybackProgress] = useState(0)
  const [processingProgress, setProcessingProgress] = useState(0)
  
  // New state for enhanced functionality
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<{ page: number; text: string; index: number }[]>([])
  const [currentSearchIndex, setCurrentSearchIndex] = useState(0)
  const [isSearching, setIsSearching] = useState(false)
  const [pageTexts, setPageTexts] = useState<string[]>([])
  const [selectedPageText, setSelectedPageText] = useState("")
  const [showPageViewer, setShowPageViewer] = useState(false)
  const [searchHighlighted, setSearchHighlighted] = useState(false)
  const [pageSummary, setPageSummary] = useState("")
  const [isGeneratingPageSummary, setIsGeneratingPageSummary] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const { speak, stop: stopSpeaking, isSpeaking } = useTTS()
  
  // PDF storage hook
  const { 
    storedPDFs, 
    currentPDF, 
    savePDF, 
    loadPDF, 
    deletePDF, 
    updatePDF, 
    clearAllPDFs, 
    setCurrentPDF 
  } = usePDFStorage()

  // Load current PDF data when component mounts or currentPDF changes
  useEffect(() => {
    if (currentPDF) {
      setExtractedText(currentPDF.extractedText)
      setPdfInfo({
        pages: currentPDF.pages,
        title: currentPDF.title
      })
      setPageTexts(currentPDF.pageTexts)
      setSelectedPageText(currentPDF.pageTexts[0] || currentPDF.extractedText)
      setTextSummary(currentPDF.summary || "")
      setCurrentPage(1)
      setShowPageViewer(true) // Show page viewer by default
      onTextExtracted?.(currentPDF.extractedText)
    }
  }, [currentPDF, onTextExtracted])

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (file.type !== 'application/pdf') {
      onError?.('Please select a PDF file')
      return
    }

    setIsProcessing(true)
    setProcessingProgress(0)

    try {
      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setProcessingProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return prev
          }
          return prev + 10
        })
      }, 200)

      const result = await api.extractPDFText(file)
      
      clearInterval(progressInterval)
      setProcessingProgress(100)

      // Split text into pages for better navigation
      const pages = result.text.split('\n\n').filter(page => page.trim())
      
      // If no pages found, split by double newlines or create single page
      const finalPages = pages.length > 0 ? pages : [result.text]
      
      // Save PDF to storage
      const pdfId = savePDF({
        name: result.info?.Title || file.name,
        originalName: file.name,
        extractedText: result.text,
        pages: result.pages,
        title: result.info?.Title,
        fileSize: file.size,
        pageTexts: finalPages,
        summary: ""
      })

      setExtractedText(result.text)
      setPdfInfo({
        pages: result.pages,
        title: result.info?.Title || file.name
      })
      setPageTexts(finalPages)
      setSelectedPageText(finalPages[0] || result.text)
      setShowPageViewer(true) // Show page viewer by default
      
      onTextExtracted?.(result.text)
      
      // Auto-read the first paragraph
      const firstParagraph = result.text.split('\n\n')[0]
      if (firstParagraph.trim()) {
        speak(`PDF loaded and saved. ${firstParagraph.substring(0, 200)}...`)
      }
    } catch (error) {
      console.error('PDF processing error:', error)
      const errorMessage = error instanceof APIError 
        ? error.message 
        : 'Failed to process PDF. Please try again.'
      onError?.(errorMessage)
    } finally {
      setIsProcessing(false)
      setProcessingProgress(0)
    }
  }

  const handlePlayPause = () => {
    if (isSpeaking) {
      stopSpeaking()
      setIsPlaying(false)
    } else {
      speak(extractedText)
      setIsPlaying(true)
    }
  }

  const handleStop = () => {
    stopSpeaking()
    setIsPlaying(false)
    setPlaybackProgress(0)
  }

  const handleReadPage = (pageNumber: number) => {
    if (!pageTexts.length) {
      console.log('No page texts available')
      return
    }

    const pageText = pageTexts[pageNumber - 1] || pageTexts[0]
    console.log(`Loading page ${pageNumber}:`, pageText.substring(0, 100) + '...')
    
    setSelectedPageText(pageText)
    setCurrentPage(pageNumber)
    setPageSummary("") // Clear page summary when changing pages
    setShowPageViewer(true) // Automatically show page viewer when navigating
    
    // Stop any current speech before starting new speech
    if (isSpeaking) {
      stopSpeaking()
    }
    
    if (pageText.trim()) {
      // Small delay to ensure state updates are processed
      setTimeout(() => {
        console.log('PDF Reader: About to speak page', pageNumber, 'text length:', pageText.length)
        speak(`Page ${pageNumber}: ${pageText}`)
      }, 100)
    } else {
      console.log('PDF Reader: No page text to speak for page', pageNumber)
    }
  }

  const handleSearch = () => {
    if (!searchQuery.trim() || !extractedText) return

    setIsSearching(true)
    const results: { page: number; text: string; index: number }[] = []
    const query = searchQuery.toLowerCase()
    
    pageTexts.forEach((pageText, pageIndex) => {
      const lines = pageText.split('\n')
      lines.forEach((line, lineIndex) => {
        if (line.toLowerCase().includes(query)) {
          results.push({
            page: pageIndex + 1,
            text: line.trim(),
            index: lineIndex
          })
        }
      })
    })

    setSearchResults(results)
    setCurrentSearchIndex(0)
    setIsSearching(false)
    
    if (results.length > 0) {
      speak(`Found ${results.length} results for "${searchQuery}"`)
    } else {
      speak(`No results found for "${searchQuery}"`)
    }
  }

  const navigateSearchResults = (direction: 'next' | 'prev') => {
    if (searchResults.length === 0) return

    const newIndex = direction === 'next' 
      ? (currentSearchIndex + 1) % searchResults.length
      : (currentSearchIndex - 1 + searchResults.length) % searchResults.length
    
    setCurrentSearchIndex(newIndex)
    const result = searchResults[newIndex]
    setCurrentPage(result.page)
    setSelectedPageText(pageTexts[result.page - 1])
    setShowPageViewer(true) // Automatically show page viewer when navigating search results
    speak(`Result ${newIndex + 1} of ${searchResults.length}: ${result.text}`)
  }

  const jumpToPage = (pageNumber: number) => {
    if (pageNumber < 1 || pageNumber > (pdfInfo?.pages || 1)) return
    handleReadPage(pageNumber)
    setShowPageViewer(true) // Show page viewer when jumping to a specific page
  }

  const highlightSearchTerms = (text: string) => {
    if (!searchQuery.trim() || !searchHighlighted) return text
    
    const regex = new RegExp(`(${searchQuery})`, 'gi')
    return text.replace(regex, '<mark class="bg-yellow-200 dark:bg-yellow-800 px-1 rounded">$1</mark>')
  }

  const generateSummary = async () => {
    if (!extractedText.trim()) return

    setIsSummarizing(true)
    speak("Generating AI summary...")

    try {
      const result = await api.summarizeText({
        text: extractedText,
        maxLength: 300,
        language: 'en'
      })

      setTextSummary(result.summary)
      
      // Update PDF in storage with summary
      if (currentPDF) {
        updatePDF(currentPDF.id, { summary: result.summary })
      }
      
      speak(`Summary generated: ${result.summary}`)
    } catch (error) {
      console.error('Summarization error:', error)
      // Fallback to simple summarization
      const sentences = extractedText.split(/[.!?]+/).filter(s => s.trim().length > 10)
      const summary = sentences.length > 3 
        ? `${sentences[0]?.trim()}. ${sentences[Math.floor(sentences.length/2)]?.trim()}. ${sentences[sentences.length-1]?.trim()}.`
        : extractedText
      
      setTextSummary(summary)
      
      // Update PDF in storage with summary
      if (currentPDF) {
        updatePDF(currentPDF.id, { summary: summary })
      }
      
      speak(`Summary generated: ${summary}`)
    } finally {
      setIsSummarizing(false)
    }
  }

  const generatePageSummary = async () => {
    if (!selectedPageText.trim()) return

    setIsGeneratingPageSummary(true)
    speak("Generating page summary...")

    try {
      const result = await api.summarizeText({
        text: selectedPageText,
        maxLength: 200,
        language: 'en'
      })

      setPageSummary(result.summary)
      speak(`Page ${currentPage} summary generated: ${result.summary}`)
    } catch (error) {
      console.error('Page summarization error:', error)
      // Fallback to simple summarization
      const sentences = selectedPageText.split(/[.!?]+/).filter(s => s.trim().length > 10)
      const summary = sentences.length > 2 
        ? `${sentences[0]?.trim()}. ${sentences[Math.floor(sentences.length/2)]?.trim()}. ${sentences[sentences.length-1]?.trim()}.`
        : selectedPageText
      
      setPageSummary(summary)
      speak(`Page ${currentPage} summary generated: ${summary}`)
    } finally {
      setIsGeneratingPageSummary(false)
    }
  }

  const handleDownloadText = () => {
    if (!extractedText) return

    const content = `PDF Text:\n${extractedText}\n\n${textSummary ? `AI Summary:\n${textSummary}` : ''}`
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'pdf-extracted-text.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="space-y-6">
      {/* Main PDF Reader Card */}
      <Card className="border-2 border-blue-100 dark:border-blue-900">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <span className="text-blue-900 dark:text-blue-100">Professional PDF Reader</span>
              <p className="text-sm text-blue-600 dark:text-blue-400 font-normal mt-1">
                Upload, search, and analyze PDF documents with AI-powered features
              </p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Upload Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessing}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <Upload className="w-5 h-5 mr-2" />
                {isProcessing ? "Processing..." : "Upload PDF Document"}
              </Button>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
                className="hidden"
                aria-label="Upload PDF file for text extraction"
              />

              {pdfInfo && (
                <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                  <CheckCircle className="w-4 h-4" />
                  <span>Document loaded successfully</span>
                </div>
              )}
            </div>

            {/* Processing Progress */}
            {isProcessing && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing PDF document...
                  </span>
                  <span className="font-medium">{processingProgress}%</span>
                </div>
                <Progress value={processingProgress} className="w-full h-2" />
              </div>
            )}

            {/* PDF Info */}
              {pdfInfo && (
                <div className="flex flex-wrap gap-3">
                  <Badge variant="secondary" className="flex items-center gap-2 px-3 py-1">
                    <FileText className="w-4 h-4" />
                    {pdfInfo.pages} pages
                  </Badge>
                  <Badge variant="secondary" className="flex items-center gap-2 px-3 py-1">
                    <Clock className="w-4 h-4" />
                    {Math.ceil(extractedText.length / 1000)} min read
                  </Badge>
                  <Badge variant="secondary" className="flex items-center gap-2 px-3 py-1">
                    <FileSearch className="w-4 h-4" />
                    {extractedText.split(/\s+/).length} words
                  </Badge>
                  <Button
                    onClick={() => {
                      console.log('Test TTS button clicked')
                      speak('Hello, this is a test of the text to speech functionality.')
                    }}
                    size="sm"
                    variant="outline"
                    className="border-blue-200 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-900/20"
                  >
                    <Volume2 className="w-4 h-4 mr-2" />
                    Test TTS
                  </Button>
                </div>
              )}
          </div>

          {/* Search Section */}
          {extractedText && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Search Document</h3>
              </div>
              
              <div className="flex gap-3">
                <div className="flex-1">
                  <Input
                    placeholder="Search for specific content..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    className="h-11"
                  />
                </div>
                <Button
                  onClick={handleSearch}
                  disabled={isSearching || !searchQuery.trim()}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                >
                  {isSearching ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Search className="w-4 h-4" />
                  )}
                </Button>
              </div>

              {/* Search Results */}
              {searchResults.length > 0 && (
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                        Found {searchResults.length} results
                      </span>
                      <Badge variant="secondary" className="text-xs">
                        Page {searchResults[currentSearchIndex]?.page}
                      </Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => navigateSearchResults('prev')}
                        size="sm"
                        variant="outline"
                        disabled={searchResults.length === 0}
                        className="border-blue-200 hover:bg-blue-100 dark:border-blue-800 dark:hover:bg-blue-900/30"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => navigateSearchResults('next')}
                        size="sm"
                        variant="outline"
                        disabled={searchResults.length === 0}
                        className="border-blue-200 hover:bg-blue-100 dark:border-blue-800 dark:hover:bg-blue-900/30"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-sm text-blue-800 dark:text-blue-200">
                      {searchResults[currentSearchIndex]?.text}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => jumpToPage(searchResults[currentSearchIndex]?.page || 1)}
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Go to Page {searchResults[currentSearchIndex]?.page}
                      </Button>
                      <span className="text-xs text-blue-600 dark:text-blue-400">
                        Result {currentSearchIndex + 1} of {searchResults.length}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          {extractedText && (
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={handlePlayPause}
                variant="outline"
                className="border-green-200 hover:bg-green-50 dark:border-green-800 dark:hover:bg-green-900/20"
              >
                {isSpeaking ? (
                  <Pause className="w-4 h-4 mr-2" />
                ) : (
                  <Play className="w-4 h-4 mr-2" />
                )}
                {isSpeaking ? 'Pause Reading' : 'Read Document'}
              </Button>

              <Button
                onClick={handleStop}
                variant="outline"
                className="border-red-200 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-900/20"
              >
                <VolumeX className="w-4 h-4 mr-2" />
                Stop Reading
              </Button>

              <Button
                onClick={generateSummary}
                variant="outline"
                disabled={isSummarizing}
                className="border-purple-200 hover:bg-purple-50 dark:border-purple-800 dark:hover:bg-purple-900/20"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {isSummarizing ? "Generating..." : "AI Summary"}
              </Button>

              <Button
                onClick={handleDownloadText}
                variant="outline"
                className="border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900/20"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Text
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Page Navigation and Viewer */}
      {extractedText && (
        <Card className="border-2 border-green-100 dark:border-green-900">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                <Eye className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <span className="text-green-900 dark:text-green-100">Document Viewer</span>
                <p className="text-sm text-green-600 dark:text-green-400 font-normal mt-1">
                  Navigate through pages and read specific content
                </p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            {/* Page Navigation */}
            {pdfInfo && pdfInfo.pages > 1 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Page Navigation
                  </h3>
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => setShowPageViewer(!showPageViewer)}
                      variant="outline"
                      size="sm"
                      className="border-blue-200 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-900/20"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      {showPageViewer ? 'Hide' : 'Show'} Page Viewer
                    </Button>
                  </div>
                </div>
                
                {/* Page Selector Dropdown */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Go to Page:</span>
                    <Select value={currentPage.toString()} onValueChange={(value) => handleReadPage(parseInt(value))}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Select page" />
                      </SelectTrigger>
                      <SelectContent className="max-h-60">
                        {Array.from({ length: pdfInfo.pages }, (_, i) => (
                          <SelectItem key={i + 1} value={(i + 1).toString()}>
                            Page {i + 1}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Current: Page {currentPage} of {pdfInfo.pages}</span>
                  </div>
                </div>

                {/* Quick Page Buttons (First 15 pages) */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Quick Access:</span>
                    <span className="text-xs text-muted-foreground">(First 15 pages)</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: Math.min(pdfInfo.pages, 15) }, (_, i) => (
                      <Button
                        key={i + 1}
                        onClick={() => handleReadPage(i + 1)}
                        variant={currentPage === i + 1 ? "default" : "outline"}
                        size="sm"
                        className={`transition-all duration-200 ${
                          currentPage === i + 1 
                            ? "bg-blue-600 hover:bg-blue-700 text-white shadow-md" 
                            : "hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        }`}
                      >
                        {i + 1}
                      </Button>
                    ))}
                    {pdfInfo.pages > 15 && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground px-2 py-1">
                        <span>+{pdfInfo.pages - 15} more</span>
                        <span className="text-xs">(use dropdown above)</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Page Navigation Controls */}
                <div className="flex items-center gap-2">
                  <Button
                    onClick={() => handleReadPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage <= 1}
                    variant="outline"
                    size="sm"
                    className="border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900/20"
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Previous
                  </Button>
                  
                  <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-md">
                    <span className="text-sm font-medium">Page {currentPage}</span>
                  </div>
                  
                  <Button
                    onClick={() => handleReadPage(Math.min(pdfInfo.pages, currentPage + 1))}
                    disabled={currentPage >= pdfInfo.pages}
                    variant="outline"
                    size="sm"
                    className="border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900/20"
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            )}

            {/* Page Content Viewer */}
            {showPageViewer && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Page {currentPage} Content
                  </h3>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        if (isSpeaking) {
                          stopSpeaking()
                        } else {
                          speak(selectedPageText)
                        }
                      }}
                      variant="outline"
                      size="sm"
                      className="border-green-200 hover:bg-green-50 dark:border-green-800 dark:hover:bg-green-900/20"
                    >
                      {isSpeaking ? (
                        <VolumeX className="w-4 h-4 mr-2" />
                      ) : (
                        <Volume2 className="w-4 h-4 mr-2" />
                      )}
                      {isSpeaking ? 'Stop Reading' : 'Read Page'}
                    </Button>
                    <Button
                      onClick={generatePageSummary}
                      variant="outline"
                      size="sm"
                      disabled={isGeneratingPageSummary}
                      className="border-purple-200 hover:bg-purple-50 dark:border-purple-800 dark:hover:bg-purple-900/20"
                    >
                      {isGeneratingPageSummary ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Sparkles className="w-4 h-4 mr-2" />
                      )}
                      {isGeneratingPageSummary ? "Generating..." : "AI Summary"}
                    </Button>
                    <Button
                      onClick={() => setSearchHighlighted(!searchHighlighted)}
                      variant="outline"
                      size="sm"
                      className="border-yellow-200 hover:bg-yellow-50 dark:border-yellow-800 dark:hover:bg-yellow-900/20"
                    >
                      <Search className="w-4 h-4 mr-2" />
                      {searchHighlighted ? 'Hide' : 'Show'} Highlights
                    </Button>
                  </div>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 max-h-96 overflow-y-auto border">
                  {selectedPageText ? (
                    <div 
                      className="whitespace-pre-wrap text-sm leading-relaxed text-gray-700 dark:text-gray-300"
                      dangerouslySetInnerHTML={{
                        __html: searchHighlighted ? highlightSearchTerms(selectedPageText) : selectedPageText
                      }}
                    />
                  ) : (
                    <div className="text-center py-8">
                      <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                        <FileText className="w-8 h-8 text-gray-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        No page content available
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Click on a page number above to view its content.
                      </p>
                      <Button
                        onClick={() => setShowPageViewer(false)}
                        variant="outline"
                        size="sm"
                      >
                        View Full Document
                      </Button>
                    </div>
                  )}
                </div>

                {/* Page Summary Display */}
                {pageSummary && (
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-purple-100 dark:bg-purple-800 rounded-lg">
                        <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-purple-900 dark:text-purple-100 mb-2">
                          Page {currentPage} AI Summary
                        </h4>
                        <p className="text-sm text-purple-800 dark:text-purple-200 leading-relaxed">
                          {pageSummary}
                        </p>
                        <div className="flex gap-2 mt-3">
                          <Button
                            onClick={() => speak(pageSummary)}
                            size="sm"
                            className="bg-purple-600 hover:bg-purple-700 text-white"
                          >
                            <Volume2 className="w-3 h-3 mr-1" />
                            Read Summary
                          </Button>
                          <Button
                            onClick={() => setPageSummary("")}
                            size="sm"
                            variant="outline"
                            className="border-purple-200 hover:bg-purple-50 dark:border-purple-800 dark:hover:bg-purple-900/20"
                          >
                            Clear
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Full Document Text */}
            {!showPageViewer && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Full Document Text
                  </h3>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => speak(extractedText)}
                      variant="outline"
                      size="sm"
                      className="border-green-200 hover:bg-green-50 dark:border-green-800 dark:hover:bg-green-900/20"
                    >
                      <Volume2 className="w-4 h-4 mr-2" />
                      Read All
                    </Button>
                    <Button
                      onClick={generateSummary}
                      variant="outline"
                      size="sm"
                      disabled={isSummarizing}
                      className="border-purple-200 hover:bg-purple-50 dark:border-purple-800 dark:hover:bg-purple-900/20"
                    >
                      {isSummarizing ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Sparkles className="w-4 h-4 mr-2" />
                      )}
                      {isSummarizing ? "Generating..." : "AI Summary"}
                    </Button>
                    <Button
                      onClick={() => setSearchHighlighted(!searchHighlighted)}
                      variant="outline"
                      size="sm"
                      className="border-yellow-200 hover:bg-yellow-50 dark:border-yellow-800 dark:hover:bg-yellow-900/20"
                    >
                      <Search className="w-4 h-4 mr-2" />
                      {searchHighlighted ? 'Hide' : 'Show'} Highlights
                    </Button>
                  </div>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 max-h-96 overflow-y-auto border">
                  <div 
                    className="whitespace-pre-wrap text-sm leading-relaxed text-gray-700 dark:text-gray-300"
                    dangerouslySetInnerHTML={{
                      __html: searchHighlighted ? highlightSearchTerms(extractedText) : extractedText
                    }}
                  />
                </div>
              </div>
            )}

            {/* Document Stats */}
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>{extractedText.length} characters</span>
              </div>
              <div className="flex items-center gap-2">
                <FileSearch className="w-4 h-4" />
                <span>{extractedText.split(/\s+/).length} words</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{extractedText.split('\n').length} lines</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* AI Summary */}
      {textSummary && (
        <Card className="border-2 border-purple-100 dark:border-purple-900">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <span className="text-purple-900 dark:text-purple-100">AI-Powered Summary</span>
                <p className="text-sm text-purple-600 dark:text-purple-400 font-normal mt-1">
                  Intelligent analysis and key insights from your document
                </p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-purple-100 dark:bg-purple-800 rounded-lg">
                  <Info className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-3">
                    Key Insights & Summary
                  </h3>
                  <p className="text-base leading-relaxed text-purple-800 dark:text-purple-200">
                    {textSummary}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button 
                onClick={() => speak(textSummary)} 
                className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 h-12"
              >
                <Volume2 className="w-5 h-5 mr-2" />
                Read AI Summary
              </Button>
              <Button 
                onClick={() => speak(extractedText)} 
                variant="outline" 
                className="border-purple-200 hover:bg-purple-50 dark:border-purple-800 dark:hover:bg-purple-900/20 h-12"
              >
                <Volume2 className="w-5 h-5 mr-2" />
                Read Full Document
              </Button>
            </div>

            {/* Summary Stats */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>AI Generated</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  <span>{textSummary.length} characters</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{Math.ceil(textSummary.length / 1000)} min read</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

