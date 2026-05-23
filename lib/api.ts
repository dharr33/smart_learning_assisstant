const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export interface PDFExtractResponse {
  success: boolean;
  text: string;
  pages: number;
  info: any;
}

export interface OCRExtractResponse {
  success: boolean;
  text: string;
  confidence: number;
}

export interface TTSRequest {
  text: string;
  language?: string;
  rate?: number;
  pitch?: number;
  volume?: number;
}

export interface TTSResponse {
  success: boolean;
  text: string;
  language: string;
  rate: number;
  pitch: number;
  volume: number;
  message: string;
}

export interface AudioNote {
  id: string;
  title: string;
  filename: string;
  originalName: string;
  size: number;
  tags: string[];
  transcript: string;
  createdAt: string;
}

export interface SummarizeRequest {
  text: string;
  maxLength?: number;
  language?: string;
}

export interface SummarizeResponse {
  success: boolean;
  summary: string;
  originalLength: number;
  summaryLength: number;
  compressionRatio: number;
  keyPoints: number;
}

export interface SaveNoteResponse {
  success: boolean;
  note: AudioNote;
}

class APIError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'APIError';
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new APIError(response.status, errorData.error || `HTTP ${response.status}`);
  }
  
  return response.json();
}

export const api = {
  // Health check
  async healthCheck(): Promise<{ status: string; timestamp: string; version: string }> {
    const response = await fetch(`${API_BASE_URL}/health`);
    return handleResponse(response);
  },

  // PDF text extraction
  async extractPDFText(file: File): Promise<PDFExtractResponse> {
    const formData = new FormData();
    formData.append('pdf', file);

    const response = await fetch(`${API_BASE_URL}/pdf/extract`, {
      method: 'POST',
      body: formData,
    });

    return handleResponse(response);
  },

  // OCR text extraction
  async extractImageText(file: File): Promise<OCRExtractResponse> {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${API_BASE_URL}/ocr/extract`, {
      method: 'POST',
      body: formData,
    });

    return handleResponse(response);
  },

  // Text-to-Speech processing
  async processTTS(request: TTSRequest): Promise<TTSResponse> {
    const response = await fetch(`${API_BASE_URL}/tts/speak`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    return handleResponse(response);
  },

  // Save audio note
  async saveAudioNote(
    audioFile: File,
    metadata: {
      title: string;
      tags: string[];
      transcript?: string;
    }
  ): Promise<SaveNoteResponse> {
    const formData = new FormData();
    formData.append('audio', audioFile);
    formData.append('title', metadata.title);
    formData.append('tags', JSON.stringify(metadata.tags));
    if (metadata.transcript) {
      formData.append('transcript', metadata.transcript);
    }

    const response = await fetch(`${API_BASE_URL}/notes/save`, {
      method: 'POST',
      body: formData,
    });

    return handleResponse(response);
  },

  // Get audio note file
  async getAudioNote(id: string): Promise<Blob> {
    const response = await fetch(`${API_BASE_URL}/notes/${id}`);
    
    if (!response.ok) {
      throw new APIError(response.status, 'Failed to retrieve audio note');
    }
    
    return response.blob();
  },

  // AI Text Summarization
  async summarizeText(request: SummarizeRequest): Promise<SummarizeResponse> {
    const response = await fetch(`${API_BASE_URL}/ai/summarize`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    return handleResponse(response);
  },
};

export { APIError };

