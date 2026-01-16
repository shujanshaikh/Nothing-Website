import React from 'react'

export const Navbar = ({ onMenuItemClick }) => {
  const menuItems = [
    { id: 0, title: "CMF by Nothing" },
    { id: 1, title: "Phone (2)" },
    { id: 2, title: "Ear (2)" },
    { id: 3, title: "Power (45W)" },
    { id: 4, title: "Cable (c-c)" },
  ]

  return (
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
        {menuItems.map((item) => (
          <h3 
            key={item.id} 
            className="menuItem" 
            onClick={() => onMenuItemClick(item.id)}
          >
            {item.title}
          </h3>
        ))}
      </div>
    </nav>
  )
}