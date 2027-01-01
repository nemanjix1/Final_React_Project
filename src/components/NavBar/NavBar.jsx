
import './NavBar.scss';
import { Link } from 'react-router-dom';
import Hamburger from '../Hamburger/Hamburger';
import SearchBar from '../SearchBar/SearchBar';
import Logo from '../Logo/Logo';
import Registration from '../Registration/Registration';
import WishListPay from '../WishListPay/WishListPay';
import ProductData from '../../ProductData';
import useScreenType from '../../hooks/useScreenType';

const NavBar = ({ onSearch,wishListCount,searchTerm }) => {
  const screenType=useScreenType()
  return (
    <div className="navbar">
      {(screenType === 'largeDesktop' || screenType==='desktop' || screenType==='smallDesktop') ? (
        <>
          <div className="firstRow">
            <Link to='/'><Logo /></Link>
            <SearchBar ProductData={ProductData} onSearch={onSearch} searchTerm={searchTerm}/>
            <Registration />
            <WishListPay wishListCount={wishListCount} />
          </div>
          <div className="secondRow">
            <Hamburger />
          </div>
        </>
      ) : screenType === 'tablet' ? (
        <>
          <div className="firstRow">
             <Registration />
            <WishListPay wishListCount={wishListCount} />
          </div>
          <div className="secondRow">
            <Link to='/'><Logo /></Link>
            <SearchBar ProductData={ProductData} onSearch={onSearch} searchTerm={searchTerm} />
            <Hamburger />
          </div>
        </>
       
      ):(
        <>
         <>
          <div className="firstRow">
            <Registration />
            <WishListPay wishListCount={wishListCount} />
          </div>
          <div className="secondRow">
          <Link to='/'><Logo /></Link>
          <Hamburger />
          </div>
          <SearchBar ProductData={ProductData} onSearch={onSearch} searchTerm={searchTerm} />
        </>
        </>
      )}
    </div>
  );
};

export default NavBar;
