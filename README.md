# AI Docs Search Frontend

A modern Next.js 15 frontend application that integrates with a RAG (Retrieval-Augmented Generation) backend using pgvector, Gemini embeddings, and RabbitMQ queue-based crawl jobs.

## Features

### 🤖 Employee Chat Interface
- **Real-time Q&A**: Ask questions about your documents and get AI-powered answers
- **Source Attribution**: View sources for each AI response with clickable links
- **Responsive Design**: Mobile-friendly chat interface with smooth animations
- **Conversation History**: Maintains chat state during the session

### 🔧 Admin Dashboard
- **Document Upload**: Upload JSON documents directly or paste JSON data
- **Web Crawling**: Configure and start crawl jobs with Algolia integration
- **Job Monitoring**: Real-time progress tracking for crawl jobs
- **Status Management**: View job completion status and error handling

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Axios** for API calls
- **React Hot Toast** for notifications
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm
- Backend API running (see backend setup)

### Installation

1. **Clone and install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file in the root directory:
   ```bash
   NEXT_PUBLIC_API_URL=http://localhost:3001
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## API Integration

The frontend integrates with the following backend endpoints:

### Chat API
- `POST /ask` - Submit questions and receive AI responses with sources

### Admin APIs
- `POST /ingest` - Upload JSON documents for processing
- `POST /admin/crawl` - Start new crawl jobs
- `GET /jobs/:jobId` - Get job status and progress

## Project Structure

```
frontend/
├── app/
│   ├── page.tsx              # Main chat interface
│   ├── admin/
│   │   └── page.tsx          # Admin dashboard
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── ChatWindow.tsx        # Chat container component
│   ├── ChatMessage.tsx       # Individual message component
│   ├── SourceLinks.tsx       # Source links display
│   ├── AdminUploadForm.tsx   # Document upload form
│   ├── AdminCrawlForm.tsx    # Crawl job configuration
│   └── JobStatus.tsx         # Job progress tracking
├── services/
│   └── api.ts                # API service layer
├── types/
│   └── index.ts              # TypeScript type definitions
└── package.json
```

## Usage

### Chat Interface (`/`)
1. Enter your question in the input field
2. Press Enter or click Send
3. View AI response with source links
4. Continue the conversation

### Admin Dashboard (`/admin`)
1. **Upload Documents:**
   - Drag & drop JSON files or paste JSON data
   - Documents should follow the format: `[{id, title, content, url, metadata}]`

2. **Start Crawl Jobs:**
   - Enter base URL to crawl
   - Provide Algolia credentials (App ID, API Key)
   - Set index name for document storage
   - Optionally add webhook URL for notifications

3. **Monitor Progress:**
   - View real-time job status
   - Track documents processed and chunks inserted
   - Get completion notifications

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:3001` |

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

- TypeScript for type safety
- Tailwind CSS for styling
- ESLint for code quality
- Prettier for code formatting (recommended)

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables
4. Deploy

### Other Platforms
1. Run `npm run build`
2. Deploy the `.next` folder
3. Set environment variables

## Backend Requirements

This frontend requires a backend API with the following endpoints:

- **RAG Endpoints:**
  - `POST /ask` - Question answering with sources
  - `POST /ingest` - Document ingestion
  - `POST /admin/crawl` - Crawl job management
  - `GET /jobs/:jobId` - Job status tracking

- **Expected Response Formats:**
  - Ask responses include `answer`, `sources[]`, `query`
  - Sources include `id`, `title`, `url`
  - Job status includes progress tracking and completion status

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
