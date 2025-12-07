import React, { useState, useEffect, createContext } from 'react';
import { ethers } from 'ethers';

// Import file ABI bạn vừa tạo ở bước trước
import { abi } from './CrowdFunding.json';

// --- CẤU HÌNH ---
// Sau này khi deploy thật, bạn sẽ thay địa chỉ contract của bạn vào đây
// Hiện tại cứ để trống hoặc điền tạm 1 chuỗi bất kỳ
// Vite dùng import.meta.env để đọc
    const contractAddress = import.meta.env.VITE_CONTRACT_ADDRESS;
    // eslint-disable-next-line react-refresh/only-export-components
    export const CrowdFundingContext = createContext();

export const CrowdFundingProvider = ({ children }) => {
    const [currentAccount, setCurrentAccount] = useState('');
    const [search, setSearch] = useState('');
    // --- 1. KẾT NỐI VỚI SMART CONTRACT ---
    const fetchContract = async (signerOrProvider) => {
        // Tạo đối tượng Contract từ ethers
        const contract = new ethers.Contract(contractAddress, abi, signerOrProvider);
        return contract;
    }

    // --- 2. KẾT NỐI VÍ METAMASK ---
    const connectWallet = async () => {
        try {
            if (!window.ethereum) return alert("Vui lòng cài đặt Metamask!");

            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            setCurrentAccount(accounts[0]);
            console.log("Đã kết nối ví:", accounts[0]);
        } catch (error) {
            console.log("Lỗi kết nối ví:", error);
        }
    };

    const checkIfWalletIsConnected = async () => {
        try {
            if (!window.ethereum) return console.log("Cài Metamask đi bạn ơi!");

            const accounts = await window.ethereum.request({ method: 'eth_accounts' });

            if (accounts.length) {
                setCurrentAccount(accounts[0]);
            } else {
                console.log("Không tìm thấy tài khoản nào");
            }
        } catch (error) {
            console.log("Lỗi kiểm tra ví:", error);
        }
    };

    // --- 3. HÀM TẠO CAMPAIGN (GỌI SMART CONTRACT) ---
    const createCampaign = async (form) => {
        const { title, description, target, deadline, image } = form;
        if (image.length > 300 || image.startsWith('data:image')) {
            alert("Lỗi: Link ảnh quá dài hoặc là file ảnh trực tiếp!\nVui lòng chỉ dùng URL ngắn (VD: Imgur, Unsplash).");
            throw new Error("Image URL too long");
        }
        // Kết nối Signer (người ký giao dịch)
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const contract = await fetchContract(signer);

        try {
            // Gọi hàm createCampaign trong Smart Contract
            // Lưu ý: target đang là ETH, cần đổi sang Wei
            const transaction = await contract.createCampaign(
                currentAccount, // owner
                title,
                description,
                ethers.parseUnits(target, 18), 
                new Date(deadline).getTime(), // deadline (timestamp)
                image
            );

            await transaction.wait();
            console.log("Tạo campaign thành công!");
        } catch (error) {
            console.log("Lỗi tạo campaign:", error);
        }
    }

    // --- 4. HÀM LẤY DANH SÁCH CAMPAIGN ---
    const getCampaigns = async () => {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const contract = await fetchContract(provider);

        const campaigns = await contract.getCampaigns();

        // Format lại dữ liệu cho đẹp để hiển thị
        const parsedCampaigns = campaigns.map((campaign, i) => ({
            owner: campaign.owner,
            title: campaign.title,
            description: campaign.description,
            target: ethers.formatEther(campaign.target.toString()),
            deadline: Number(campaign.deadline),
            amountCollected: ethers.formatEther(campaign.amountCollected.toString()),
            image: campaign.image,
            pId: i
        }));

        return parsedCampaigns;
    }

    // --- 5. HÀM DONATE ---
    const donate = async (pId, amount) => {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const contract = await fetchContract(signer);

        const campaignData = await contract.donateToCampaign(pId, { 
            value: ethers.parseEther(amount) 
        });

        await campaignData.wait();
        return campaignData;
    }

    // --- 6. HÀM LẤY DANH SÁCH NGƯỜI ĐÃ DONATE ---
    const getDonations = async (pId) => {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const contract = await fetchContract(provider);

        const donations = await contract.getDonators(pId);
        const numberOfDonations = donations[0].length;

        const parsedDonations = [];

        for(let i = 0; i < numberOfDonations; i++) {
            parsedDonations.push({
                donator: donations[0][i],
                donation: ethers.formatEther(donations[1][i].toString())
            })
        }

        return parsedDonations;
    }

    // --- 7. HÀM RÚT TIỀN (CHỈ DÀNH CHO CREATOR) ---
    const withdraw = async (pId) => {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const contract = await fetchContract(signer);

        const transaction = await contract.withdrawFunds(pId);
        
        console.log("Đang rút tiền...");
        await transaction.wait();
        console.log("Rút tiền thành công!");
    }

    useEffect(() => {
    checkIfWalletIsConnected();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <CrowdFundingContext.Provider
            value={{
                connectWallet,
                currentAccount,
                createCampaign,
                getCampaigns,
                donate,
                getDonations,
                withdraw,
                search,
                setSearch
            }}
        >
            {children}
        </CrowdFundingContext.Provider>
    );
};