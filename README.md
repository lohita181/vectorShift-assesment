# Pipeline Builder

A web-based node editor for building and analyzing execution pipelines. Built with React (ReactFlow) on the frontend and FastAPI on the backend.

## Project Structure

```text
vectorshift/
├── backend/            # FastAPI backend application
│   └── main.py         # App entrypoint and DAG analysis logic
└── frontend/           # React frontend application
    ├── public/         # Static assets
    └── src/            # Source code (nodes, state store, UI components)
```

## Features

- **Node Abstraction**: Reusable `BaseNode` layout that handles visual styling, header controls, and dynamic input/output handles.
- **9 Node Types**: Input, LLM, Output, Text, Webhook, Filter, Merge, Database, and Transform.
- **Dynamic Text Variables**: Text nodes parse `{{variable}}` syntax to dynamically generate input connection handles.
- **DAG Validation**: The frontend submits the pipeline topology as JSON to the backend. The backend runs cycle detection (DFS recursion stack) to verify if the graph is a Directed Acyclic Graph (DAG) and returns node/edge counts.
- **Interactive Deletion**: Direct deletion support for nodes (via header button) and edges (via hover-over deletion handle).
- **Custom Theme**: Sleek dark-mode theme utilizing CSS variables.

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- Python 3.8+

### Running the Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   pip install fastapi uvicorn
   ```
3. Run the development server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   The backend API will be available at `http://localhost:8000`.

### Running the Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
   The application will open automatically at `http://localhost:3000`.
