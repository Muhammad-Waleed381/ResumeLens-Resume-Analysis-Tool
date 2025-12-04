# ResumeLens 📄✨

ResumeLens is an intelligent, AI-powered resume analyzer designed to help job seekers optimize their resumes for specific job descriptions. Built with Next.js and LangChain, it uses local embeddings and the Groq LLM to provide instant, actionable feedback.

## Features 🚀

-   **AI-Powered Analysis**: Uses the Groq LLM (`llama-3.3-70b-versatile`) to analyze resumes against job descriptions.
-   **RAG Pipeline**: Implements Retrieval-Augmented Generation using `@langchain/community` and local HuggingFace embeddings.
-   **Paperfolio Theme**: A stunning, high-contrast "Neo-Brutalist" UI with cream backgrounds, hard shadows, and bold typography.
-   **Interview Prep**: Automatically generates 3-5 tailored interview questions based on your resume and the job role.
-   **Instant Feedback**: Provides a match score, strengths, missing skills, and specific recommendations.

## Tech Stack 🛠️

-   **Framework**: Next.js 15 (App Router)
-   **Styling**: Tailwind CSS v4, Framer Motion
-   **AI/LLM**: LangChain.js, Groq SDK
-   **Embeddings**: `@huggingface/transformers` (Local)
-   **PDF Parsing**: `pdf-parse`

## Getting Started 🏁

### Prerequisites

-   Node.js 18+ installed.
-   A Groq API Key (Get one at [console.groq.com](https://console.groq.com)).

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/resumelens.git
    cd resumelens
    ```

2.  Install dependencies:
    ```bash
    npm install --legacy-peer-deps
    ```

3.  Set up environment variables:
    -   Copy `.env.example` to `.env.local`:
        ```bash
        cp .env.example .env.local
        ```
    -   Add your Groq API key to `.env.local`.

4.  Run the development server:
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables 🔐

| Variable | Description |
| :--- | :--- |
| `GROQ_API_KEY` | Your API key from Groq for LLM access. |

## License 📄

MIT
