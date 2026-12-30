import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import NavBar from './components/NavBar/NavBar';
import Footer from './components/Footer/Footer';

import ProductData from './ProductData';
import Naslovna from './pages/Naslovna';
import Knjige from './pages/Knjige';
import Preporuke from './pages/Preporuke';
import MangePokloni from './pages/MangePokloni';
import KlubCitalaca from './pages/KlubCitalaca';
import Dogadjaji from './pages/Dogadjaji';
import Registrovanje from './pages/Registrovanje';
import UlogujSe from './pages/UlogujSe';
import KorpaZelja from './pages/KorpaZelja';
import Placanje from './pages/Placanje';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import ProductPages from './pages/ProductPages/ProductPages';
import PageNotFound from './pages/PageNotFound/PageNotFound';
function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [wishList, setWishList] = useState([]);

  const addToWishList = (item) => {
    if (!wishList.some((p) => p.id === item.id)) {
      setWishList([...wishList, item]);
    }
  };

  const removeFromWishList = (id) => {
    setWishList(wishList.filter((p) => p.id !== id));
  };
  const clearWishList = () => {
  setWishList([]);
};




  return (
    <div className="container">
      
      <NavBar onSearch={setSearchTerm} wishListCount={wishList.length} searchTerm={searchTerm} />

      <Routes>
        <Route
          path="/"
          element={<Naslovna searchTerm={searchTerm}  addToWishList={addToWishList} />}
        />
        <Route path="/knjige" element={<Knjige />} />
        <Route path="/preporuke" element={<Preporuke />} />
        <Route path="/mangepokloni" element={<MangePokloni />} />
        <Route path="/klubCitalaca" element={<KlubCitalaca />} />
        <Route path="/dogadjaji" element={<Dogadjaji />} />
        <Route path="/registrovanje" element={<Registrovanje />} />
        <Route path="/ulogovati" element={<UlogujSe />} />
        <Route
          path="/korpazelja"
          element={<KorpaZelja wishList={wishList} removeFromWishList={removeFromWishList} />}
        />
        <Route path="/placanje" element={<Placanje wishList={wishList} clearWishList={clearWishList}/>} />
        <Route path="/product/:id" element={<ProductDetail addToWishList={addToWishList} />} />
        //<Route path="*" element={<PageNotFound />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
