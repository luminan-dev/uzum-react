import { useState } from 'react'
import './App.css'
import { Header } from './layouts/Header'
import { Home } from './pages/Home'
import { Footer } from './layouts/Footer'

function App() {

  return (
    <div className='wrapper'>
      <Header />
      <Home />
      <Footer />
    </div>
  )
}

export default App
