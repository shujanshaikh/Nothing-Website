import React, { useState } from 'react'
import { products } from './data'
import Header from './components/Header'
import Slider from './components/Slider'
import Features from './components/Features'
import Product from './components/Product'
import Gallery from './components/Gallery'
import NewSeason from './components/NewSeason'
import Footer from './components/Footer'

const App: React.FC = () => {
  const [currentProductIndex, setCurrentProductIndex] = useState(0)
  const [isPaymentOpen, setIsPaymentOpen] = useState(false)

  const handleNavClick = (index: number) => {
    setCurrentProductIndex(index)
  }

  const handleBuyClick = () => {
    setIsPaymentOpen(true)
  }

  const handleClosePayment = () => {
    setIsPaymentOpen(false)
  }

  return (
    <div className="App">
      <Header 
        onNavClick={handleNavClick}
        currentProductIndex={currentProductIndex}
      />
      <Slider 
        currentProductIndex={currentProductIndex}
      />
      <Features />
      <Product 
        product={products[currentProductIndex]}
        onBuyClick={handleBuyClick}
        isPaymentOpen={isPaymentOpen}
        onClosePayment={handleClosePayment}
      />
      <Gallery />
      <NewSeason />
      <Footer />
    </div>
  )
}

export default App