import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CrowdFundingContext } from '../context/CrowdFundingContext';
import FundCard from '../components/FundCard';

const Profile = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [campaigns, setCampaigns] = useState([]);

  const { getCampaigns, currentAccount } = useContext(CrowdFundingContext);

  const fetchCampaigns = async () => {
    setIsLoading(true);
    if(currentAccount) {
        const data = await getCampaigns();
        // LỌC: Chỉ lấy campaign do mình tạo ra
        const myCampaigns = data.filter(campaign => campaign.owner.toLowerCase() === currentAccount.toLowerCase());
        setCampaigns(myCampaigns);
    }
    setIsLoading(false);
  }

  useEffect(() => {
    fetchCampaigns();
  }, [currentAccount]);

  return (
    <div>
      <h1 className="font-epilogue font-semibold text-[18px] text-white text-left">
        Dự án của tôi ({campaigns.length})
      </h1>

      <div className="flex flex-wrap mt-[20px] gap-[26px]">
        {isLoading && <p className="text-[#808191]">⏳ Đang tải...</p>}
        {!isLoading && campaigns.length === 0 && <p className="text-[#808191]">Bạn chưa tạo dự án nào.</p>}

        {!isLoading && campaigns.length > 0 && campaigns.map((campaign) => (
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

export default Profile;