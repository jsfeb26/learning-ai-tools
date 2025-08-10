'use client';

import { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  isLoading?: boolean;
  disabled?: boolean;
}

export default function PromptInput({ onSubmit, isLoading = false, disabled = false }: PromptInputProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading && !disabled) {
      onSubmit(prompt.trim());
    }
  };

  const isSubmitDisabled = !prompt.trim() || isLoading || disabled;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-foreground">Transformation Prompt</h2>
        <p className="text-sm text-muted-foreground">
          Describe how you want to transform your image
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Example: Make this photo look like a vintage postcard, add warm sepia tones and soft lighting..."
            className="w-full min-h-[120px] p-4 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-y"
            disabled={disabled}
          />
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <span>Be specific about the style, mood, and changes you want</span>
            <span>{prompt.length}/1000</span>
          </div>
        </div>
        
        <button
          type="submit"
          disabled={isSubmitDisabled}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg px-6 py-3 font-medium transition-colors flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Transforming Image...
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              Transform Image
            </>
          )}
        </button>
      </form>
      
      {disabled && (
        <div className="mt-4 p-3 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground text-center">
            Please upload an image first to start transforming
          </p>
        </div>
      )}
    </div>
  );
}