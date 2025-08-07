export async function convertMermaidToExcalidraw(mermaidCode: string): Promise<{
  elements: any[];
  appState: any;
}> {
  try {
    console.log('Converting Mermaid code:', mermaidCode);
    
    // Simple parsing to extract basic structure
    const nodes = parseMermaidNodes(mermaidCode);
    const edges = parseMermaidEdges(mermaidCode);
    
    console.log('Parsed nodes:', nodes);
    console.log('Parsed edges:', edges);
    
    // Create basic Excalidraw elements
    const elements: any[] = [];
    let elementId = 1;

    // Calculate better positioning based on flow structure
    const nodePositions = calculateFlowLayout(nodes, edges);
    
    // First pass: Create rectangles and text for each node
    const rectangles: any[] = [];
    const texts: any[] = [];
    
    nodes.forEach((node, index) => {
      const position = nodePositions[node.id] || { x: 100 + index * 250, y: 100 };
      const x = position.x;
      const y = position.y;
      
      // Create rectangle
      const rectId = `rect-${elementId++}`;
      const rect = {
        id: rectId,
        type: 'rectangle',
        x: x,
        y: y,
        width: 180,
        height: 80,
        angle: 0,
        strokeColor: '#1971c2',
        backgroundColor: '#a5d8ff',
        fillStyle: 'solid',
        strokeWidth: 2,
        strokeStyle: 'solid',
        roughness: 1,
        opacity: 100,
        groupIds: [],
        frameId: null,
        roundness: { type: 3 },
        seed: Math.floor(Math.random() * 100000),
        versionNonce: Math.floor(Math.random() * 100000),
        isDeleted: false,
        boundElements: [],
        updated: Date.now(),
        link: null,
        locked: false
      };
      rectangles.push(rect);

      // Create text
      const textId = `text-${elementId++}`;
      const text = {
        id: textId,
        type: 'text',
        x: x + 20,
        y: y + 30,
        width: 140,
        height: 25,
        angle: 0,
        strokeColor: '#1e1e1e',
        backgroundColor: 'transparent',
        fillStyle: 'solid',
        strokeWidth: 1,
        strokeStyle: 'solid',
        roughness: 1,
        opacity: 100,
        groupIds: [],
        frameId: null,
        roundness: null,
        seed: Math.floor(Math.random() * 100000),
        versionNonce: Math.floor(Math.random() * 100000),
        isDeleted: false,
        boundElements: null,
        updated: Date.now(),
        link: null,
        locked: false,
        text: node.label,
        fontSize: 16,
        fontFamily: 1,
        textAlign: 'center',
        verticalAlign: 'middle',
        containerId: null,
        originalText: node.label,
        lineHeight: 1.25
      };
      texts.push(text);
    });

    // Create a mapping from node ID to rectangle element ID for binding
    const nodeToRectMap: Record<string, string> = {};
    nodes.forEach((node, index) => {
      nodeToRectMap[node.id] = rectangles[index].id;
    });

    // Create arrows for connections
    edges.forEach((edge) => {
      const startNode = nodes.find(n => n.id === edge.from);
      const endNode = nodes.find(n => n.id === edge.to);
      
      if (startNode && endNode) {
        const startPos = nodePositions[startNode.id];
        const endPos = nodePositions[endNode.id];
        const startRectId = nodeToRectMap[startNode.id];
        const endRectId = nodeToRectMap[endNode.id];
        
        // Calculate connection points based on relative positions
        let startX, startY, endX, endY;
        
        if (endPos.x > startPos.x) {
          // End node is to the right - connect from right edge of start to left edge of end
          startX = startPos.x + 180; // right edge of start node
          startY = startPos.y + 40;  // middle of start node
          endX = endPos.x;           // left edge of end node
          endY = endPos.y + 40;      // middle of end node
        } else if (endPos.x < startPos.x) {
          // End node is to the left - connect from left edge of start to right edge of end
          startX = startPos.x;       // left edge of start node
          startY = startPos.y + 40;  // middle of start node
          endX = endPos.x + 180;     // right edge of end node
          endY = endPos.y + 40;      // middle of end node
        } else {
          // Same x position - connect vertically
          startX = startPos.x + 90;  // center of start node
          startY = startPos.y + (endPos.y > startPos.y ? 80 : 0); // bottom or top
          endX = endPos.x + 90;      // center of end node
          endY = endPos.y + (endPos.y > startPos.y ? 0 : 80);     // top or bottom
        }

        const arrow = {
          id: `arrow-${elementId++}`,
          type: 'arrow',
          x: startX,
          y: startY,
          width: endX - startX,
          height: endY - startY,
          angle: 0,
          strokeColor: '#1971c2',
          backgroundColor: 'transparent',
          fillStyle: 'solid',
          strokeWidth: 2,
          strokeStyle: 'solid',
          roughness: 1,
          opacity: 100,
          groupIds: [],
          frameId: null,
          roundness: { type: 2 },
          seed: Math.floor(Math.random() * 100000),
          versionNonce: Math.floor(Math.random() * 100000),
          isDeleted: false,
          boundElements: null,
          updated: Date.now(),
          link: null,
          locked: false,
          points: [[0, 0], [endX - startX, endY - startY]],
          lastCommittedPoint: null,
          startBinding: {
            elementId: startRectId,
            focus: 0,
            gap: 1
          },
          endBinding: {
            elementId: endRectId,
            focus: 0,
            gap: 1
          },
          startArrowhead: null,
          endArrowhead: 'arrow'
        };

        // Add arrow to the connected rectangles' boundElements
        const startRect = rectangles.find(r => r.id === startRectId);
        const endRect = rectangles.find(r => r.id === endRectId);
        
        if (startRect && endRect) {
          startRect.boundElements.push({ id: arrow.id, type: 'arrow' });
          endRect.boundElements.push({ id: arrow.id, type: 'arrow' });
        }
        
        elements.push(arrow);
      }
    });

    // Add all rectangles and texts to elements
    elements.push(...rectangles, ...texts);

    console.log('Generated elements:', elements);

    return {
      elements,
      appState: {
        viewBackgroundColor: '#ffffff',
        currentItemStrokeColor: '#1971c2',
        currentItemBackgroundColor: '#a5d8ff',
        gridSize: null,
        colorPalette: {}
      }
    };
  } catch (error) {
    console.error('Error converting Mermaid to Excalidraw:', error);
    
    // Return a simple fallback diagram
    return {
      elements: [
        {
          id: 'fallback-rect',
          type: 'rectangle',
          x: 100,
          y: 100,
          width: 200,
          height: 80,
          angle: 0,
          strokeColor: '#1971c2',
          backgroundColor: '#a5d8ff',
          fillStyle: 'solid',
          strokeWidth: 2,
          strokeStyle: 'solid',
          roughness: 1,
          opacity: 100,
          groupIds: [],
          frameId: null,
          roundness: { type: 3 },
          seed: 12345,
          versionNonce: 67890,
          isDeleted: false,
          boundElements: [],
          updated: Date.now(),
          link: null,
          locked: false
        },
        {
          id: 'fallback-text',
          type: 'text',
          x: 120,
          y: 130,
          width: 160,
          height: 25,
          angle: 0,
          strokeColor: '#1e1e1e',
          backgroundColor: 'transparent',
          fillStyle: 'solid',
          strokeWidth: 1,
          strokeStyle: 'solid',
          roughness: 1,
          opacity: 100,
          groupIds: [],
          frameId: null,
          roundness: null,
          seed: 54321,
          versionNonce: 98765,
          isDeleted: false,
          boundElements: null,
          updated: Date.now(),
          link: null,
          locked: false,
          text: 'Generated Diagram',
          fontSize: 16,
          fontFamily: 1,
          textAlign: 'center',
          verticalAlign: 'middle',
          containerId: null,
          originalText: 'Generated Diagram',
          lineHeight: 1.25
        }
      ],
      appState: {
        viewBackgroundColor: '#ffffff'
      }
    };
  }
}

