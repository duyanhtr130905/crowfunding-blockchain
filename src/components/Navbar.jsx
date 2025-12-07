import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CrowdFundingContext } from '../context/CrowdFundingContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { connectWallet, currentAccount, setSearch } = useContext(CrowdFundingContext);

  return (
    <div className="flex md:flex-row flex-col-reverse justify-between mb-[35px] gap-6">
      {/* Search Bar - Glassmorphism Style */}
      <div className="lg:flex-1 flex flex-row max-w-[458px] py-2 pl-4 pr-2 h-[52px] bg-[#1c1c24] rounded-[100px] border border-[#2c2f32] focus-within:border-[#1dc071] transition-colors">
        <input 
            type="text" 
            placeholder="Tìm kiếm dự án, ý tưởng..." 
            className="flex w-full font-epilogue font-normal text-[14px] placeholder:text-[#4b5264] text-white bg-transparent outline-none" 
            onChange={(e) => setSearch(e.target.value)}
        />
        <div className="w-[72px] h-full rounded-[20px] bg-[#1dc071] flex justify-center items-center cursor-pointer hover:bg-[#169659] transition-all shadow-lg shadow-[#1dc071]/20">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/search--v1.png" className="w-[15px] h-[15px] object-contain"/>
        </div>
      </div>

      {/* Connect Button & Profile */}
      <div className="sm:flex hidden flex-row justify-end gap-4">
        <button 
            type="button"
            className={`font-epilogue font-semibold text-[16px] leading-[26px] text-white min-h-[52px] px-6 rounded-[10px] transition-all duration-300 ${currentAccount ? 'bg-[#2c2f32] text-[#1dc071] border border-[#1dc071]' : 'bg-[#8c6dfd] hover:bg-[#7555e6] shadow-lg shadow-[#8c6dfd]/30'}`}
            onClick={() => {
                if(!currentAccount) connectWallet();
            }}
        >
          {currentAccount ? `${currentAccount.slice(0, 6)}...${currentAccount.slice(-4)}` : 'Kết nối Ví'}
        </button>

        <Link to="/profile">
          <div className="w-[52px] h-[52px] rounded-full bg-[#2c2f32] flex justify-center items-center cursor-pointer border border-[#2c2f32] hover:border-[#1dc071] transition-all">
            <img src="https://img.icons8.com/fluency/48/null/cat-profile.png" alt="user" className="w-[60%] h-[60%] object-cover rounded-full" />
          </div>
        </Link>
      </div>
    </div>
  )
}

export default Navbar;