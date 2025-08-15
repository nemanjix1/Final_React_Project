import React from 'react';
import HeroSection from '../components/HeroSection/HeroSection';
import BigSlide from '../components/BigSlide/BigSlide';
import ProductData from '../ProductData';
import ProductPages from './ProductPages/ProductPages';

const Naslovna = ({ searchTerm, addToWishList }) => {
  const books = ProductData.filter(item => item.type === 'book' && item.id < 8);
  const mangaFigures = ProductData.filter(
    item => item.type === 'manga-strip' && item.genre.toLowerCase().includes('fantasy')
  );
const filteredProducts = ProductData.filter(item => {
  if (!searchTerm) return true; // ako nema searchTerm, prikazi sve

  const term = searchTerm.toLowerCase();
  const nameWords = item.proizvod.toLowerCase().split(' ');
  const genreWords = item.genre.toLowerCase().split(' ');

  // Proveri da li se searchTerm poklapa sa nekom rečju u imenu ili žanru
  return nameWords.includes(term) || genreWords.includes(term);
});

  return (
    <div>
      {searchTerm ? (
        <ProductPages 
          title={`Rezultati za "${searchTerm}"`} 
          items={filteredProducts} 
          addToWishList={addToWishList} 
        />
      ) : (
        <>
          <HeroSection />
          <BigSlide title="Preporuke knjiga" items={books} addToWishList={addToWishList} />
          <BigSlide title="Preporuke manga figura" items={mangaFigures} addToWishList={addToWishList} />
        </>
      )}
    </div>
  );
};

export default Naslovna;

