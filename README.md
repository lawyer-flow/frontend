# Lawyer Flow Frontend

This React and TypeScript frontend displays a greeting from the Lawyer Flow API.

## Prerequisites

- Clone the frontend and backend repositories as sibling directories in WSL.
- Create the `lawyer-flow-frontend` Conda environment with Node.js 22.12 or later in the Node 22 series and npm.
- Create the `lawyer-flow-backend` Conda environment with Python 3.12 and pip.

## Run locally

Start FastAPI in one WSL terminal:

```bash
cd ~/dev/lawyer-flow/backend
conda activate lawyer-flow-backend
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

The API listens on port `8000`. Open [the greeting endpoint](http://127.0.0.1:8000/api/greeting) to check that it returns `{"title":"Hello World"}`.

Start Vite in a second WSL terminal:

```bash
cd ~/dev/lawyer-flow/frontend
conda activate lawyer-flow-frontend
npm ci
npm run dev
```

Open the **Local** URL printed by Vite, normally [http://localhost:5173](http://localhost:5173). If that port is taken, use the port shown in the terminal. The page should display **Hello World** as its heading. Vite forwards `/api/greeting` to FastAPI during development.

Press `Ctrl+C` in each terminal to stop its server.
