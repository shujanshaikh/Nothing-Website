import React from 'react'
import { features } from '../data'

const Features: React.FC = () => {
  return (
    <div className="features">
      {features.map((feature, index) => (
        <div key={index} className="feature">
          <img src={feature.icon} alt="" className="featureIcon" />
          <span className="featureTitle">{feature.title}</span>
          <span className="featureDesc">{feature.description}</span>
        </div>
      ))}
    </div>
  )
}

export default Features