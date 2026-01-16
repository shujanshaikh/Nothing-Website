import React, { useState } from 'react'
import { navItems } from '../data'

interface HeaderProps {
  onNavClick: (index: number) => void
  currentProductIndex: number
}

const Header: React.FC<HeaderProps> = ({ onNavClick, currentProductIndex }) => {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle search logic here
    console.log('Searching for:', searchQuery)
  }

  return (
    <nav id="nav">
      <div className="navTop">
        <div className="navItem">
          <img src="/img/sneakers.png" alt="" />
        </div>
        <div className="navItem">
          <div className="search">
            <form onSubmit={handleSearchSubmit}>
              <input 
                type="text" 
                placeholder="Search..." 
                className="searchInput"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit">
                <img src="/img/search.png" width="20" height="20" alt="" className="searchIcon" />
              </button>
            </form>
          </div>
        </div>
        <div className="navItem">
          <span className="limitedOffer"></span>
        </div>
      </div>
      <div className="navBottom">
        {navItems.map((item, index) => (
          <h3 
            key={index}
            className={`menuItem ${currentProductIndex === index ? 'active' : ''}`}
            onClick={() => onNavClick(index)}
          >
            {item.title}
          </h3>
        ))}
      </div>
    </nav>
  )
}

export default Header