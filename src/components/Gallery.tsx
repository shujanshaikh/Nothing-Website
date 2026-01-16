import React from 'react'
import { galleryItems } from '../data'

const Gallery: React.FC = () => {
  return (
    <div className="gallery">
      {galleryItems.map((item, index) => (
        <div key={index} className="galleryItem">
          {index === 1 ? (
            <>
              <img src={item.image} alt="" className="galleryImg" />
              <h1 className="galleryTitle">{item.title}</h1>
            </>
          ) : (
            <>
              <h1 className="galleryTitle">{item.title}</h1>
              <img src={item.image} alt="" className="galleryImg" />
            </>
          )}
        </div>
      ))}
    </div>
  )
}

export default Gallery