import React, { useContext, useState } from 'react';
import './Navbar.css';
import { assets } from '../../assets/frontend_assets/assets';
import {Link, useNavigate} from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';

const Navbar = ({setShowLogin}) => {
  const [menu,setMenu]=useState("home");
  const [showSearch, setShowSearch] = useState(false);
const [searchInput, setSearchInput] = useState("");
const { searchTerm, setSearchTerm } = useContext(StoreContext);


  const {getTotalCartAmount,token,setToken}=useContext(StoreContext);
  //logout
  const navigate=useNavigate();
  const logout=()=>{
    //for logout remove the token
    localStorage.removeItem("token");
    setToken("");
    navigate("/"); //navigate the user to the home page
  }
  return (
    <div className='navbar'>
      <Link to='/'><img className='logo' src={assets.logo} alt="" /></Link>
      <ul className='navbar-menu'>
        <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"active":""} >Home</Link>
 <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""} >Menu</a>
        <Link 
  to="/about" 
  onClick={() => setMenu("about")} 
  className={menu === "about" ? "active" : ""}
>
  About us
</Link>

        <a href='#footer' onClick={()=>setMenu("contact")} className={menu==="contact"?"active":""} >Contact us</a>
      </ul>
      <div className='navbar-right'>
        {/* <img src={assets.search_icon} alt="" /> */}
        <div className="navbar-search-toggle">
  <img
    src={assets.search_icon}
    alt=""
    onClick={() => setShowSearch(!showSearch)}
  />
  {showSearch && (
   <input
   type="text"
   className="search-input"
   placeholder="Search food..."
   value={searchTerm}
   onChange={(e) => setSearchTerm(e.target.value)}
 />
 
  )}
</div>

        <div className="navbar-search-icon">
         <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link> 
          <div className={getTotalCartAmount()===0? "":"dot"}></div>
        </div>
        {!token ?  <button onClick={()=>setShowLogin(true)} >Sign In</button>:
        <div className='navbar-profile'>
          <img   src={assets.profile_icon} alt="" />
          <ul className="nav-profile-dropdown">
            <li onClick={()=>navigate('/myorders')}><img src={assets.bag_icon} alt="" />  Orders</li>
            <hr />
            <li onClick={logout}><img src={assets.logout_icon} alt="" />Logout</li>
          </ul>
          </div> }
       

      </div>
      
    </div>
  )
}

export default Navbar
