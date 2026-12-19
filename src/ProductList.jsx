import React, { useState } from 'react';
import './ProductList.css';
import CartItem from './CartItem';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const calculateTotalQuantity = () => {
    return cartItems ? cartItems.reduce((total, item) => total + item.quantity, 0) : 0;
  };

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        {
          name: 'Snake Plant',
          image: 'https://pixabay.com',
          description: 'Produces oxygen at night, improving air quality.',
          cost: '$15',
        },
        {
          name: 'Spider Plant',
          image: 'https://pixabay.com',
          description: 'Filters formaldehyde and xylene from the air.',
          cost: '$12',
        },
        {
          name: 'Peace Lily',
          image: 'https://pixabay.com',
          description: 'Removes mold spores and purifies indoor air.',
          cost: '$18',
        },
        {
          name: 'Boston Fern',
          image: 'https://pixabay.com',
          description: 'Adds humidity to the air and removes toxins.',
          cost: '$20',
        },
        {
          name: 'Rubber Plant',
          image: 'https://pixabay.com',
          description: 'Easy to care for and effective at removing bioeffluents.',
          cost: '$17',
        },
        {
          name: 'Aloe Vera',
          image: 'https://pixabay.com',
          description: 'Purifies the air and has soothing gel for skin.',
          cost: '$14',
        },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        {
          name: 'Lavender',
          image: 'https://unsplash.com',
          description: 'Calming scent, used in aromatherapy.',
          cost: '$20',
        },
        {
          name: 'Jasmine',
          image: 'https://unsplash.com',
          description: 'Sweet fragrance, promotes relaxation.',
          cost: '$18',
        },
        {
          name: 'Rosemary',
          image: 'https://pixabay.com',
          description: 'Invigorating scent, often used in cooking.',
          cost: '$15',
        },
        {
          name: 'Mint',
          image: 'https://pixabay.com',
          description: 'Refreshing aroma, used in teas and cooking.',
          cost: '$12',
        },
        {
          name: 'Lemon Balm',
          image: 'https://pixabay.com',
          description: 'Citrusy scent, relieves stress and promotes sleep.',
          cost: '$14',
        },
        {
          name: 'Hyacinth',
          image: 'https://pixabay.com',
          description: 'Beautiful flowering plant known for its rich fragrance.',
          cost: '$22',
        },
      ],
    },
    {
      category: 'Low Maintenance Plants',
      plants: [
        {
          name: 'ZZ Plant',
          image: 'https://unsplash.com',
          description: 'Thrives in low light and requires minimal watering.',
          cost: '$25',
        },
        {
          name: 'Pothos',
          image: 'https://pixabay.com',
          description: 'Tolerates neglect and can grow in various conditions.',
          cost: '$10',
        },
        {
          name: 'Cast Iron Plant',
          image: 'https://pixabay.com',
          description: 'Hardy plant that tolerates low light and neglect.',
          cost: '$20',
        },
        {
          name: 'Succulents',
          image: 'https://pixabay.com',
          description: 'Drought-tolerant plants with unique shapes and colors.',
          cost: '$18',
        },
        {
          name: 'Aglaonema',
          image: 'https://pixabay.com',
          description: 'Requires minimal care and adds color to indoor spaces.',
          cost: '$22',
        },
        {
          name: 'Jade Plant',
          image: 'https://pixabay.com',
          description: 'Long-lived succulent that thrives on occasional watering.',
          cost: '$16',
        },
      ],
    },
  ];

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({
      ...prevState,
      [plant.name]: true,
    }));
  };

  const isItemInCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName) || addedToCart[plantName];
  };

  return (
    <div>
      <div className="navbar" style={{ backgroundColor: '#4CAF50', color: '#fff', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '20px' }}>
        <div className="tag">
          <div className="luxury">
            <img src="https://pixabay.com" alt="Paradise Nursery Logo" style={{ height: '50px', width: '50px', borderRadius: '50%' }} />
            <a href="/" onClick={handleHomeClick} style={{ textDecoration: 'none', color: 'white', marginLeft: '10px' }}>
              <div>
                <h3 style={{ color: 'white' }}>Paradise Nursery</h3>
                <i style={{ color: 'white', fontSize: '14px' }}>Where Green Meets Serenity</i>
              </div>
            </a>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '50%' }}>
          <div>
            <a href="#" onClick={handleHomeClick} style={{ color: 'white', fontSize: '22px', textDecoration: 'none', marginRight: '20px' }}>
              Home
            </a>
            <a href="#" onClick={handlePlantsClick} style={{ color: 'white', fontSize: '22px', textDecoration: 'none' }}>
              Plants
            </a>
          </div>
          <div>
            <a href="#" onClick={handleCartClick} style={{ color: 'white', fontSize: '24px', textDecoration: 'none', position: 'relative' }}>
              <span className="cart">
                🛒
                <span className="cart_quantity_count" style={{ marginLeft: '5px', fontWeight: 'bold' }}>
                  {calculateTotalQuantity()}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h1 style={{ textAlign: 'center', margin: '25px 0' }}>{category.category}</h1>
              <div className="product-list">
                {category.plants.map((plant, plantIndex) => (
                  <div className="product-card" key={plantIndex}>
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <div className="product-title">{plant.name}</div>
                    <div className="product-description">{plant.description}</div>
                    <div className="product-price">{plant.cost}</div>
                    <button
                      className={`product-button ${isItemInCart(plant.name) ? 'added-to-cart' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={isItemInCart(plant.name)}
                    >
                      {isItemInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
