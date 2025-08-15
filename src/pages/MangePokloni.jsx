import React from 'react'
import ProductPages from './ProductPages/ProductPages';
import ProductData from '../ProductData';

const MangePokloni = () => {
  const manga = ProductData.filter(item => item.type === 'manga-strip');
  const itemsPerPage = 8;
  return (
    
          <ProductPages items={manga} itemsPerPage={itemsPerPage} />
    
  )
}

export default MangePokloni