interface Node {
  id: string;
  label: string;
}

interface Edge {
  from: string;
  to: string;
}

interface Position {
  x: number;
  y: number;
}

function calculateFlowLayout(nodes: Node[], edges: Edge[]): Record<string, Position> {
  const positions: Record<string, Position> = {};
  
  // Simple fallback to prevent memory issues - use a basic flow layout
  const nodeSpacing = 250;
  const layerSpacing = 150;
  const startX = 100;
  const startY = 100;
  
  // For simple cases, just arrange nodes in a flow
  if (nodes.length <= 6) {
    // Try to detect a simple linear flow
    const incomingCount: Record<string, number> = {};
    nodes.forEach(node => incomingCount[node.id] = 0);
    edges.forEach(edge => incomingCount[edge.to] = (incomingCount[edge.to] || 0) + 1);
    
    // Find potential start node (no incoming edges)
    let startNode = nodes.find(node => incomingCount[node.id] === 0);
    if (!startNode) startNode = nodes[0];
    
    // Try to build a simple path from the start node
    const visited = new Set<string>();
    const orderedNodes: string[] = [];
    let currentNode = startNode.id;
    
    while (currentNode && !visited.has(currentNode) && orderedNodes.length < nodes.length) {
      visited.add(currentNode);
      orderedNodes.push(currentNode);
      
      // Find next node in the flow
      const nextEdge = edges.find(edge => edge.from === currentNode && !visited.has(edge.to));
      currentNode = nextEdge?.to || '';
    }
    
    // Add any remaining nodes
    nodes.forEach(node => {
      if (!orderedNodes.includes(node.id)) {
        orderedNodes.push(node.id);
      }
    });
    
    // Position nodes in a flow layout
    orderedNodes.forEach((nodeId, index) => {
      positions[nodeId] = {
        x: startX + (index % 3) * nodeSpacing,
        y: startY + Math.floor(index / 3) * layerSpacing
      };
    });
  } else {
    // For larger graphs, just use a simple grid
    nodes.forEach((node, index) => {
      positions[node.id] = {
        x: startX + (index % 4) * nodeSpacing,
        y: startY + Math.floor(index / 4) * layerSpacing
      };
    });
  }
  
  return positions;
}

