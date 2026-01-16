import React from 'react'
import { footerSections, socialIcons } from '../data'

const Footer: React.FC = () => {
  return (
    <footer>
      <div className="footerLeft">
        {footerSections.map((section, index) => (
          <div key={index} className="footerMenu">
            <h1 className="fMenuTitle">{section.title}</h1>
            <ul className="fList">
              {section.items.map((item, itemIndex) => (
                <li key={itemIndex} className="fListItem">{item}</li>
              ))}
            </ul>
          </div>
        ))}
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
            {socialIcons.map((icon, index) => (
              <img key={index} src={icon} alt="" className="fIcon" />
            ))}
          </div>
        </div>
        <div className="footerRightMenu">
          <span className="copyright">All rights reserved. 2024.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer