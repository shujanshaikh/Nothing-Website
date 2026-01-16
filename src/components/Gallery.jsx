import React from 'react'

export const Gallery = () => {
  return (
    <div className="gallery">
      <div className="galleryItem">
        <h1 className="galleryTitle">Adaptive Brilliance in every beat</h1>
        <img
          src="https://www.lowyat.net/wp-content/uploads/2024/03/nothing_CMF-Buds-Neckband-Pro-launch-8-1024x1024.jpg"
          alt=""
          className="galleryImg"
        />
      </div>
      <div className="galleryItem">
        <img
          src="https://www.thephonetalks.com/wp-content/uploads/2023/07/Nothing-Phone-2.jpg"
          alt=""
          className="galleryImg"
        />
        <h1 className="galleryTitle">The Nothing Phone: Where innovation meets elegance</h1>
      </div>
      <div className="galleryItem">
        <h1 className="galleryTitle">Noise out, Music in</h1>
        <img
          src="https://cdn.shopify.com/s/files/1/0094/2252/files/1_f7c66f29-bcc1-48c6-b8be-31c43642b3e3.jpg?v=1679495480"
          alt=""
          className="galleryImg"
        />
      </div>
    </div>
  )
}