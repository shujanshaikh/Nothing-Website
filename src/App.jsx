import React, { useState } from 'react'
import './App.css'
import { Slider } from './components/Slider'
import { Features } from './components/Features'
import { Product } from './components/Product'
import { Gallery } from './components/Gallery'
import { NewSeason } from './components/NewSeason'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'

function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)

  const handleMenuItemClick = (index) => {
    setCurrentSlideIndex(index)
  }

  return (
    <div className="App">
      <Navbar onMenuItemClick={handleMenuItemClick} />
      <Slider currentIndex={currentSlideIndex} onMenuItemClick={handleMenuItemClick} />
      <Features />
      <Product />
      <Gallery />
      <NewSeason />
      <Footer />
    </div>
  )
}

export default App