import React from 'react';
import './MyOrders.css';
import { assets } from '../../assets/frontend_assets/assets';

const MyOrders = () => {
  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      <div className="container">
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#888' }}>
          <img src={assets.parcel_icon} alt="" style={{ width: '60px', marginBottom: '16px', opacity: 0.5 }} />
          <p style={{ fontSize: '18px', fontWeight: '500' }}>No orders yet!</p>
          <p style={{ fontSize: '14px' }}>Your placed orders will appear here.</p>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
