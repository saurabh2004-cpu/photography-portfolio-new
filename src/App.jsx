import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Services from './components/Services'
import MyGearsSection from './components/MyGearsSection'
import ContactSection from './components/ContactSection'
import Header from './components/Header'
import Featured from './components/Featured'
import MyGear from './components/MyGear'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Featured />
      <MyGear />
      <Services />
      <MyGearsSection />
      <ContactSection />
    </>
  )
}

export default App
