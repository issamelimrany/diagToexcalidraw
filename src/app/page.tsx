'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import dynamic from 'next/dynamic';

const ExcalidrawWrapper = dynamic(() => import('@/components/ExcalidrawWrapper'), {
  ssr: false,
  loading: () => (
    <div className="h-full flex items-center justify-center">
      <LoadingSpinner size="lg" />
    </div>
  ),
});
// import type { ExcalidrawElement, AppState } from '@excalidraw/excalidraw/types/types';
import { convertMermaidToExcalidraw } from '@/lib/mermaid-to-excalidraw';
import { Sparkles, Zap, Download } from 'lucide-react';

export default function Home() {
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [excalidrawElements, setExcalidrawElements] = useState<any[]>([]);
  const [excalidrawAppState, setExcalidrawAppState] = useState<any>({});
  const [showDiagram, setShowDiagram] = useState(false);

  const generateDiagram = async () => {
    if (!description.trim()) {
      setError('Please enter a description for your graph');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/generate-mermaid', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate diagram');
      }

      const { mermaidCode } = await response.json();
      console.log('Received Mermaid code:', mermaidCode);
      
      const { elements, appState } = await convertMermaidToExcalidraw(mermaidCode);
      console.log('Converted elements:', elements);
      console.log('Converted appState:', appState);
      
      setExcalidrawElements(elements);
      setExcalidrawAppState(appState);
      setShowDiagram(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const resetApp = () => {
    setShowDiagram(false);
    setExcalidrawElements([]);
    setExcalidrawAppState({});
    setDescription('');
    setError('');
  };

  if (showDiagram) {
    return (
      <div className="min-h-screen bg-white">
        <div className="border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <button
                  onClick={resetApp}
                  className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200"
                >
                  ← Back to Editor
                </button>
                <div className="h-4 w-px bg-gray-200"></div>
                <h1 className="text-lg font-medium text-gray-900">Your Generated Diagram</h1>
              </div>
            </div>
          </div>
        </div>
        
        <div className="h-[calc(100vh-4rem)]">
          <ExcalidrawWrapper
            elements={excalidrawElements}
            appState={excalidrawAppState}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-semibold text-gray-900">Excalidraw AI</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-6 pt-24 pb-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Generate Beautiful Diagrams
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Transform your ideas into interactive diagrams with AI. 
            Simply describe what you want to visualize.
          </p>
        </div>

        {/* Input Section */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="space-y-4">
            <Textarea
              placeholder="Describe your diagram... (e.g., &quot;flowchart showing how a packet travels through the web&quot;)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[140px] text-lg resize-none border-gray-200 focus:border-gray-400 focus:ring-0 rounded-xl shadow-sm transition-all duration-200 placeholder:text-gray-400"
              disabled={isLoading}
            />

            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <Button
              onClick={generateDiagram}
              disabled={isLoading || !description.trim()}
              className="w-full bg-black hover:bg-gray-800 text-white font-medium py-4 px-6 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
              size="lg"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner size="sm" className="mr-2" />
                  Generating diagram...
                </>
              ) : (
                <>
                  Generate Diagram
                  <Zap className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="space-y-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mx-auto">
              <Sparkles className="w-5 h-5 text-gray-700" />
            </div>
            <h3 className="font-medium text-gray-900">AI-Powered</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Advanced AI understands your description and creates the perfect diagram structure.
            </p>
          </div>
          <div className="space-y-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mx-auto">
              <Zap className="w-5 h-5 text-gray-700" />
            </div>
            <h3 className="font-medium text-gray-900">Instant Results</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Generate professional diagrams in seconds without complex tools or learning curves.
            </p>
          </div>
          <div className="space-y-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mx-auto">
              <Download className="w-5 h-5 text-gray-700" />
            </div>
            <h3 className="font-medium text-gray-900">Fully Editable</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Get interactive Excalidraw diagrams that you can modify, export, and share.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
