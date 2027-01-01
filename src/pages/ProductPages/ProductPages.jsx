import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ProductPages.scss';
import EmptyState from '../../components/EmptyState/EmptyState';
import formatPrice from '../../utils/formatPrice';
const ProductPages = ({ title = '', items = [], itemsPerPage = 8 }) => {
  const [currentPage, setCurrentPage] = useState(1);

  if (!items || items.length === 0) {
    return <EmptyState icon={<i className="fas fa-search"></i>} 
          title="Nema pronadjenih proizvoda" 
          description="Pokusajte sa drugim nazivom proizvoda" />
  }

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(items.length / itemsPerPage);

  return (
    <div>
      {title && <h2>{title}</h2>}
      <div className="knjige-kontainer">
        {currentItems.map((knjiga) => (
          <Link key={knjiga.id} to={`/product/${knjiga.id}`}>
            <div className="knjiga-proizvod">
              <img src={knjiga.image} alt={knjiga.proizvod} />
              <h3>{knjiga.proizvod}</h3>
              <p>{formatPrice(knjiga.cena)}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Paginacija */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={currentPage === i + 1 ? 'active' : ''}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductPages;
