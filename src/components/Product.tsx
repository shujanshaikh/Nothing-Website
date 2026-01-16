import React, { useState } from 'react'
import { Product } from '../types'
import { paymentMethods } from '../data'

interface ProductProps {
  product: Product
  onBuyClick: () => void
  isPaymentOpen: boolean
  onClosePayment: () => void
}

const Product: React.FC<ProductProps> = ({ 
  product, 
  onBuyClick, 
  isPaymentOpen, 
  onClosePayment 
}) => {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0)

  const handleColorClick = (index: number) => {
    setSelectedColorIndex(index)
  }

  const handleSizeClick = (index: number) => {
    // Size selection logic
  }

  return (
    <div className="product" id="product">
      <img 
        src={product.colors[selectedColorIndex].img} 
        alt="" 
        className="productImg" 
      />
      <div className="productDetails">
        <h1 className="productTitle">{product.title}</h1>
        <h2 className="productPrice">${product.price}</h2>
        <p className="productDesc">
          The CMF Phone (1) is powered by a MediaTek Dimensity 7300 chipset and a
          6.67-inch FHD, 120Hz AMOLED display. There's a 50MP Sony camera on the back, accompanied by a second
          depth sensor for portraits, and a 16MP front-facing camera.
        </p>
        <div className="colors">
          {product.colors.map((color, index) => (
            <div 
              key={index}
              className={`color ${selectedColorIndex === index ? 'selected' : ''}`}
              style={{ backgroundColor: color.code }}
              onClick={() => handleColorClick(index)}
            ></div>
          ))}
        </div>
        <div className="sizes">
          {['S', 'M', 'L', 'XL'].map((size, index) => (
            <div 
              key={index}
              className="size"
              onClick={() => handleSizeClick(index)}
            >
              {size}
            </div>
          ))}
        </div>
        <button className="productButton" onClick={onBuyClick}>
          BUY NOW!
        </button>
      </div>
      
      {isPaymentOpen && (
        <div className="payment">
          <h1 className="payTitle">Personal Information</h1>
          <label>Name and Surname</label>
          <input type="text" placeholder="Shujan Shaikh" className="payInput" />
          <label>Phone Number</label>
          <input type="text" placeholder="+1 234 5678" className="payInput" />
          <label>Address</label>
          <input type="text" placeholder="Elton St 21 22-145" className="payInput" />
          
          <h1 className="payTitle">Card Information</h1>
          <div className="cardIcons">
            {paymentMethods.map((method, index) => (
              <img key={index} src={method} width="40" alt="" className="cardIcon" />
            ))}
          </div>
          <input type="password" className="payInput" placeholder="Card Number" />
          <div className="cardInfo">
            <input type="text" placeholder="mm" className="payInput sm" />
            <input type="text" placeholder="yyyy" className="payInput sm" />
            <input type="text" placeholder="cvv" className="payInput sm" />
          </div>
          <button className="payButton">Checkout!</button>
          <span className="close" onClick={onClosePayment}>X</span>
        </div>
      )}
    </div>
  )
}

export default Product