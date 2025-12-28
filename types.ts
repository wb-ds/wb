import { LucideIcon } from 'lucide-react';

export enum ConversionStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}

export enum ToolCategory {
  DOCUMENT = 'Document',
  IMAGE = 'Image',
  AI_EXTRACT = 'AI Extraction',
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  category: ToolCategory;
  accept: string; // File input accept string (e.g., ".pdf,.docx")
  targetExtension: string; // e.g., "pdf"
  isAiPowered?: boolean;
}

export interface ConversionResult {
  fileName: string;
  content: string | Blob; // Text content or Blob for binary
  type: 'text' | 'blob';
  mimeType: string;
}

export interface FileData {
  file: File;
  previewUrl?: string;
}

export interface BatchItem {
  id: string;
  file: File;
  status: ConversionStatus;
  result?: ConversionResult;
  error?: string;
}

export interface HistoryItem {
  id: string;
  toolName: string;
  originalName: string;
  result: ConversionResult;
  timestamp: number;
}