import React, { useState } from 'react';
import './style.css';
import { products, Product } from './types/products';

const App: React.FC = () => {
  const [chosenProduct, setChosenProduct] = useState<Product>(products[0]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showPayment, setShowPayment] = useState(false);

  const handleMenuItemClick = (index: number) => {
    setCurrentSlide(index);
    setChosenProduct(products[index]);
  };

  const handleColorClick = (colorIndex: number) => {
    // Update product image when color is clicked
    const imgElement = document.querySelector('.productImg') as HTMLImageElement;
    if (imgElement) {
      imgElement.src = chosenProduct.colors[colorIndex].img;
    }
  };

  const handleBuyNow = () => {
    setShowPayment(true);
  };

  const handleClosePayment = () => {
    setShowPayment(false);
  };

  return (
    <div className="App">
      <nav id="nav">
        <div className="navTop">
          <div className="navItem">
            <img src="./img/sneakers.png" alt="" />
          </div>
          <div className="navItem">
            <div className="search">
              <input type="text" placeholder="Search..." className="searchInput" />
              <img src="./img/search.png" width="20" height="20" alt="" className="searchIcon" />
            </div>
          </div>
          <div className="navItem">
            <span className="limitedOffer"></span>
          </div>
        </div>
        <div className="navBottom">
          <h3 className="menuItem" onClick={() => handleMenuItemClick(0)}>CMF by Nothing</h3>
          <h3 className="menuItem" onClick={() => handleMenuItemClick(1)}>Phone (2)</h3>
          <h3 className="menuItem" onClick={() => handleMenuItemClick(2)}>Ear (2)</h3>
          <h3 className="menuItem" onClick={() => handleMenuItemClick(3)}>Power (45W)</h3>
          <h3 className="menuItem" onClick={() => handleMenuItemClick(4)}>Cable (c-c)</h3>
        </div>
      </nav>

      <div className="slider">
        <div 
          className="sliderWrapper" 
          style={{ transform: `translateX(${-100 * currentSlide}vw)` }}
        >
          {products.map((product, index) => (
            <div key={product.id} className="sliderItem">
              <img src={product.colors[0].img} alt="" className="sliderImg" />
              <div className="sliderBg"></div>
              {index === 1 && (
                <h1 className="sliderTitle">Phone (2)<br /> NEW<br /> Phone</h1>
              )}
              {index === 2 && (
                <h1 className="sliderTitle">Ear (2)<br /> NEW<br /> Buds</h1>
              )}
              {(index === 3 || index === 4) && (
                <h2 className="sliderPrice">${product.price}</h2>
              )}
              <a href="#product"></a>
            </div>
          ))}
        </div>
      </div>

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

      <div className="product" id="product">
        <img src={chosenProduct.colors[0].img} alt="" className="productImg" />
        <div className="productDetails">
          <h1 className="productTitle">{chosenProduct.title}</h1>
          <h2 className="productPrice">${chosenProduct.price}</h2>
          <p className="productDesc">The CMF Phone (1) is powered by a MediaTek Dimensity 7300 chipset and a
            6.67-inch FHD, 120Hz AMOLED display. There's a 50MP Sony camera on the back, accompanied by a second
            depth sensor for portraits, and a 16MP front-facing camera.</p>
          <div className="colors">
            {chosenProduct.colors.map((color, index) => (
              <div 
                key={index} 
                className="color" 
                style={{ backgroundColor: color.code }}
                onClick={() => handleColorClick(index)}
              />
            ))}
          </div>
          <button className="productButton" onClick={handleBuyNow}>BUY NOW!</button>
        </div>
        
        {showPayment && (
          <div className="payment" style={{ display: 'flex' }}>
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
            <span className="close" onClick={handleClosePayment}>X</span>
          </div>
        )}
      </div>

      <div className="gallery">
        <div className="galleryItem">
          <h1 className="galleryTitle">Adaptive Brilliance in every beat</h1>
          <img src="https://www.lowyat.net/wp-content/uploads/2024/03/nothing_CMF-Buds-Neckband-Pro-launch-8-1024x1024.jpg"
            alt="" className="galleryImg" />
        </div>
        <div className="galleryItem">
          <img src="https://www.thephonetalks.com/wp-content/uploads/2023/07/Nothing-Phone-2.jpg" alt=""
            className="galleryImg" />
          <h1 className="galleryTitle">The Nothing Phone: Where innovation meets elegance</h1>
        </div>
        <div className="galleryItem">
          <h1 className="galleryTitle">Noise out, Music in</h1>
          <img src="https://cdn.shopify.com/s/files/1/0094/2252/files/1_f7c66f29-bcc1-48c6-b8be-31c43642b3e3.jpg?v=1679495480"
            alt="" className="galleryImg" />
        </div>
      </div>

      <div className="newSeason">
        <div className="nsItem">
          <img src="https://unboxedmagazine.com/wp-content/uploads/2022/07/1_b97f030e-d21d-40cd-918c-1fb45d801ece_1901x-1.jpg"
            alt="" className="nsImg" />
        </div>
        <div className="nsItem">
          <h1 className="nsTitle">The CMF Phone 1</h1>
          <a href="#nav">
            <button className="nsButton">CHOOSE YOUR STYLE</button>
          </a>
        </div>
        <div className="nsItem">
          <img src="http://intl.cmf.tech/cdn/shop/articles/CMF_Product_Group_Shot_33609486-ecb9-45ef-9053-0f631c02694f.jpg?v=1697790401"
            alt="" className="nsImg" />
        </div>
      </div>

      <footer>
        <div className="footerLeft">
          <div className="footerMenu">
            <h1 className="fMenuTitle">About Us</h1>
            <ul className="fList">
              <li className="fListItem">Company</li>
              <li className="fListItem">Contact</li>
              <li className="fListItem">Careers</li>
              <li className="fListItem">Affiliates</li>
              <li className="fListItem">Stores</li>
            </ul>
          </div>
          <div className="footerMenu">
            <h1 className="fMenuTitle">Useful Links</h1>
            <ul className="fList">
              <li className="fListItem">Support</li>
              <li className="fListItem">Refund</li>
              <li className="fListItem">FAQ</li>
              <li className="fListItem">Feedback</li>
              <li className="fListItem">Stories</li>
            </ul>
          </div>
          <div className="footerMenu">
            <h1 className="fMenuTitle">Products</h1>
            <ul className="fList">
              <h3 className="menuItem">CMF by Nothing</h3>
              <h3 className="menuItem">Phone (2)</h3>
              <h3 className="menuItem">Ear (2)</h3>
              <h3 className="menuItem">Power (45W)</h3>
              <h3 className="menuItem">Cable (c-c)</h3>
            </ul>
          </div>
        </div>
        <div className="footerRight">
          <div className="footerRightMenu">
            <h1 className="fMenuTitle">Subscribe to our newsletter</h1>
            <div className="fMail">
              <input type="text" placeholder="your@email.com" className="fInput" />
              <button className="fButton">Join!</button>
            </div>
          </div>
          <div className="footerRightMenu">
            <h1 className="fMenuTitle">Follow Us</h1>
            <div className="fIcons">
              <img src="./img/facebook.png" alt="" className="fIcon" />
              <img src="./img/twitter.png" alt="" className="fIcon" />
              <img src="./img/instagram.png" alt="" className="fIcon" />
              <img src="./img/whatsapp.png" alt="" className="fIcon" />
            </div>
          </div>
          <div className="footerRightMenu">
            <span className="copyright">All rights reserved. 2024.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
