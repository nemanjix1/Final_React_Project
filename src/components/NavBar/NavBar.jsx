
import './NavBar.scss';
import { Link } from 'react-router-dom';
import Hamburger from '../Hamburger/Hamburger';
import SearchBar from '../SearchBar/SearchBar';
import Logo from '../Logo/Logo';
import Registration from '../Registration/Registration';
import WishListPay from '../WishListPay/WishListPay';




const NavBar = ({ onSearch,wishListCount,searchTerm }) => {
  
  return (
    <div className="navbar">
      <Link to="/" className="navbar-logo"><Logo/></Link>
      <Registration/>
      <WishListPay wishListCount={wishListCount}/>
      <Hamburger/>
      <SearchBar onSearch={onSearch} searchTerm={searchTerm}/>
    </div>
  );
};

export default NavBar;
