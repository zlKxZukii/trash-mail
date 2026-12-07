import { useEffect, useState } from 'react'
import './App.css'
import Button from './components/Button.tsx';

interface Thing {
  address: string;
  expiresInMinutes: number;
}

function App() {
  const [thing, setThing] = useState<Thing | null>(null);

  useEffect(() => {
    async function getData() {
      try {
        const res = await fetch('/api/test', {
          method: 'POST',
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            prefix: 'test',
            ttlMinutes: 22
          })
        })
        const data = await res.json()
        setThing(data)
      } catch (error) {
        console.log(error)
      }
    }
    getData()
  }, [])

  return (
    <div className="h-screen bg-black text-white">
      <Button />
      <div className="text-white bg-black h-1/2">{thing?.address}</div>
      <div className="text-white bg-black h-1/2">{thing?.expiresInMinutes}</div>
    </div>
  )
}

export default App