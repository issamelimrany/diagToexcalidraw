'use client';

import { useEffect, useState } from 'react';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

// Import Excalidraw CSS
import '@excalidraw/excalidraw/index.css';

interface ExcalidrawWrapperProps {
  elements: any[];
  appState: any;
}

export default function ExcalidrawWrapper({ elements, appState }: ExcalidrawWrapperProps) {
  const [Excalidraw, setExcalidraw] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    import('@excalidraw/excalidraw')
      .then((module) => {
        console.log('Excalidraw module loaded:', module);
        setExcalidraw(() => module.Excalidraw);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load Excalidraw:', err);
        setError('Failed to load drawing canvas');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    console.log('ExcalidrawWrapper received elements:', elements);
    console.log('ExcalidrawWrapper received appState:', appState);
  }, [elements, appState]);

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" />
        <p className="mt-4 text-gray-600">Loading drawing canvas...</p>
      </div>
    );
  }

  if (error || !Excalidraw) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-gray-50">
        <div className="text-red-600 mb-4">⚠️</div>
        <p className="text-gray-600 mb-4">{error || 'Failed to load drawing canvas'}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Reload Page
        </button>
      </div>
    );
  }

  try {
    return (
      <div className="h-full w-full">
        <Excalidraw
          initialData={{
            elements: elements || [],
            appState: {
              viewBackgroundColor: '#ffffff',
              ...appState
            },
          }}
          UIOptions={{
            canvasActions: {
              loadScene: false,
              saveAsImage: true,
            },
          }}
        />
      </div>
    );
  } catch (renderError) {
    console.error('Excalidraw render error:', renderError);
    return (
      <div className="h-full flex flex-col items-center justify-center bg-gray-50">
        <div className="text-red-600 mb-4">⚠️</div>
        <p className="text-gray-600 mb-4">Failed to render diagram</p>
        <button 
          onClick={() => window.location.reload()} 
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    );
  }
}