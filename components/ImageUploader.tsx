
import React, { useState, useCallback } from 'react';
import { IconUpload, IconPhoto, IconX } from './Icon';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  onClear: () => void;
  imagePreviewUrl: string | null;
  isProcessing: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, onClear, imagePreviewUrl, isProcessing }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageUpload(e.dataTransfer.files[0]);
    }
  }, [onImageUpload]);

  if (imagePreviewUrl) {
    return (
      <div className="relative group w-full aspect-video sm:aspect-[2/1] bg-base-300 rounded-lg overflow-hidden shadow-inner">
        <img src={imagePreviewUrl} alt="Passport preview" className="w-full h-full object-contain" />
        {!isProcessing && (
           <button
             onClick={onClear}
             className="absolute top-3 right-3 bg-black/50 hover:bg-black/80 text-white rounded-full p-2 transition-opacity opacity-0 group-hover:opacity-100"
             aria-label="Clear image"
           >
             <IconX className="w-5 h-5" />
           </button>
        )}
      </div>
    );
  }

  return (
    <div>
      <label
        htmlFor="file-upload"
        className={`relative block w-full border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors duration-300
        ${isDragging ? 'border-brand-primary bg-base-300/50' : 'border-base-300 hover:border-brand-secondary'}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragEnter} // Use same as enter
        onDrop={handleDrop}
      >
        <IconUpload className="mx-auto h-12 w-12 text-text-secondary" />
        <span className="mt-2 block text-sm font-semibold text-text-primary">
          Drag & Drop a passport image here
        </span>
        <span className="block text-xs text-text-secondary">or click to browse</span>
        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
      </label>
    </div>
  );
};
