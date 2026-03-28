import React from 'react';
import './ExploreMenu.css';
import { menu_list } from '../../assets/frontend_assets/assets';

const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className='explore-menu reveal' id='explore-menu'>
         <h1>Explore our Menu</h1>
         <div className="explore-marquee">
  <div className="explore-marquee-track">
    <p className="explore-marquee-text">
      🎂 Discover our delicious menu featuring creamy cakes, tempting sweets 🍬, spicy chat items 🌶️, refreshing juices 🧃, thick milkshakes 🥤, flavorful Chinese 🍜, cheesy pizzas 🍕, and juicy burgers 🍔 – all in one place!
    </p>
    <p className="explore-marquee-text">
      🎂 Discover our delicious menu featuring creamy cakes, tempting sweets 🍬, spicy chat items 🌶️, refreshing juices 🧃, thick milkshakes 🥤, flavorful Chinese 🍜, cheesy pizzas 🍕, and juicy burgers 🍔 – all in one place!
    </p>
  </div>
</div>

         <div className='explore-menu-list'>
            {menu_list.map((item,index)=>{
                return(
                    <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className='explore-menu-list-item'>
                        <img className={category===item.menu_name?"active":""} src={item.menu_image} alt="" />
                        <p>{item.menu_name}</p>
                    </div>
                )
            })}
            </div>   
            <hr />  
    </div>
  )
}

export default ExploreMenu
