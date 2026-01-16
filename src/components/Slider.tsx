import React from 'react'

interface SliderProps {
  currentProductIndex: number
}

const Slider: React.FC<SliderProps> = ({ currentProductIndex }) => {
  const sliderItems = [
    {
      img: "/img/air.png",
      title: "",
      price: "",
      description: ""
    },
    {
      img: "/img/jordan.png", 
      title: "Phone (2)\\nNEW\\nPhone",
      price: "",
      description: ""
    },
    {
      img: "/img/blazer.png",
      title: "Ear (2)\\nNEW\\nBuds", 
      price: "",
      description: ""
    },
    {
      img: "/img/crater.png",
      title: "",
      price: "$129",
      description: ""
    },
    {
      img: "/img/hippie.png",
      title: "",
      price: "$99", 
      description: ""
    }
  ]

  return (
    <div className="slider">
      <div 
        className="sliderWrapper"
        style={{ transform: `translateX(${-100 * currentProductIndex}vw)` }}
      >
        {sliderItems.map((item, index) => (
          <div key={index} className="sliderItem">
            <img src={item.img} alt="" className="sliderImg" />
            <div className="sliderBg"></div>
            
            {item.title && (
              <h1 className="sliderTitle">{item.title}</h1>
            )}
            
            {item.price && (
              <h2 className="sliderPrice">{item.price}</h2>
            )}
            
            <a href="#product">
              {item.description}
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Slider