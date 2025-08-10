'use client';

import { useState } from 'react';
import ImageUpload from '@/components/ImageUpload';
import PromptInput from '@/components/PromptInput';
import ResultImage from '@/components/ResultImage';
import { ThemeSwitch } from '@/components/theme-switch';

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    setResultImage(null);
    setError(null);
  };

  const handlePromptSubmit = async (prompt: string) => {
    if (!selectedImage) {
      setError('Please upload an image first');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const formData = new FormData();
      formData.append('image', selectedImage);
      formData.append('prompt', prompt);

      const response = await fetch('/api/transform-image', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to transform image');
      }

      const data = await response.json();
      setResultImage(data.imageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    setError(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-end mb-8">
          <ThemeSwitch />
        </div>
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            AI Image Transformer
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload any image and transform it using AI. Describe the changes you want to see, 
            and watch as our AI brings your vision to life.
          </p>
        </div>
        
        <div className="space-y-12 max-w-4xl mx-auto">
          <ImageUpload 
            onImageSelect={handleImageSelect} 
            selectedImage={selectedImage} 
          />
          
          <PromptInput 
            onSubmit={handlePromptSubmit}
            isLoading={isLoading}
            disabled={!selectedImage}
          />
          
          <ResultImage 
            imageUrl={resultImage}
            isLoading={isLoading}
            error={error}
            onRetry={handleRetry}
          />
        </div>
      </div>
    </div>
  );
}
