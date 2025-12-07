// Hàm tính số ngày còn lại từ deadline
export const daysLeft = (deadline) => {
    const difference = new Date(deadline).getTime() - Date.now();
    // Chuyển đổi mili-giây sang ngày
    const remainingDays = difference / (1000 * 3600 * 24);
    
    // Nếu đã qua hạn thì trả về 0, ngược lại làm tròn số ngày
    if(remainingDays < 0) return 0;
    return remainingDays.toFixed(0);
};

// Hàm rút gọn địa chỉ ví (VD: 0x1234...abcd)
export const shortenAddress = (address) => {
    if(!address) return "";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}