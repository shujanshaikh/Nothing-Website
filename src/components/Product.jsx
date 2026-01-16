import React, { useState } from 'react'

const products = [
  {
    id: 1,
    title: "CMF by Nothing",
    price: "17,999",
    colors: [
      {
        code: "black",
        img: "./img/air.png",
      },
      {
        code: "darkblue",
        img: "./img/air2.png",
      },
    ],
  },
  {
    id: 2,
    title: "Phone (2)",
    price: 149,
    colors: [
      {
        code: "lightgray",
        img: "./img/jordan.png",
      },
      {
        code: "green",
        img: "./img/jordan2.png",
      },
    ],
  },
  {
    id: 3,
    title: "Ear (2)",
    price: 109,
    colors: [
      {
        code: "lightgray",
        img: "./img/blazer.png",
      },
      {
        code: "green",
        img: "./img/blazer2.png",
      },
    ],
  },
  {
    id: 4,
    title: "Power (45W)",
    price: 129,
    colors: [
      {
        code: "black",
        img: "./img/crater.png",
      },
      {
        code: "lightgray",
        img: "./img/crater2.png",
      },
    ],
  },
  {
    id: 5,
    title: "Cable (c-c)",
    price: 99,
    colors: [
      {
        code: "gray",
        img: "./img/hippie.png",
      },
      {
        code: "black",
        img: "./img/hippie2.png",
      },
    ],
  },
]

export const Product = () => {
  const [choosenProduct, setChoosenProduct] = useState(products[0])
  const [currentColorIndex, setCurrentColorIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState(null)
  const [showPayment, setShowPayment] = useState(false)

  const handleColorClick = (index) => {
    setCurrentColorIndex(index)
  }

  const handleSizeClick = (size) => {
    setSelectedSize(size)
  }

  const handleBuyClick = () => {
    setShowPayment(true)
  }

  const handleClosePayment = () => {
    setShowPayment(false)
  }

  return (
    <div className="product" id="product">
      <img src={choosenProduct.colors[currentColorIndex].img} alt="" className="productImg" />
      <div className="productDetails">
        <h1 className="productTitle">{choosenProduct.title}</h1>
        <h2 className="productPrice">${choosenProduct.price}</h2>
        <p className="productDesc">
          The CMF Phone (1) is powered by a MediaTek Dimensity 7300 chipset and a
          6.67-inch FHD, 120Hz AMOLED display. There's a 50MP Sony camera on the back, accompanied by a second
          depth sensor for portraits, and a 16MP front-facing camera.
        </p>
        <div className="colors">
          {choosenProduct.colors.map((color, index) => (
            <div
              key={index}
              className="color"
              style={{ backgroundColor: color.code }}
              onClick={() => handleColorClick(index)}
            ></div>
          ))}
        </div>
        <div className="sizes">
          <div
            className={`size ${selectedSize === 'S' ? 'selected' : ''}`}
            onClick={() => handleSizeClick('S')}
          >
            S
          </div>
          <div
            className={`size ${selectedSize === 'M' ? 'selected' : ''}`}
            onClick={() => handleSizeClick('M')}
          >
            M
          </div>
          <div
            className={`size ${selectedSize === 'L' ? 'selected' : ''}`}
            onClick={() => handleSizeClick('L')}
          >
            L
          </div>
          <div
            className={`size ${selectedSize === 'XL' ? 'selected' : ''}`}
            onClick={() => handleSizeClick('XL')}
          >
            XL
          </div>
        </div>
        <button className="productButton" onClick={handleBuyClick}>
          BUY NOW!
        </button>
      </div>
      {showPayment && (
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
            <img src="./img/visa.png" width="40" alt="" className="cardIcon" />
            <img src="./img/master.png" alt="" width="40" className="cardIcon" />
          </div>
          <input type="password" className="payInput" placeholder="Card Number" />
          <div className="cardInfo">
            <input type="text" placeholder="mm" className="payInput sm" />
            <input type="text" placeholder="yyyy" className="payInput sm" />
            <input type="text" placeholder="cvv" className="payInput sm" />
          </div>
          <button className="payButton">Checkout!</button>
          <span className="close" onClick={handleClosePayment}>
            X
          </span>
        </div>
      )}
    </div>
  )
}