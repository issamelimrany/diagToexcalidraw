// Simple test script to verify the API works
const testDescription = "flowchart showing how a packet travels through the web";

async function testAPI() {
  try {
    console.log('Testing API with description:', testDescription);
    
    const response = await fetch('http://localhost:3002/api/generate-mermaid', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ description: testDescription }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to generate diagram');
    }

    const { mermaidCode } = await response.json();
    console.log('Generated Mermaid code:', mermaidCode);
    
    // Test the conversion function
    const { convertMermaidToExcalidraw } = await import('./src/lib/mermaid-to-excalidraw.ts');
    const { elements, appState } = await convertMermaidToExcalidraw(mermaidCode);
    
    console.log('Generated elements:', elements.length);
    console.log('First element:', elements[0]);
    console.log('App state:', appState);
    
    console.log('✅ API test successful!');
  } catch (error) {
    console.error('❌ API test failed:', error.message);
  }
}

testAPI();