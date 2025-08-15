# Elyx Insights – AI-Powered Health Journey Visualization

This is a Next.js application built with Firebase Studio that provides a platform to visualize a member's health journey. It uses AI to generate conversations and summarize decision rationales.

## Features

- **Health Journey Visualization**: Interactive timeline of health events, current status, and metrics.
- **AI-Generated Communication**: View realistic, WhatsApp-style conversations between members and the health team.
- **Traceable Decision Rationale**: Understand the "why" behind each health decision with AI-powered summaries.
- **Metrics Dashboard**: Track internal metrics like doctor and coach hours.
- **Advanced Filtering**: Filter the health journey by date, intervention type, or team member.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-folder>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Variables:**
    This project uses Genkit for AI features. You will need to set up a `.env` file for your AI provider credentials. Create a `.env.local` file in the root of the project from the example below:

    ```
    # Example for Google AI
    GOOGLE_API_KEY="your-google-api-key"
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

    The application will be available at [http://localhost:9002](http://localhost:9002).

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Recharts
- **AI**: Google Gemini via Genkit
- **Deployment**: Firebase App Hosting

## Project Structure

- `src/app/`: Main application pages using Next.js App Router.
  - `/`: Dashboard
  - `/communications`: Communication Log
  - `/decisions`: Decision Rationale
  - `/metrics`: Internal Metrics
- `src/components/`: Reusable React components.
- `src/lib/`: Utility functions, type definitions, and mock data.
- `src/ai/`: Genkit AI flows for conversation generation and summarization.
