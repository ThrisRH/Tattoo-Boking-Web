import React, { useState } from "react";
import Input, {
  DateTimePicker,
  InputArea,
} from "../../../components/input.jsx";
import { ButtonSolidConfirm } from "../../../components/button-solid.jsx";
import Loader from "../../../components/loader.jsx";

const BookingForm = () => {
  const [name, setName] = useState("");
  const [gmail, setGmail] = useState("");
  const [phone, setPhone] = useState("");
  const [idea, setNote] = useState("");
  const [datetime, setSelectedDate] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [focusedField, setFocusedField] = useState(null);

  // Mock API function - simulates API call with delay
  const mockBookingAPI = async (bookingData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate success (80% chance) or error (20% chance)
        if (Math.random() > 0.2) {
          resolve({
            success: true,
            message: "Đặt lịch thành công! Chúng tôi sẽ liên hệ với bạn sớm.",
            bookingId: `BOOKING-${Date.now()}`,
            data: bookingData,
          });
        } else {
          reject(new Error("Lỗi kết nối. Vui lòng thử lại."));
        }
      }, 2000); // 2 second delay
    });
  };

  // Chọn ngày
  const handleConfirm = () => {
    if (datetime) {
    } else {
      console.error("Hãy chọn ngày giờ");
    }
  };

  // Lấy dữ liệu
  const collectData = async (e) => {
    e.preventDefault();

    // Validate form
    if (!name || !gmail || !phone || !datetime || !idea) {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus(null), 3000);
      return;
    }

    setIsLoading(true);
    setSubmitStatus(null);

    try {
      const bookingData = {
        name,
        gmail,
        phone,
        datetime,
        idea,
      };

      // Use mock API instead of real API
      const result = await mockBookingAPI(bookingData);
      console.log("Data saved:", result);

      // Success state
      setSubmitStatus("success");

      // Reset form after success
      setTimeout(() => {
        setName("");
        setGmail("");
        setPhone("");
        setNote("");
        setSelectedDate(null);
        setSubmitStatus(null);
      }, 2000);
    } catch (error) {
      console.error("Error collecting data:", error);
      setSubmitStatus("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={collectData} className="relative w-full">
      {isLoading && (
        <div className="absolute inset-0 bg-black bg-opacity-40 rounded-2xl flex items-center justify-center z-40 backdrop-blur-sm">
          <Loader size="md" />
        </div>
      )}

      {/* Success Message */}
      {submitStatus === "success" && (
        <div className="mb-4 p-4 bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/50 rounded-xl text-green-400 text-center font-semibold animate-pulse shadow-lg shadow-green-500/10">
          <span className="text-lg">✓</span> Đặt lịch thành công! Cảm ơn bạn.
        </div>
      )}

      {/* Error Message */}
      {submitStatus === "error" && (
        <div className="mb-4 p-4 bg-gradient-to-r from-red-600/20 to-pink-600/20 border border-red-500/50 rounded-xl text-red-400 text-center font-semibold shadow-lg shadow-red-500/10">
          <span className="text-lg">✗</span> Vui lòng điền đầy đủ thông tin
        </div>
      )}

      {/* Form Fields Container */}
      <div className="space-y-6">
        {/* Name Field */}
        <Input
          label="Họ và tên"
          id={"Name"}
          placeholder={"Nhập tên của bạn"}
          value={name}
          onChange={(e) => setName(e.target.value)}
          onFocus={() => setFocusedField("name")}
          onBlur={() => setFocusedField(null)}
          disabled={isLoading}
          className={focusedField === "name" ? "ring-2 ring-[#FEAE3F]" : ""}
        />

        {/* Email Field */}
        <Input
          label="Email"
          id={"GmailAddress"}
          placeholder={"abc@gmail.com"}
          value={gmail}
          onChange={(e) => setGmail(e.target.value)}
          onFocus={() => setFocusedField("email")}
          onBlur={() => setFocusedField(null)}
          disabled={isLoading}
          className={focusedField === "email" ? "ring-2 ring-[#FEAE3F]" : ""}
        />

        {/* Phone Field */}
        <Input
          label="Số điện thoại"
          id={"PhoneNumber"}
          placeholder={"098 123 4567"}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onFocus={() => setFocusedField("phone")}
          onBlur={() => setFocusedField(null)}
          disabled={isLoading}
          className={focusedField === "phone" ? "ring-2 ring-[#FEAE3F]" : ""}
        />
        {/* Date Time Field */}
        <DateTimePicker
          label="Ngày & Giờ xăm"
          selectedDate={datetime}
          setSelectedDate={setSelectedDate}
          disabled={isLoading}
          className={focusedField === "datetime" ? "ring-2 ring-[#FEAE3F]" : ""}
        />

        {/* Idea Textarea */}
        <InputArea
          label="Ý tưởng & Vị trí xăm"
          value={idea}
          onChange={(e) => setNote(e.target.value)}
          onFocus={() => setFocusedField("idea")}
          onBlur={() => setFocusedField(null)}
          disabled={isLoading}
          className={focusedField === "idea" ? "ring-2 ring-[#FEAE3F]" : ""}
        />
      </div>

      {/* Submit Button */}
      <div className="mt-6">
        <ButtonSolidConfirm
          onConfirm={handleConfirm}
          name={isLoading ? "Đang xử lý..." : "Đặt lịch ngay"}
          disabled={isLoading}
        />
      </div>

      {/* Info Text */}
      <p className="text-xs text-gray-500 text-center mt-4">
        Chúng tôi sẽ xác nhận lịch hẹn của bạn trong vòng 24 giờ
      </p>
    </form>
  );
};

export default BookingForm;
