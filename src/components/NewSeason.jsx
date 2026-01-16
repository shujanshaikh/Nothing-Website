import React from 'react'

export const NewSeason = () => {
  return (
    <div className="newSeason">
      <div className="nsItem">
        <img
          src="https://unboxedmagazine.com/wp-content/uploads/2022/07/1_b97f030e-d21d-40cd-918c-1fb45d801ece_1901x-1.jpg"
          alt=""
          className="nsImg"
        />
      </div>
      <div className="nsItem">
        <h1 className="nsTitle">The CMF Phone 1</h1>
        <a href="#nav">
          <button className="nsButton">CHOOSE YOUR STYLE</button>
        </a>
      </div>
      <div className="nsItem">
        <img
          src="http://intl.cmf.tech/cdn/shop/articles/CMF_Product_Group_Shot_33609486-ecb9-45ef-9053-0f631c02694f.jpg?v=1697790401"
          alt=""
          className="nsImg"
        />
      </div>
    </div>
  )
}