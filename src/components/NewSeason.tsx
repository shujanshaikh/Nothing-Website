import React from 'react'
import { newSeasonItems } from '../data'

const NewSeason: React.FC = () => {
  return (
    <div className="newSeason">
      {newSeasonItems.map((item, index) => (
        <div key={index} className="nsItem">
          {item.image && (
            <img src={item.image} alt="" className="nsImg" />
          )}
          {item.title && (
            <h1 className="nsTitle">{item.title}</h1>
          )}
          {item.buttonText && (
            <a href="#nav">
              <button className="nsButton">{item.buttonText}</button>
            </a>
          )}
        </div>
      ))}
    </div>
  )
}

export default NewSeason