import React from 'react';

import { useParams, Link} from 'react-router-dom';
import ProductData from '../../ProductData';
import './ProductDetail.scss';
import formatPrice from '../../utils/formatPrice';

const ProductDetail = ({addToWishList}) => {
  const { id } = useParams();
  const product = ProductData.find(p => p.id === id);

  if (!product) return <p>Proizvod nije pronađen</p>;

  
  const renderStars = (count) => {
    const stars = [];
    for (let i = 0; i < count; i++) {
      stars.push(<i key={i} className="fa fa-star"></i>);
    }
    return stars;
  };

  return (
    <div className="productdetail">
      <div className="product-leftside">
        <img src={product.image} alt={product.proizvod} />
        <div className="producttowishlist">
          <p>Dodaj u korpu:</p>
          <Link to='/korpazelja' onClick={() => addToWishList(product)}><i className="fa-solid fa-heart" ></i></Link> 
        </div>
       
      </div>
      <div className="product-rightside">
        <p><span>Naziv proizvoda:</span>{product.proizvod}</p>
        <div className="ocena">
          <p><span>Prosečna ocena: </span>{product.ocena ?? 'N/A'}</p>
          {product.ocena && renderStars(product.ocena)}
        </div>
        <p className="cena"><span>Cena:</span>{formatPrice(product.cena)}</p>
        <p className="kategorija"><span>Kategorija:</span>{product.genre}</p>
        
      <p className="description">{product.opis}</p>
        
      </div>

    </div>
  );
};

export default ProductDetail;

