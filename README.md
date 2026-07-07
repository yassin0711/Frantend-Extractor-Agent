# PDF Extractor Agent

A modern SaaS-style frontend for an AI-powered PDF extraction agent. Users upload two PDF documents, click **Extract JSON**, and watch a live progress/activity log while the backend (an AI agent) processes the files and returns structured JSON — which can then be previewed, copied, or downloaded.

The backend does not exist yet. The app ships with a fully mocked extraction pipeline (staged progress, logs, simulated errors) so the UI is usable end-to-end today, and is wired so a real backend can be dropped in later by flipping an environment variable.

## Features

- Drag-and-drop or click-to-browse upload for exactly two PDF files
- Client-side validation: file type, empty file, and 100 MB size limit, surfaced as inline alerts
- Replace or remove an uploaded file at any time
- Extract JSON button, disabled until both files are present
- Staged progress bar + chronological, auto-scrolling activity log (Uploading → Reading → Extracting → Generating → Completed)
- JSON preview with syntax highlighting, copy-to-clipboard, and download-as-file
- Friendly error handling for invalid files, missing files, backend failures, and network timeouts
- Dark mode by default, fully responsive (desktop / tablet / mobile)

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- shadcn/ui-style components (Radix primitives + class-variance-authority)
- React Dropzone
- TanStack Query
- Axios
- Lucide React icons

## Project Structure

```
src/
  components/
    layout/     Header, Footer
    upload/     UploadZone, FileCard, UploadCard, UploadSection
    progress/   ProgressCard, StatusBadge, LoadingOverlay
    logs/       LogsPanel
    json/       JsonViewer, CopyButton, DownloadButton
    ui/         Reusable shadcn-style primitives (Button, Card, Alert, Badge, Progress)
  hooks/        useExtractionAgent — the extraction state machine
  services/     api.ts (mock + real extract() calls), errors.ts
  types/        Shared TypeScript types
  utils/        File validation, byte formatting, JSON download/highlighting
  pages/        HomePage
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm (bundled with Node.js)

### Clone and install

```bash
git clone <your-repository-url>
cd extractor-agent
npm install
```

### Run in development

```bash
npm run dev
```

This starts the Vite dev server (default [http://localhost:5173](http://localhost:5173)) with hot module reloading.

### Build for production

```bash
npm run build
```

Type-checks the project and outputs a production build to `dist/`.

### Preview the production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Connecting a Real Backend

By default the app uses a mocked extraction pipeline (`src/services/api.ts`), so no backend is required to use the UI. When a real backend is available:

1. Create a `.env` file in the project root:

   ```env
   VITE_USE_MOCK_API=false
   VITE_API_BASE_URL=https://your-backend.example.com/api
   ```

2. The app will call `POST /extract` with `pdf1` and `pdf2` as multipart form data and expect a JSON object in the response — `extractReal()` in `src/services/api.ts` is already implemented for this contract.

### Testing error states in the mock

To exercise the error-handling UI without a real backend, name an uploaded file so it contains:

- `error` (e.g. `error.pdf`) — simulates an AI processing failure
- `timeout` (e.g. `timeout.pdf`) — simulates a network timeout

## License

Internal project — no license specified.
