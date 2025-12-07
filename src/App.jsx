import React, { useState, useEffect, useContext } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom'; // Chỉ import 1 lần ở đây

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import CreateCampaign from './pages/CreateCampaign';
import CampaignDetails from './pages/CampaignDetails'; // Import trang chi tiết
import FundCard from './components/FundCard';
import Profile from './pages/Profile'; // Import trang Profile mới
import { CrowdFundingContext } from './context/CrowdFundingContext';

// --- COMPONENT TRANG CHỦ ---
const Home = () => {
  const navigate = useNavigate(); // Khởi tạo hook điều hướng
  const [isLoading, setIsLoading] = useState(false);
  const [campaigns, setCampaigns] = useState([]);

  const { getCampaigns, currentAccount, search } = useContext(CrowdFundingContext);

  const fetchCampaigns = async () => {
    setIsLoading(true);
    if(currentAccount) {
        try {
            const data = await getCampaigns();
            setCampaigns(data);
        } catch (error) {
            console.log("Lỗi lấy campaign:", error);
        }
    }
    setIsLoading(false);
  }

  const filteredCampaigns = campaigns.filter((campaign) => 
      campaign.title.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    fetchCampaigns();
  }, [currentAccount]);

  return (
    <div>
      <h1 className="font-epilogue font-semibold text-[18px] text-white text-left">
        {isLoading ? "Đang tải..." : `Kết quả tìm kiếm (${filteredCampaigns.length})`}
      </h1>

      <div className="flex flex-wrap mt-[20px] gap-[26px]">
        {isLoading && <p className="text-[#808191]">⏳ Đang đồng bộ...</p>}

        {!isLoading && filteredCampaigns.length === 0 && (
          <p className="text-[#808191]">Không tìm thấy chiến dịch nào khớp với "{search}".</p>
        )}

        {/* Render danh sách ĐÃ LỌC (filteredCampaigns) thay vì campaigns gốc */}
        {!isLoading && filteredCampaigns.length > 0 && filteredCampaigns.map((campaign) => (
          <FundCard 
            key={campaign.pId}
            {...campaign}
            handleClick={() => navigate(`/campaign-details/${campaign.title}`, { state: campaign })}
          />
        ))}
      </div>
    </div>
  )
}

// --- COMPONENT APP CHÍNH ---
const App = () => {
  return (
    <div className="relative sm:p-4 p-4 bg-[#13131a] min-h-screen flex flex-row overflow-hidden">
      <div className="sm:flex hidden mr-10 relative">
        <Sidebar />
      </div>

      <div className="flex-1 max-sm:w-full sm:pr-5 overflow-y-auto h-screen pb-10">
        <Navbar />

        <div className="mt-8">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/create-campaign" element={<CreateCampaign />} />
                {/* Route cho trang chi tiết */}
                <Route path="/campaign-details/:id" element={<CampaignDetails />} />
                <Route path="/profile" element={<Profile />} />
            </Routes>
        </div>
      </div>
    </div>
  )
}

export default App;