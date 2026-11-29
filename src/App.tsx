import { useEffect, useState } from 'react'
import './App.css'

type greeting = {
  title: string
}

function useGreeting() {
  const [title, setTitle] = useState("Loading...");

  useEffect(() => {
    const endpointPath = "/api/greeting";
    const errorMsg = "Could not load the greeting.";
    const fetchGreeting = async (): Promise<void> => {
      try {
        const response = await fetch(endpointPath);

        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }

        const data: greeting = await response.json();
        setTitle(data.title);
      } catch (error) {
        setTitle(errorMsg);
        console.error(error)
      }
    };

    fetchGreeting()
  }, [])
  return title

}


function App() {
  const title = useGreeting()

  return (
    <div id="center">
      <h1>{title}</h1>
    </div>
  )
}

export default App
