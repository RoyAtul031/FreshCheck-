import React, { useRef, useState } from 'react';
import { Upload, Loader2, Leaf } from './Icons';

interface UploaderProps {
  onImageSelected: (base64: string, mimeType: string) => void;
  isLoading: boolean;
}

const Uploader: React.FC<UploaderProps> = ({ onImageSelected, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    // Limit size to ~10MB to avoid browser freeze on base64 conversion
    if (file.size > 10 * 1024 * 1024) {
      alert('File is too large. Please upload an image under 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      onImageSelected(result, file.type);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div 
        className={`
          relative group cursor-pointer 
          border-3 border-dashed rounded-3xl p-10 
          transition-all duration-300 ease-in-out
          flex flex-col items-center justify-center text-center
          min-h-[320px] bg-white
          ${isDragging 
            ? 'border-green-500 bg-green-50 scale-[1.02]' 
            : 'border-slate-200 hover:border-green-400 hover:bg-slate-50'
          }
        `}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !isLoading && fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*"
          onChange={handleChange}
          disabled={isLoading}
        />

        {isLoading ? (
          <div className="flex flex-col items-center animate-pulse">
            <Loader2 className="w-16 h-16 text-green-500 animate-spin mb-4" />
            <h3 className="text-xl font-semibold text-slate-700">Analyzing Freshness...</h3>
            <p className="text-slate-500 mt-2">Consulting the AI nutritionist</p>
          </div>
        ) : (
          <>
            <div className={`
              w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6
              transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3
            `}>
              <Upload className="w-10 h-10 text-green-600" />
            </div>
            
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              Drop your food photo here
            </h3>
            <p className="text-slate-500 mb-8 max-w-xs mx-auto">
              or click to browse. We support JPG, PNG, and WEBP.
            </p>

            <div className="flex items-center gap-4 text-sm text-slate-400 font-medium">
              <span className="flex items-center gap-1">
                <Leaf className="w-4 h-4" /> Instant Analysis
              </span>
              <span>•</span>
              <span>Secure Check</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Uploader;