function parseMermaidNodes(mermaidCode: string): Node[] {
  const nodes: Node[] = [];
  const lines = mermaidCode.split('\n').filter(line => line.trim() !== '');
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    
    // Skip diagram type declaration and empty lines
    if (trimmedLine.startsWith('graph') || 
        trimmedLine.startsWith('flowchart') || 
        trimmedLine.startsWith('sequenceDiagram') || 
        trimmedLine.startsWith('classDiagram') ||
        trimmedLine === '') {
      continue;
    }
    
    // Look for node definitions like "A[Start]" or "B[Process]"
    const nodeMatch = trimmedLine.match(/^(\w+)\[(.*?)\]/);
    if (nodeMatch) {
      const [, id, label] = nodeMatch;
      if (!nodes.find(n => n.id === id)) {
        nodes.push({ id, label });
      }
    }
    
    // Look for arrow connections and extract nodes
    if (trimmedLine.includes('-->') || trimmedLine.includes('->') || trimmedLine.includes('-->>')) {
      // Remove arrow labels first (like |Send Request|)
      const cleanLine = trimmedLine.replace(/\|[^|]*\|/g, '');
      const parts = cleanLine.split(/-->>|--?>|->/).map(p => p.trim());
      if (parts.length >= 2) {
        // Extract node IDs from parts like "A[Start]" -> "A"
        parts.forEach(part => {
          const nodeId = part.match(/^(\w+)/)?.[1];
          const nodeLabel = part.match(/\[(.*?)\]/)?.[1] || nodeId;
          if (nodeId && !nodes.find(n => n.id === nodeId)) {
            nodes.push({ id: nodeId, label: nodeLabel || nodeId });
          }
        });
      }
    }
  }
  
  // If no nodes found, create some default ones
  if (nodes.length === 0) {
    nodes.push(
      { id: 'start', label: 'Start' },
      { id: 'process', label: 'Process' },
      { id: 'end', label: 'End' }
    );
  }
  
  return nodes;
}

function parseMermaidEdges(mermaidCode: string): Edge[] {
  const edges: Edge[] = [];
  const lines = mermaidCode.split('\n').filter(line => line.trim() !== '');
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    
    // Look for arrow connections
    if (trimmedLine.includes('-->') || trimmedLine.includes('->') || trimmedLine.includes('-->>')) {
      // Remove arrow labels first (like |Send Request|)
      const cleanLine = trimmedLine.replace(/\|[^|]*\|/g, '');
      // Also handle the pattern where there's a ">" at the end like "Client -->> Router"
      const arrowPattern = /(\w+)(?:\[.*?\])?\s*(?:-->>|-->|->)\s*>?\s*(\w+)(?:\[.*?\])?/g;
      const matches = [...cleanLine.matchAll(arrowPattern)];
      
      matches.forEach(match => {
        const fromId = match[1];
        const toId = match[2];
        if (fromId && toId) {
          edges.push({ from: fromId, to: toId });
        }
      });
    }
  }
  
  // If no edges found, create some default ones
  if (edges.length === 0) {
    edges.push(
      { from: 'start', to: 'process' },
      { from: 'process', to: 'end' }
    );
  }
  
  return edges;
}