import React, { useState, useRef } from 'react';
import { Upload, FileText, Trash2, BookOpen, AlertCircle, RefreshCw } from 'lucide-react';
import { DocumentFile } from '../types';

interface DocumentUploadProps {
  documents: DocumentFile[];
  onDocumentsChange: (docs: DocumentFile[]) => void;
}

export default function DocumentUpload({ documents, onDocumentsChange }: DocumentUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList) => {
    if (files.length === 0) return;
    setIsUploading(true);
    setUploadError(null);

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('files', files[i]);
    }

    try {
      const response = await fetch('/api/documents/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Lỗi trong quá trình tải tài liệu lên.');
      }

      const data = await response.json();
      const newDocs: DocumentFile[] = data.documents;

      // Filter out duplicates by filename
      const filteredExisting = documents.filter(
        (existing) => !newDocs.some((newDoc) => newDoc.name === existing.name)
      );

      onDocumentsChange([...filteredExisting, ...newDocs]);
    } catch (err: any) {
      console.error(err);
      setUploadError(err.message || 'Có lỗi xảy ra khi tải tài liệu lên.');
    } finally {
      setIsUploading(false);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const removeDocument = (id: string) => {
    onDocumentsChange(documents.filter((doc) => doc.id !== id));
  };

  const clearAllDocuments = () => {
    onDocumentsChange([]);
    setUploadError(null);
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col h-full" id="document-upload-section">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-800">Tài liệu tham khảo</h2>
            <p className="text-xs text-slate-500">Nguồn tri thức hỗ trợ Gemini đóng vai</p>
          </div>
        </div>
        {documents.length > 0 && (
          <button
            onClick={clearAllDocuments}
            className="text-xs font-medium text-red-600 hover:text-red-700 hover:bg-red-50 px-2.5 py-1.5 rounded-lg transition-colors flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Xóa toàn bộ
          </button>
        )}
      </div>

      {/* Drag & Drop Area */}
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all ${
          isDragging
            ? 'border-blue-500 bg-blue-50/50 scale-[0.99]'
            : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50/50'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={onFileSelect}
          multiple
          accept=".pdf,.docx,.txt,.md,.markdown"
          className="hidden"
        />

        {isUploading ? (
          <div className="flex flex-col items-center gap-2 py-4">
            <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
            <p className="text-sm font-medium text-slate-700">Đang xử lý tài liệu...</p>
            <p className="text-xs text-slate-400">Đọc & trích xuất văn bản từ tệp</p>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center mb-3 text-slate-400 group-hover:text-blue-500 transition-colors">
              <Upload className="w-5 h-5 text-slate-500" />
            </div>
            <p className="text-sm font-medium text-slate-800">Kéo thả tệp hoặc click để tải lên</p>
            <p className="text-xs text-slate-400 mt-1">Hỗ trợ PDF, DOCX, TXT, Markdown (Tối đa 10MB)</p>
          </div>
        )}
      </div>

      {/* Upload Error feedback */}
      {uploadError && (
        <div className="mt-3 p-3 bg-red-50 text-red-700 rounded-lg text-xs flex items-start gap-2 border border-red-100">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{uploadError}</span>
        </div>
      )}

      {/* Documents List */}
      <div className="mt-5 flex-1 overflow-y-auto max-h-[220px] sm:max-h-none pr-1">
        {documents.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-6 text-slate-400">
            <FileText className="w-10 h-10 text-slate-300 stroke-[1.5] mb-2" />
            <p className="text-xs font-medium text-slate-500">Chưa tải tài liệu nào</p>
            <p className="text-[10px] text-slate-400 mt-0.5 max-w-[200px]">
              Tài liệu về học phí, nội quy, FCIA, STEM... sẽ giúp Gemini đối chiếu thông tin chính xác hơn.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl hover:border-blue-100 hover:bg-blue-50/20 transition-all group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 bg-white border border-slate-100 text-slate-500 rounded-lg group-hover:text-blue-500 group-hover:border-blue-100 transition-colors shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-800 truncate" title={doc.name}>
                      {doc.name}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{formatSize(doc.size)}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeDocument(doc.id)}
                  className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all shrink-0"
                  title="Xóa tài liệu này"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
