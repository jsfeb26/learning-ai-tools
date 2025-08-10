'use client';

import { useState } from 'react';
import { Download, Eye, Share2, RotateCcw } from 'lucide-react';
import Image from 'next/image';

interface ResultImageProps {
  imageUrl: string | null;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

export default function ResultImage({ imageUrl, isLoading = false, error = null, onRetry }: ResultImageProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const downloadImage = async () => {
    if (!imageUrl) return;
    
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `transformed-image-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const shareImage = async () => {
    if (!imageUrl) return;
    
    if (navigator.share) {
      try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const file = new File([blob], 'transformed-image.png', { type: 'image/png' });
        
        await navigator.share({
          title: 'My Transformed Image',
          files: [file]
        });
      } catch (error) {
        console.error('Share failed:', error);
      }
    } else {
      navigator.clipboard.writeText(imageUrl);
      alert('Image URL copied to clipboard!');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-foreground">Transformed Image</h2>
        <p className="text-sm text-muted-foreground">
          Your AI-generated result will appear here
        </p>
      </div>
      
      <div className="relative">
        {/* Loading State */}
        {isLoading && (
          <div className="w-full h-96 bg-muted rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <div className="text-center">
              <p className="font-medium text-foreground">Creating your transformation...</p>
              <p className="text-sm text-muted-foreground">This may take a few moments</p>
            </div>
          </div>
        )}
        
        {/* Error State */}
        {error && !isLoading && (
          <div className="w-full h-96 bg-destructive/10 rounded-lg border-2 border-destructive/20 flex flex-col items-center justify-center gap-4">
            <div className="text-center max-w-md">
              <p className="font-medium text-destructive mb-2">Something went wrong</p>
              <p className="text-sm text-muted-foreground mb-4">{error}</p>
              {onRetry && (
                <button
                  onClick={onRetry}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg px-4 py-2 text-sm font-medium transition-colors flex items-center gap-2 mx-auto"
                >
                  <RotateCcw className="w-4 h-4" />
                  Try Again
                </button>
              )}
            </div>
          </div>
        )}
        
        {/* Empty State */}
        {!imageUrl && !isLoading && !error && (
          <div className="w-full h-96 bg-muted/50 rounded-lg border-2 border-dashed border-border flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">Your transformed image will appear here</p>
            </div>
          </div>
        )}
        
        {/* Result Image */}
        {imageUrl && !isLoading && !error && (
          <div className="space-y-4">
            <div className="relative w-full h-96 rounded-lg overflow-hidden border border-border group">
              <Image
                src={imageUrl}
                alt="Transformed image"
                fill
                className="object-contain cursor-pointer hover:scale-105 transition-transform"
                onClick={() => setIsFullscreen(true)}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                  Click to view full size
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-2 justify-center">
              <button
                onClick={downloadImage}
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg px-4 py-2 text-sm font-medium transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
              <button
                onClick={shareImage}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-lg px-4 py-2 text-sm font-medium transition-colors flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>
          </div>
        )}
        
        {/* Fullscreen Modal */}
        {isFullscreen && imageUrl && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setIsFullscreen(false)}
          >
            <div className="relative max-w-[90vw] max-h-[90vh]">
              <Image
                src={imageUrl}
                alt="Transformed image - fullscreen"
                width={800}
                height={600}
                className="max-w-full max-h-full object-contain"
              />
              <button
                onClick={() => setIsFullscreen(false)}
                className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}