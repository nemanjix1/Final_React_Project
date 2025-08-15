import React, { useState, useEffect } from 'react';
import './NavBar.scss';
import { Link } from 'react-router-dom';
import Hamburger from '../Hamburger/Hamburger';
import SearchBar from '../SearchBar/SearchBar';
import Logo from '../Logo/Logo';
import Registration from '../Registration/Registration';
import WishListPay from '../WishListPay/WishListPay';
import ProductData from '../../ProductData';

const NavBar = ({ onSearch,wishListCount }) => {
  const [screenType, setScreenType] = useState(getScreenType());

  function getScreenType() {
    return window.innerWidth < 750 ? 'mobile' : 'desktop';
  }

  useEffect(() => {
    const handleResize = () => setScreenType(getScreenType());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="navbar">
      {screenType === 'desktop' ? (
        <>
          <div className="firstRow">
            <Link to='/'><Logo /></Link>
            <SearchBar ProductData={ProductData} onSearch={onSearch}/>
            <Registration />
            <WishListPay wishListCount={wishListCount} />
          </div>
          <div className="secondRow">
            <Hamburger />
          </div>
        </>
      ) : (
        <>
          <div className="firstRow">
            <Registration />
            <WishListPay wishListCount={wishListCount} />
          </div>
          <div className="secondRow">
         <Link to='/'><Logo /></Link>
            <SearchBar ProductData={ProductData} onSearch={onSearch} />
          </div>
          <Hamburger />
        </>
      )}
    </div>
  );
};

export default NavBar;
