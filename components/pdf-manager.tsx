"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { 
  FileText, 
  Clock, 
  Trash2, 
  Edit3, 
  Download, 
  Eye, 
  Search,
  FolderOpen,
  Calendar,
  HardDrive,
  AlertCircle,
  CheckCircle,
  Loader2
} from "lucide-react"
import { StoredPDF } from "@/hooks/use-pdf-storage"

interface PDFManagerProps {
  storedPDFs: StoredPDF[]
  currentPDF: StoredPDF | null
  onLoadPDF: (id: string) => void
  onDeletePDF: (id: string) => void
  onUpdatePDF: (id: string, updates: Partial<StoredPDF>) => void
  onClearAll: () => void
}

export function PDFManager({ 
  storedPDFs, 
  currentPDF, 
  onLoadPDF, 
  onDeletePDF, 
  onUpdatePDF, 
  onClearAll 
}: PDFManagerProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [editingPDF, setEditingPDF] = useState<StoredPDF | null>(null)
  const [editName, setEditName] = useState("")
  const [isDeleting, setIsDeleting] = useState<string | null>(null)

  const filteredPDFs = storedPDFs.filter(pdf => 
    pdf.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pdf.originalName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return 'Unknown size'
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const handleEditStart = (pdf: StoredPDF) => {
    setEditingPDF(pdf)
    setEditName(pdf.name)
  }

  const handleEditSave = () => {
    if (editingPDF && editName.trim()) {
      onUpdatePDF(editingPDF.id, { name: editName.trim() })
      setEditingPDF(null)
      setEditName("")
    }
  }

  const handleDelete = async (id: string) => {
    setIsDeleting(id)
    // Add a small delay to show the loading state
    await new Promise(resolve => setTimeout(resolve, 500))
    onDeletePDF(id)
    setIsDeleting(null)
  }

  const handleDownloadText = (pdf: StoredPDF) => {
    const content = `PDF Text: ${pdf.name}\n\n${pdf.extractedText}\n\n${pdf.summary ? `AI Summary:\n${pdf.summary}` : ''}`
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${pdf.name.replace(/[^a-z0-9]/gi, '_')}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (storedPDFs.length === 0) {
    return (
      <Card className="border-2 border-orange-100 dark:border-orange-900">
        <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20">
          <CardTitle className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <FolderOpen className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <span className="text-orange-900 dark:text-orange-100">PDF Library</span>
              <p className="text-sm text-orange-600 dark:text-orange-400 font-normal mt-1">
                Your uploaded PDFs will appear here
              </p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="text-center py-8">
            <div className="p-4 bg-orange-100 dark:bg-orange-900/30 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <FileText className="w-8 h-8 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              No PDFs stored yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Upload your first PDF to get started. Your documents will be saved here for future access.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-2 border-orange-100 dark:border-orange-900">
      <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <FolderOpen className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <span className="text-orange-900 dark:text-orange-100">PDF Library</span>
              <p className="text-sm text-orange-600 dark:text-orange-400 font-normal mt-1">
                {storedPDFs.length} document{storedPDFs.length !== 1 ? 's' : ''} stored
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm" className="border-red-200 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-900/20">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Clear All PDFs</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete all stored PDFs. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={onClearAll} className="bg-red-600 hover:bg-red-700">
                    Clear All
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        {/* Search */}
        <div className="flex items-center gap-2">
          <Search className="w-5 h-5 text-orange-600" />
          <Input
            placeholder="Search your PDFs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
        </div>

        {/* PDF List */}
        <div className="space-y-3">
          {filteredPDFs.map((pdf) => (
            <div
              key={pdf.id}
              className={`p-4 rounded-lg border transition-all duration-200 ${
                currentPDF?.id === pdf.id
                  ? 'border-blue-300 bg-blue-50 dark:border-blue-700 dark:bg-blue-900/20'
                  : 'border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800 hover:border-orange-300 hover:bg-orange-50 dark:hover:border-orange-700 dark:hover:bg-orange-900/10'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                      <FileText className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate">
                        {pdf.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                        Original: {pdf.originalName}
                      </p>
                    </div>
                    {currentPDF?.id === pdf.id && (
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Active
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="outline" className="text-xs">
                      <FileText className="w-3 h-3 mr-1" />
                      {pdf.pages} pages
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      <HardDrive className="w-3 h-3 mr-1" />
                      {formatFileSize(pdf.fileSize)}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      <Clock className="w-3 h-3 mr-1" />
                      {Math.ceil(pdf.extractedText.length / 1000)} min read
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      <Calendar className="w-3 h-3 mr-1" />
                      {formatDate(pdf.uploadedAt)}
                    </Badge>
                  </div>

                  {pdf.summary && (
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 mb-3">
                      <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                        <strong>Summary:</strong> {pdf.summary}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 ml-4">
                  <Button
                    onClick={() => onLoadPDF(pdf.id)}
                    size="sm"
                    variant={currentPDF?.id === pdf.id ? "default" : "outline"}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    {currentPDF?.id === pdf.id ? 'Active' : 'Load'}
                  </Button>

                  <Button
                    onClick={() => handleDownloadText(pdf)}
                    size="sm"
                    variant="outline"
                    className="border-green-200 hover:bg-green-50 dark:border-green-800 dark:hover:bg-green-900/20"
                  >
                    <Download className="w-4 h-4" />
                  </Button>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        onClick={() => handleEditStart(pdf)}
                        size="sm"
                        variant="outline"
                        className="border-yellow-200 hover:bg-yellow-50 dark:border-yellow-800 dark:hover:bg-yellow-900/20"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Rename PDF</DialogTitle>
                        <DialogDescription>
                          Change the display name for this PDF document.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <Input
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          placeholder="Enter new name"
                        />
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setEditingPDF(null)}>
                          Cancel
                        </Button>
                        <Button onClick={handleEditSave} disabled={!editName.trim()}>
                          Save
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-red-200 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-900/20"
                        disabled={isDeleting === pdf.id}
                      >
                        {isDeleting === pdf.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete PDF</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{pdf.name}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction 
                          onClick={() => handleDelete(pdf.id)}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPDFs.length === 0 && searchQuery && (
          <div className="text-center py-8">
            <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              No PDFs found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              No PDFs match your search query "{searchQuery}".
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}





