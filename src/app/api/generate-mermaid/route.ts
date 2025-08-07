import { NextRequest, NextResponse } from 'next/server';
import { Groq } from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
});

export async function POST(request: NextRequest) {
  try {
    const { description } = await request.json();

    if (!description) {
      return NextResponse.json({ error: 'Description is required' }, { status: 400 });
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: 'Groq API key is not configured' }, { status: 500 });
    }

    const prompt = `Convert the following description into a Mermaid diagram syntax. Only return the Mermaid code, no explanations or additional text.

Description: ${description}

Rules:
- Use appropriate Mermaid diagram type (flowchart, sequence, class, etc.)
- Keep it clean and readable
- Use proper Mermaid syntax
- For flowcharts, use TD (top-down) direction unless specified otherwise
- Make node names descriptive but concise

Return only the Mermaid code:`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama3-70b-8192',
      temperature: 0.1,
      max_tokens: 1000,
    });

    const mermaidCode = completion.choices[0]?.message?.content;

    if (!mermaidCode) {
      return NextResponse.json({ error: 'Failed to generate Mermaid code' }, { status: 500 });
    }

    return NextResponse.json({ mermaidCode: mermaidCode.trim() });
  } catch (error) {
    console.error('Error generating Mermaid code:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}