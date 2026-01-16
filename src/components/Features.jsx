import React from 'react'

export const Features = () => {
  return (
    <div className="features">
      <div className="feature">
        <img src="./img/shipping.png" alt="" className="featureIcon" />
        <span className="featureTitle">FREE SHIPPING</span>
        <span className="featureDesc">Free worldwide shipping on all orders.</span>
      </div>
      <div className="feature">
        <img className="featureIcon" src="./img/return.png" alt="" />
        <span className="featureTitle">7 DAYS RETURN</span>
        <span className="featureDesc">7 days return policy.</span>
      </div>
      <div className="feature">
        <img className="featureIcon" src="./img/gift.png" alt="" />
        <span className="featureTitle">GIFT CARDS</span>
        <span className="featureDesc">Buy gift cards and use coupons for instant discounts</span>
      </div>
      <div className="feature">
        <img className="featureIcon" src="./img/contact.png" alt="" />
        <span className="featureTitle">CONTACT US!</span>
        <span className="featureDesc">24/7 available.</span>
      </div>
    </div>
  )
}