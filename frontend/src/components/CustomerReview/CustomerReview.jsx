import React, { useEffect, useState } from 'react';
import './CustomerReview.css';

const reviews = [
  {
    name: "Velmurugan M",
    comment: "The cake was incredibly moist and delicious! Perfect for my daughter birthday.",
    rating: 5
  },
  {
    name: "Varshini M",
    comment: "Amazing design and taste. Everyone at the party loved it!",
    rating: 4
  },
  {
    name: "Abinaya V",
    comment: "On-time delivery and beautiful presentation. Highly recommend! Must try their Cakes",
    rating: 5
  },
  {
    name: "Dinesh",
    comment: "The chocolate truffle cake was heavenly. Will order again!",
    rating: 4
  }
];

const CustomerReview = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const total = reviews.length;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 4000); // 4 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="customer">
      <h1 className="customer-header">
        Our Customer Reviews
      </h1>
    <div className="review-slider-container">
      {reviews.map((review, i) => (
        <div
          key={i}
          className={`review-card ${i === index ? 'active' : ''}`}
        >
          <p className="review-comment">"{review.comment}"</p>
          <p className="review-name">- {review.name}</p>
          <p className="review-rating">
            {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
          </p>
        </div>
      ))}
    </div>
    </div>
  );
};

export default CustomerReview;
