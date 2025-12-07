import React from 'react';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-10 h-screen bg-[rgba(0,0,0,0.7)] flex items-center justify-center flex-col">
      <img src="https://img.icons8.com/ios-filled/50/4acd8d/spinner-frame-5.png" alt="loader" className="w-[100px] h-[100px] object-contain animate-spin"/>
      <p className="mt-[20px] font-epilogue font-bold text-[20px] text-white text-center">Đang xử lý giao dịch... <br /> Vui lòng đợi...</p>
    </div>
  )
}

export default Loader;