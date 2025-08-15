import React from 'react';
import ProductData from '../ProductData';
//import '../stylespages/Knjige.scss';
import ProductPages from './ProductPages/ProductPages';

const knjige = ProductData.filter(item => item.type === 'book');
const itemsPerPage = 8;

const Knjige = () => {
  return (
    <ProductPages items={knjige} itemsPerPage={itemsPerPage} />
  );
};

export default Knjige;



