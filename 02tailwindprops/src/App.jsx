import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './Components/Card'

function App() {
  const [count, setCount] = useState(0)
  const places = [
    {
      name: "Black Sand Beach",
      place: "Varkala",
      year: 2025,
      src: "https://img.freepik.com/free-photo/awesome-sandy-beach_1203-1719.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
      name: "Hello Beach",
      place: "Goa",
      year: 2026,
      src: "https://t3.ftcdn.net/jpg/00/64/16/84/360_F_64168411_KE6FpZ0VhLElbPn7f6eztY7WmbvhpMWz.jpg"
    }
  ]
  return (
    <>
      <h1 className='text-3xl bg-green-500 p-3 rounded-md'>Vite with Tailwind</h1>
      <Card data={places} />
    </>
  )
}

export default App
