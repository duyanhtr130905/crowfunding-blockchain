import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ethers } from 'ethers';

import { CrowdFundingContext } from '../context/CrowdFundingContext';
import FormField from '../components/FormField';

const CreateCampaign = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { createCampaign } = useContext(CrowdFundingContext);

  // State lưu trữ dữ liệu form
  const [form, setForm] = useState({
    name: '',
    title: '',
    description: '',
    target: '', 
    deadline: '',
    image: ''
  });

  // Xử lý khi người dùng nhập liệu
  const handleFormFieldChange = (fieldName, e) => {
    setForm({ ...form, [fieldName]: e.target.value })
  }

  // Xử lý khi bấm nút Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check đơn giản
    if(!form.name || !form.title || !form.description || !form.target || !form.deadline || !form.image) {
        alert("Vui lòng điền đầy đủ thông tin!");
        return;
    }

    setIsLoading(true);
    
    try {
        // Gọi hàm từ Context (Tương tác với Blockchain)
        await createCampaign({
            ...form, 
            target: form.target // Đơn vị ETH
        });
        
        setIsLoading(false);
        navigate('/'); // Thành công thì quay về trang chủ
    } catch (error) {
        console.log(error);
        alert("Có lỗi xảy ra, vui lòng kiểm tra Console");
        setIsLoading(false);
    }
  }

  return (
    // THAY ĐỔI CSS Ở ĐÂY:
    <div className="bg-[#1c1c24] flex justify-center items-center flex-col rounded-[10px] sm:p-10 p-4 w-full"> 
      {/* Header Loading */}
      {isLoading && <div className="text-white mb-4 animate-pulse bg-[#e91e63] px-4 py-2 rounded-lg">🐢 Đang chờ xác nhận trên Metamask...</div>}

      <div className="flex justify-center items-center p-[16px] sm:min-w-[380px] bg-[#3a3a43] rounded-[10px] shadow-lg">
        <h1 className="font-epilogue font-bold sm:text-[25px] text-[18px] leading-[38px] text-white">🚀 Bắt đầu chiến dịch mới</h1>
      </div>

      <form onSubmit={handleSubmit} className="w-full mt-[65px] flex flex-col gap-[30px]">
        {/* Hàng 1: Full width trên mobile, chia đôi trên PC */}
        <div className="flex flex-wrap gap-[40px]">
          <FormField 
            labelName="Tên của bạn *"
            placeholder="VD: Nguyễn Văn A"
            inputType="text"
            value={form.name}
            handleChange={(e) => handleFormFieldChange('name', e)}
          />
          <FormField 
            labelName="Tiêu đề chiến dịch *"
            placeholder="VD: Xây trường học vùng cao"
            inputType="text"
            value={form.title}
            handleChange={(e) => handleFormFieldChange('title', e)}
          />
        </div>

        {/* ... (Các phần FormField khác giữ nguyên code cũ) ... */}
        
        {/* Nút Submit làm to ra cho đẹp */}
        <div className="flex justify-center items-center mt-[40px]">
            <button 
                type="submit"
                className="btn bg-[#1dc071] w-full sm:w-auto px-8 py-4 rounded-[10px] font-bold text-white text-lg hover:bg-[#169659] transition-all shadow-lg hover:shadow-[#1dc071]/40"
            >
                {isLoading ? "Đang xử lý..." : "Khởi tạo chiến dịch ngay"}
            </button>
        </div>
      </form>
    </div>
  )
}

export default CreateCampaign;