
import React, { useState, useRef } from 'react';
import { ImageFile } from '../types';

interface ImageUploaderProps {
  onImageUpload: (file: ImageFile) => void;
  id: string;
  title: string;
}

const UploadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);


const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, id, title }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setImagePreview(dataUrl);
        const base64String = dataUrl.split(',')[1];
        onImageUpload({ base64: base64String, mimeType: file.type });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">{title}</h3>
        <div 
            onClick={handleClick}
            className="w-full h-64 sm:h-80 bg-white dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center cursor-pointer hover:border-pink-400 dark:hover:border-pink-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 ease-in-out overflow-hidden shadow-sm"
        >
            <input
                type="file"
                id={id}
                ref={inputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
            />
            {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
            ) : (
                <div className="text-center text-gray-500 dark:text-gray-400 p-4">
                    <UploadIcon />
                    <p className="mt-2">Click to upload photo</p>
                </div>
            )}
        </div>
    </div>
  );
};

export default ImageUploader;
