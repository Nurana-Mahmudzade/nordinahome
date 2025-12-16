const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="topHeader">
          <div className="logo">
            <img
              src="https://nordinahome.co.uk/wp-content/uploads/2025/10/nordinahome-logo.svg"
              alt="logo"
            />
          </div>
          <nav className="navBar">
            <ul className="navList">
              <li className="listItem">
                <a href="">Shop</a>
              </li>
              <li className="listItem">
                <a href="">About us</a>
              </li>
            </ul>
          </nav>
          <div className="userArea">
            <div className="search">
              <input type="search" placeholder="Search by typing..." />
            </div>
            <div className="basket">icon</div>
          </div>
        </div>
        <div className="bottomHeader">
          Black Friday Sale Extended - 80% OFF ENDS IN
        </div>
      </div>
    </header>
  );
};

export default Header;
