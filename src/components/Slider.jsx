import React from 'react'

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

export const Slider = ({ currentIndex, onMenuItemClick }) => {
  return (
    <div className="slider">
      <div className="sliderWrapper" style={{ transform: `translateX(${-100 * currentIndex}vw)` }}>
        <div className="sliderItem">
          <img src="./img/air.png" alt="" className="sliderImg" />
          <div className="sliderBg"></div>
        </div>
        <div className="sliderItem">
          <img src="./img/jordan.png" alt="" className="sliderImg" />
          <div className="sliderBg"></div>
          <h1 className="sliderTitle">Phone (2)</br> NEW</br> Phone</h1>
        </div>
        <div className="sliderItem">
          <img src="./img/blazer.png" alt="" className="sliderImg" />
          <div className="sliderBg"></div>
          <h1 className="sliderTitle">Ear (2)</br> NEW</br> Buds</h1>
        </div>
        <div className="sliderItem">
          <img src="./img/crater.png" alt="" className="sliderImg" />
          <div className="sliderBg"></div>
          <h2 className="sliderPrice">$129</h2>
        </div>
        <div className="sliderItem">
          <img src="./img/hippie.png" alt="" className="sliderImg" />
          <div className="sliderBg"></div>
          <h2 className="sliderPrice">$99</h2>
        </div>
      </div>
    </div>
  )
}