# AI Graph Generator

Transform your ideas into beautiful diagrams using AI and Excalidraw.

## Features

- 🤖 **AI-Powered**: Uses Groq's powerful LLM to convert text descriptions into Mermaid diagrams
- ⚡ **Lightning Fast**: Generate professional diagrams in seconds
- 🎨 **Beautiful UI/UX**: Modern, responsive design with gradient backgrounds and smooth animations
- 📊 **Excalidraw Integration**: Get fully editable diagrams that you can modify and export
- 🔄 **Real-time Processing**: Convert Mermaid syntax to interactive Excalidraw elements

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Groq API Key**
   - Get your API key from [Groq Console](https://console.groq.com/keys)
   - Update `.env.local` with your key:
     ```
     GROQ_API_KEY=your_groq_api_key_here
     ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```

4. **Open Your Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. Enter a description of the graph or diagram you want to create
2. Click "Generate Diagram" 
3. Wait for the AI to process your description and generate a Mermaid diagram
4. View and edit your diagram in the interactive Excalidraw interface
5. Export your diagram as needed

## Examples

Try these example descriptions:

- "Create a flowchart showing the user registration process with steps for email validation, password creation, and account confirmation"
- "Show a simple organizational chart with CEO, managers, and employees"
- "Create a sequence diagram for a user login process"
- "Design a decision tree for choosing a programming language"

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **AI**: Groq Cloud (Llama 3 model)
- **Diagrams**: Mermaid → Excalidraw conversion
- **UI Components**: Custom components with Radix UI primitives

## Build for Production

```bash
npm run build
npm start
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

## License

MIT License
