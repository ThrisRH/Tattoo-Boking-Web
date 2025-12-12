import React from "react";

import about1 from "../../../image/about1.png";
import about2 from "../../../image/about2.png";
import about3 from "../../../image/about3.png";
import about4 from "../../../image/about4.png";
import about5 from "../../../image/about5.png";
import about6 from "../../../image/about6.png";
import ImgContainer from "../../../components/img-container.jsx";
import ContentBlock from "../../../components/content-block.jsx";
import Button from "../../../components/button.jsx";

const about = () => {
  return (
    <div className="flex flex-col container gap-3 w-full items-start">
      <div className="title flex flex-col gap-3">
        <p className="h0">DỊCH VỤ</p>
        <p className="body3 text-primary">XĂM NGHỆ THUẬT</p>
      </div>
      <div className="content w-full flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row content-card w-full gap-[72px]">
          {/* Gọi khung chứa các image và truyền vào props 2 ảnh */}
          <ImgContainer Art1={about1} Art2={about2} />

          <div className="flex flex-1 flex-col gap-[42px] justify-center">
            <p className="body2 text-[#D9D9D9]">
              “ Xăm nghệ thuật là nơi tôi biến câu chuyện và cá tính của bạn
              thành những đường mực độc nhất. Mỗi tác phẩm được thực hiện theo
              phong cách riêng của tôi — tỉ mỉ, tinh tế và luôn đặt sự an toàn
              lên hàng đầu — để đảm bảo hình xăm không chỉ đẹp mà còn mang dấu
              ấn cá nhân không thể trộn lẫn “
            </p>

            <Button variant="solid" name={"Xem thêm"} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default about;
