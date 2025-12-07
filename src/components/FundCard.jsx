import React from 'react';
import { daysLeft, shortenAddress } from '../utils';

// Ảnh mặc định (Blockchain Abstract) - Dùng khi ảnh gốc bị lỗi
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop";

const FundCard = ({ owner, title, description, target, deadline, amountCollected, image, handleClick }) => {
  const remainingDays = daysLeft(deadline);
  
  // Logic tính phần trăm để hiện thanh màu xanh
  const progress = Math.min((amountCollected / target) * 100, 100);

  return (
    <div 
      className="sm:w-[288px] w-full rounded-[20px] bg-[#1c1c24] cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_30px_-10px_rgba(0,0,0,0.5)] group" 
      onClick={handleClick}
    >
      {/* 1. Phần Ảnh (Có xử lý lỗi) */}
      <div className="w-full h-[158px] overflow-hidden rounded-t-[20px]">
        <img 
          src={image || DEFAULT_IMAGE} 
          alt="fund" 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => { e.target.onerror = null; e.target.src = DEFAULT_IMAGE; }}
        />
      </div>

      <div className="flex flex-col p-4">
        {/* 2. Tiêu đề & Mô tả */}
        <div className="flex flex-col gap-[10px] mb-[15px]">
           {/* Folder Icon nhỏ xinh + Category (Giả lập) */}
           <div className="flex flex-row items-center gap-2">
              <img src="https://img.icons8.com/fluency-systems-regular/48/808191/folder-invoices--v1.png" alt="tag" className="w-[17px] h-[17px] object-contain"/>
              <p className="font-epilogue font-medium text-[12px] text-[#808191]">Education</p>
           </div>

           <div className="block h-[55px]">
              <h3 className="font-epilogue font-semibold text-[16px] text-white text-left leading-[26px] truncate group-hover:text-[#1dc071] transition-colors">{title}</h3>
              <p className="mt-[5px] font-epilogue font-normal text-[#808191] text-left leading-[18px] line-clamp-2">{description}</p>
           </div>
        </div>

        {/* 3. Thanh tiến độ nhỏ trên Card */}
        <div className="w-full bg-[#2c2f32] h-[5px] rounded-full mb-3">
             <div className="h-full bg-[#1dc071] rounded-full" style={{ width: `${progress}%` }}></div>
        </div>

        {/* 4. Thông số Footer */}
        <div className="flex justify-between flex-wrap gap-2">
          <div className="flex flex-col">
            <h4 className="font-epilogue font-semibold text-[14px] text-[#b2b3bd] leading-[22px]">{amountCollected} ETH</h4>
            <p className="mt-[3px] font-epilogue font-normal text-[12px] leading-[18px] text-[#808191] sm:max-w-[120px] truncate">Đã góp / {target}</p>
          </div>
          <div className="flex flex-col text-right">
            <h4 className="font-epilogue font-semibold text-[14px] text-[#b2b3bd] leading-[22px]">{remainingDays}</h4>
            <p className="mt-[3px] font-epilogue font-normal text-[12px] leading-[18px] text-[#808191] sm:max-w-[120px] truncate">Ngày còn lại</p>
          </div>
        </div>

        {/* 5. Người tạo */}
        <div className="flex items-center mt-[20px] gap-[12px] border-t border-[#2c2f32] pt-3">
          <div className="w-[30px] h-[30px] rounded-full flex justify-center items-center bg-[#13131a] border border-[#2c2f32]">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/user-male-circle.png" alt="user" className="w-1/2 h-1/2 object-contain"/>
          </div>
          <p className="flex-1 font-epilogue font-normal text-[12px] text-[#808191] truncate">
            bởi <span className="text-[#b2b3bd] hover:text-[#1dc071]">{shortenAddress(owner)}</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default FundCard;