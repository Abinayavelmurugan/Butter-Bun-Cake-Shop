import React, { useEffect, useState } from 'react';

import { assets } from '../../assets/frontend_assets/assets';


import './About.css'; // Make sure to create and import your CSS


const About = () => {
  const carouselImages = [
    assets.butterbun_about1,
    assets.butterbun_about2
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [])

  return (
    <div className="about-container">
      <div className="about-title-section">
        <h1>Butter <span className='bun'>Bun</span> </h1>
      </div>

      <div className="about-main-content">
        <img
          className="about-image carousel-image"
          src={carouselImages[currentIndex]}
          alt="about-carousel"
        />

        <div className="about-text">
          <p>Welcome to Butter Bun, your delightful destination for cakes and baked treats! Established in 2021, Butter Bun is a cozy cake shop located near Pollachi, right on the scenic route to Valparai in Coimbatore district, a well-known tourist paradise. With lush green hills and a cool climate, Valparai attracts a wide range of visitors from Kerala and Tamil Nadu all year round — and we’re right on their way! Whether you're a tourist taking a break or a local craving something sweet, Butter Bun offers an irresistible variety of cakes, bakery items, chat snacks, juices, milkshakes, Chinese specials, pizzas, and burgers. Every item is made with 100% quality ingredients, crafted fresh every day to bring you a taste you'll remember. Our goal is simple — to serve joy in every bite and make your journey a little sweeter!</p>
          <b className="section-heading">Our Mission</b>
          <p>
            At Butter Bun, our mission is to spread happiness through delicious, high-quality food that brings people together. We are committed to serving fresh, flavorful, and hygienically prepared cakes, snacks, and beverages that delight every customer — whether they’re locals or travelers passing through the scenic route to Valparai. We aim to be more than just a cake shop — a memorable stop where taste meets quality, and smiles are guaranteed. Every bite reflects our passion, dedication, and love for baking.
          </p>
        </div>
      </div>

      <div className="choose-us-title">

      </div>

      <div className="choose-us-section">
        <div className="choose-us-card">
          <b>Quality Assurance:</b>
          <p>
            At Butter Bun, we guarantee 100% quality in every bite by using only the freshest ingredients, maintaining strict hygiene standards, and baking with care and consistency every day.
          </p>
        </div>
        <div className="choose-us-card">
          <b>Convenience</b>
          <p>
            Butter Bun is conveniently located on the way to Valparai, making it the perfect stop for travelers and locals to grab fresh bakes, snacks, and beverages on the go
          </p>
        </div>
        <div className="choose-us-card">
          <b>Exceptional Customer Service</b>
          <p>
            At Butter Bun, we take pride in offering warm, friendly, and prompt service, ensuring every customer feels valued and leaves with a smile.
          </p>
        </div>
      </div>

      <div className="founder-section">
        <img src={assets.profile_image} alt="Mr. Selvam R" className="founder-image" />
        <div className="founder-text">
          <h2>Meet Our Founder – Mr. Selvam R</h2>
          <p>
            After spending over 27 years working as a chef on international ships in the USA, Mr. Selvam R brought his global culinary expertise back to his roots. With a passion for quality and authenticity, he founded Butter Bun in 2021 to bring world-class taste to travelers and locals alike near Pollachi on the way to Valparai.
            <br /><br />
            <em>"My promise is simple — to serve food that’s always fresh, made with love, and packed with flavor. Whether you're just passing through or a regular customer, you deserve nothing less than the best."</em>
          </p>
        </div>
      </div>
      <div className="carousel-container">
        <div className="carousel-track">
          <img src={assets.butterbun_about1} alt="img1" />
          <img src={assets.butterbun_about3} alt="img2" />
          <img src={assets.butterbun_about4} alt="img3" />
          <img src={assets.butterbun_about5} alt="img4" />
          <img src={assets.butterbun_about6} alt="img5" />
          <img src={assets.butterbun_about7} alt="img6" />
        </div>
      </div>





    </div>
  );
};

export default About;
