import React, { useContext, useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import './Product.css';

const Product = () => {
  const scrollRef = useRef(null);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const availableToppings = [
    "Choco Chips",
    "Sprinkles",
    "Fruits",
    "Nuts",
    "Whipped Cream",
    "Caramel Drizzle",
  ];


  useEffect(() => {
    const scrollContainer = scrollRef.current;
    let scrollInterval;

    if (scrollContainer) {
      scrollInterval = setInterval(() => {
        // Scroll right by 1 pixel
        scrollContainer.scrollLeft += 1;

        // Reset to start if at end
        if (
          scrollContainer.scrollLeft + scrollContainer.clientWidth >=
          scrollContainer.scrollWidth
        ) {
          scrollContainer.scrollLeft = 0;
        }
      }, 20); // Speed (lower = faster)
    }

    return () => clearInterval(scrollInterval);
  }, []);

  const { id } = useParams();
  const navigate = useNavigate();
  const { food_list, addToCart } = useContext(StoreContext);

  const product = food_list.find(item => item._id === id);
  const [quantity, setQuantity] = useState(1);
  const [customOption, setCustomOption] = useState("");

  useEffect(() => {
    if (product?.category.toLowerCase() === 'cakes') {
      setCustomOption('Egg');
    }
  }, [product]);



  if (!product) return <div className="loading">Loading...</div>;
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product._id);
    navigate('/cart');
  };




  const relatedProducts = food_list.filter(
    item => item.category === product.category && item._id !== product._id
  );

  return (
    <div className="product-page">
      <div className="product-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
        />

        <div className="product-details">
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p className="product-price"><strong>₹{product.price}</strong></p>

          {product.category.toLowerCase() === 'cakes' && (
            <div className="custom-options">
              <label>Choose Customization:</label>
              <select
                value={customOption}
                onChange={(e) => setCustomOption(e.target.value)}
                className="product-input"
              >
                <option value="Egg">Egg</option>
                <option value="Eggless">Eggless</option>
              </select>

              <p className="product-head">Customisation Name:</p>
              <input
                className="product-input"
                type="text"
                placeholder="Enter your customization name"
              />

              <label>Choose Toppings:</label>
              <div className="toppings-options">
                {availableToppings.map((topping) => (
                  <label key={topping} className="topping-checkbox">
                    <input
                      type="checkbox"
                      value={topping}
                      checked={selectedToppings.includes(topping)}
                      onChange={(e) => {
                        const value = e.target.value;
                        setSelectedToppings((prev) =>
                          prev.includes(value)
                            ? prev.filter((t) => t !== value)
                            : [...prev, value]
                        );
                      }}
                    />
                    {topping}
                  </label>
                ))}
              </div>
            </div>
          )}

          {product.category.toLowerCase() === 'cakes' ? (
            <div className="quantity-control">
              <label>Quantity(Kg): </label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}

              />

            </div>

          ) : (<div className="quantity-control">
            <label>Quantity: </label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
            />
          </div>
          )}
          {product.category.toLowerCase() !== 'cakes' && (
            <div className="product-info-extra">
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>Delivery:</strong> Free delivery in 1-2 business days</p>
              <p><strong>Freshly Prepared:</strong> All our dishes are made fresh upon order using high-quality ingredients.</p>
              <p><strong>Hygiene Assured:</strong> FSSAI certified kitchen with regular quality checks.</p>
              <p><strong>Spice Level:</strong> Medium (Can be customized on request)</p>
              <p><strong>Serving Suggestion:</strong> Best enjoyed hot with a chilled beverage.</p>
              <p><strong>Storage:</strong> Consume within 2 hours for best taste and safety.</p>

            </div>

          )}





          <button onClick={handleAddToCart} className="add-cart-btn">Add to Cart</button>
        </div>
      </div>

      {/* Related Products Carousel */}
      <div className="related-section">
        <h3>Related Products</h3>
        <div className="related-carousel" ref={scrollRef}>
          {relatedProducts.map(item => (
            <div key={item._id} className="related-card" onClick={() => navigate(`/product/${item._id}`)}
              style={{ cursor: 'pointer' }}>
              <img src={item.image} alt={item.name} />
              <p>{item.name}</p>
              <p>₹{item.price}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Product;
