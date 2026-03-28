import React, { useContext } from 'react';
import './FoodItem.css';
import { assets } from '../../assets/frontend_assets/assets';
import { StoreContext } from '../../context/StoreContext';
import { Link } from 'react-router-dom';

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  return (
    <Link to={`/product/${id}`} className='food-item-link'>
      <div className='food-item'>
        <div className="food-item-img-container">
          <img className='food-item-image' src={image} alt={name} />
          {!cartItems[id]
            ? <img className='add' onClick={(e) => { e.preventDefault(); addToCart(id); }} src={assets.add_icon_white} alt="" />
            : <div className='food-item-counter'>
              <img onClick={(e) => { e.preventDefault(); removeFromCart(id); }} src={assets.remove_icon_red} alt="" />
              <p>{cartItems[id]}</p>
              <img onClick={(e) => { e.preventDefault(); addToCart(id); }} src={assets.add_icon_green} alt="" />
            </div>
          }
        </div>
        <div className="food-item-info">
          <div className="food-item-name-rating">
            <p>{name}</p>
          </div>
          <p className="food-item-desc">{description}</p>
          <p className='food-item-price'>₹{price}</p>
        </div>
      </div>
    </Link>
  );
};

export default FoodItem;
