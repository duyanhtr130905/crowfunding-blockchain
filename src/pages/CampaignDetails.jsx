import React, { useState, useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ethers } from 'ethers';

import { CrowdFundingContext } from '../context/CrowdFundingContext';
import CountBox from '../components/CountBox';
import Loader from '../components/Loader';
import { daysLeft } from '../utils';

const CampaignDetails = () => {
  const { state } = useLocation(); // Nhận dữ liệu campaign được truyền từ trang chủ
  const navigate = useNavigate();
  const { donate, withdraw, getDonations, contract, currentAccount } = useContext(CrowdFundingContext);

  const [isLoading, setIsLoading] = useState(false);
  const [amount, setAmount] = useState('');
  const [donators, setDonators] = useState([]); // Danh sách người donate

  const remainingDays = daysLeft(state.deadline);

  // Hàm lấy danh sách người donate
  const fetchDonators = async () => {
    const data = await getDonations(state.pId);
    setDonators(data);
  }

  useEffect(() => {
    if(contract) fetchDonators();
  }, [contract, currentAccount]);

  // Xử lý khi bấm nút Donate
  const handleDonate = async () => {
    setIsLoading(true);
    try {
        await donate(state.pId, amount); 
        navigate('/'); // Thành công về trang chủ
    } catch (error) {
        console.log(error);
        alert("Lỗi Donate (Xem console)");
    }
    setIsLoading(false);
  }

  const handleWithdraw = async () => {
    setIsLoading(true);
    try {
      await withdraw(state.pId);
      navigate('/'); // Rút xong về trang chủ
    } catch (error) {
      console.log(error);
      alert("Lỗi: Không thể rút tiền.\nNguyên nhân có thể do: Chưa đạt mục tiêu hoặc Bạn không phải chủ dự án.");
    }
    setIsLoading(false);
  }

  console.log("Ví đang kết nối (Current):", currentAccount);
  console.log("Chủ dự án (Owner):", state.owner);

  return (
    <div>
      {/* Hiển thị Loader khi đang xử lý giao dịch */}
      {isLoading && <Loader />}

      {/* --- PHẦN TRÊN: ẢNH & THỐNG KÊ --- */}
      <div className="w-full flex md:flex-row flex-col mt-10 gap-[30px]">
        {/* Cột Trái: Ảnh và Thanh tiến độ */}
        <div className="flex-1 flex-col">
          <img src={state.image} alt="campaign" className="w-full h-[410px] object-cover rounded-xl"/>
          <div className="relative w-full h-[5px] bg-[#3a3a43] mt-2 rounded-full">
            <div 
                className="absolute h-full bg-[#4acd8d] rounded-full" 
                style={{ width: `${Math.min((state.amountCollected / state.target) * 100, 100)}%`, maxWidth: '100%' }}
            >
            </div>
          </div>
        </div>

        {/* Cột Phải: Số liệu thống kê (CountBox) */}
        <div className="flex md:w-[150px] w-full flex-wrap justify-between gap-[30px]">
          <CountBox title="Ngày còn lại" value={remainingDays} />
          <CountBox title={`Đã góp (ETH)`} value={state.amountCollected} />
          <CountBox title="Tổng người góp" value={donators.length} />
        </div>
      </div>

      {/* --- PHẦN DƯỚI: THÔNG TIN CHI TIẾT & FORM XỬ LÝ --- */}
      <div className="mt-[60px] flex lg:flex-row flex-col gap-5">
        
        {/* CỘT TRÁI DƯỚI: THÔNG TIN CHI TIẾT */}
        <div className="flex-[2] flex flex-col gap-[40px]">
            {/* Người tạo */}
            <div>
                <h4 className="font-epilogue font-semibold text-[18px] text-white uppercase">Người tạo</h4>
                <div className="mt-[20px] flex flex-row items-center flex-wrap gap-[14px]">
                    <div className="w-[52px] h-[52px] flex items-center justify-center rounded-full bg-[#2c2f32] cursor-pointer">
                        <img src="https://img.icons8.com/ios-filled/50/ffffff/user-male-circle.png" alt="user" className="w-[60%] h-[60%] object-contain"/>
                    </div>
                    <div>
                        <h4 className="font-epilogue font-semibold text-[14px] text-white break-all">{state.owner}</h4>
                        <p className="mt-[4px] font-epilogue font-normal text-[12px] text-[#808191]">10 Campaigns</p>
                    </div>
                </div>
            </div>

            {/* Câu chuyện */}
            <div>
                <h4 className="font-epilogue font-semibold text-[18px] text-white uppercase">Câu chuyện</h4>
                <div className="mt-[20px]">
                    <p className="font-epilogue font-normal text-[16px] text-[#808191] leading-[26px] text-justify">{state.description}</p>
                </div>
            </div>

            {/* Danh sách nhà hảo tâm */}
            <div>
                <h4 className="font-epilogue font-semibold text-[18px] text-white uppercase">Nhà hảo tâm</h4>
                <div className="mt-[20px] flex flex-col gap-4 max-h-[200px] overflow-y-auto">
                    {donators.length > 0 ? donators.map((item, index) => (
                        <div key={`${item.donator}-${index}`} className="flex justify-between items-center gap-4">
                            <p className="font-epilogue font-normal text-[16px] text-[#b2b3bd] leading-[26px] break-ll">{index + 1}. {item.donator}</p>
                            <p className="font-epilogue font-normal text-[16px] text-[#808191] leading-[26px] break-ll">{item.donation} ETH</p>
                        </div>
                    )) : (
                        <p className="font-epilogue font-normal text-[16px] text-[#808191] leading-[26px] text-justify">Chưa có ai ủng hộ. Hãy là người đầu tiên!</p>
                    )}
                </div>
            </div>
        </div>

        {/* CỘT PHẢI DƯỚI: FORM DONATE HOẶC WITHDRAW (LOGIC QUAN TRỌNG) */}
        <div className="flex-1">
            <h4 className="font-epilogue font-semibold text-[18px] text-white uppercase">
                {currentAccount === state.owner ? 'Quản lý dự án' : 'Ủng hộ dự án'}
            </h4>   
            
            <div className="mt-[20px] flex flex-col p-4 bg-[#1c1c24] rounded-[10px]">
                
                {/* LOGIC CHECK: Nếu là Chủ dự án -> Hiện nút Rút tiền */}
                {currentAccount && state.owner && currentAccount.toLowerCase() === state.owner.toLowerCase() ? (
                    <div className="flex flex-col gap-4">
                        <p className="font-epilogue font-medium text-[16px] text-[#808191] text-center">
                           Bạn là chủ sở hữu của chiến dịch này.
                        </p>
                        
                        <div className="p-4 bg-[#13131a] rounded-[10px]">
                            <h4 className="font-epilogue font-semibold text-[14px] leading-[22px] text-white">Lưu ý quan trọng:</h4>
                            <p className="mt-[10px] font-epilogue font-normal text-[14px] text-[#808191]">
                                Theo quy định Smart Contract, bạn chỉ có thể rút tiền khi số tiền ủng hộ <b>đạt hoặc vượt qua mục tiêu</b>.
                            </p>
                        </div>

                        <button 
                            type="button"
                            className="w-full btn bg-[#e91e63] h-[52px] rounded-[10px] font-epilogue font-semibold text-[16px] text-white min-h-[52px] px-4 hover:bg-[#d81b60] transition-all"
                            onClick={handleWithdraw}
                        >
                            Rút toàn bộ tiền về ví
                        </button>
                    </div>
                ) : (
                    /* Ngược lại: Nếu là Người lạ -> Hiện Form Donate */
                    <div>
                        <p className="font-epilogue font-medium text-[20px] leading-[30px] text-center text-[#808191]">
                            Hãy góp sức vì cộng đồng
                        </p>
                        <div className="mt-[30px]">
                            <input 
                                type="number"
                                placeholder="VD: 0.1 ETH"
                                step="0.01"
                                className="w-full py-[10px] sm:px-[20px] px-[15px] outline-none border-[1px] border-[#3a3a43] bg-transparent font-epilogue text-white text-[18px] leading-[30px] placeholder:text-[#4b5264] rounded-[10px]"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                            
                            <div className="my-[20px] p-4 bg-[#13131a] rounded-[10px]">
                                <h4 className="font-epilogue font-semibold text-[14px] leading-[22px] text-white">Hãy tin tưởng vào dự án.</h4>
                                <p className="mt-[20px] font-epilogue font-normal text-[14px] leading-[22px] text-[#808191]">Ủng hộ là không hoàn lại, hãy cân nhắc kỹ.</p>
                            </div>

                            <button 
                                type="button"
                                className="w-full btn bg-[#8c6dfd] h-[52px] rounded-[10px] font-epilogue font-semibold text-[16px] text-white min-h-[52px] px-4"
                                onClick={handleDonate}
                            >
                                Donate Ngay
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  )
}

export default CampaignDetails;