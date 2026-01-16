import React, { useState } from 'react'

export const Footer = () => {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    // Handle subscription logic here
    alert(`Subscribed with email: ${email}`)
    setEmail('')
  }

  return (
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
            <form onSubmit={handleSubscribe}>
              <input
                type="text"
                placeholder="your@email.com"
                className="fInput"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="fButton">
                Join!
              </button>
            </form>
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
  )
}