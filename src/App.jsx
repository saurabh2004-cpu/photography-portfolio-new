import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Services from './components/Services'
import MyGearsSection from './components/MyGearsSection'
import ContactSection from './components/ContactSection'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Services />
      <MyGearsSection />
      <ContactSection />
    </>
  )
}

export default App
