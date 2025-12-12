import React from "react";
import HeaderJustLogo from "../../components/layouts/header-logo.jsx";
import TitleSection from "../../components/title-section.jsx";
import BookingForm from "./sections/booking-form.jsx";
import ContactBox from "./sections/contact-box.jsx";
import Footer from "../../components/layouts/footer.jsx";

const BookingPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center">
      {/* Header */}
      <HeaderJustLogo />

      <div className="body flex flex-col w-full max-w-[1240px] gap-12  mb-16">
        {/* Title Section */}
        {/* <TitleSection
          title={"Đặt lịch xăm"}
          subtitle={"Điền vào form dưới đây"}
        /> */}

        {/* Main Container */}
        <div className="w-full flex justify-center px-24">
          <div className="flex flex-row gap-8 w-full">
            {/* Form Card */}
            <div className="flex-1">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-700/50 rounded-2xl p-8 backdrop-blur-sm shadow-2xl shadow-black/50 hover:border-gray-600/50 transition-all duration-300">
                <h3 className="text-xl font-bold text-[#FEAE3F] mb-6 flex items-center gap-2">
                  Thông tin đặt lịch
                </h3>
                <BookingForm />
              </div>
            </div>

            {/* Contact Card
            <div className="flex-1">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-700/50 rounded-2xl p-8 backdrop-blur-sm shadow-2xl shadow-black/50 hover:border-gray-600/50 transition-all duration-300">
                <h3 className="text-xl font-bold text-[#FEAE3F] mb-6 flex items-center gap-2">
                  Liên hệ với chúng tôi
                </h3>
                <ContactBox />
              </div>
            </div> */}
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default BookingPage;
