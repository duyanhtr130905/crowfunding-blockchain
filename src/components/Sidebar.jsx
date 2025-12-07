import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Icon = ({ styles, name, imgUrl, isActive, disabled, handleClick }) => (
  <div 
    className={`w-[48px] h-[48px] rounded-[10px] ${isActive && isActive === name && 'bg-[#2c2f32]'} flex justify-center items-center ${!disabled && 'cursor-pointer'} ${styles} hover:bg-[#3a3a43] transition-all duration-200`} 
    onClick={handleClick}
  >
    <img src={imgUrl} alt="fund_logo" className={`w-1/2 h-1/2 ${isActive !== name && 'grayscale'}`} />
  </div>
);

const navlinks = [
  { name: 'dashboard', imgUrl: 'https://img.icons8.com/fluency-systems-filled/48/ffffff/dashboard-layout.png', link: '/' },
  { name: 'create-campaign', imgUrl: 'https://img.icons8.com/fluency-systems-filled/48/ffffff/add.png', link: '/create-campaign' },
  { name: 'profile', imgUrl: 'https://img.icons8.com/fluency-systems-filled/48/ffffff/guest-male.png', link: '/' }, // Tạm thời link về Home
  { name: 'logout', imgUrl: 'https://img.icons8.com/fluency-systems-filled/48/ffffff/exit.png', link: '/', disabled: true },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState('dashboard');

  return (
    <div className="flex flex-col justify-between items-center sticky top-5 h-[90vh]">
      {/* Logo Brand */}
      <Link to="/">
        <div className="w-[52px] h-[52px] bg-[#2c2f32] rounded-[10px] flex justify-center items-center cursor-pointer shadow-lg hover:scale-105 transition-transform">
           {/* Icon tia sét hoặc logo brand */}
           <img src="https://img.icons8.com/fluency/48/null/blockchain-new-logo.png" alt="logo" className="w-[60%] h-[60%]" />
        </div>
      </Link>

      {/* Menu Chính */}
      <div className="flex-1 flex flex-col justify-between items-center bg-[#1c1c24] rounded-[20px] w-[76px] py-4 mt-12 shadow-xl border border-[#2c2f32]">
        <div className="flex flex-col justify-center items-center gap-3">
          {navlinks.map((link) => (
            <Icon 
              key={link.name}
              {...link}
              isActive={isActive}
              handleClick={() => {
                if(!link.disabled) {
                  setIsActive(link.name);
                  navigate(link.link);
                }
              }}
            />
          ))}
        </div>
        
        {/* Nút Settings/Theme */}
        <div className="border-t border-[#2c2f32] w-full flex justify-center pt-4">
             <Icon styles="bg-[#1c1c24]" imgUrl="https://img.icons8.com/fluency-systems-filled/48/ffffff/sun.png" />
        </div>
      </div>
    </div>
  )
}

export default Sidebar;