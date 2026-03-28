import { useNavigate } from 'react-router-dom';
import Carousel from './Carousel';
import './Header.css'; 
import images from './images';

const Header = () => {
  const navigate=useNavigate();
  return (
    <div className="header">
  <div className="imgslider">
    <Carousel images={images} />
  </div>

  <div className="header-contents">
    <h2>Explore your favourite Dishes here</h2>
    <p>Choose from a wide range of delicious Cakes and snacks.</p>
   
  </div>
</div>

  )
}

export default Header