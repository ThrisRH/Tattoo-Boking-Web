import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { addDays, setHours, setMinutes } from "date-fns";
import Calander from "../svg/calander";

const Input = ({ id, value, placeholder, onChange, disabled = false, onFocus, onBlur, className = "", label = "Label" }) => {
  return (
    <div className="relative group flex flex-col gap-2">
      <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">
        {label}
      </label>

      <input
        className={`w-full px-4 py-3 rounded-xl bg-transparent border-solid border-[1px] transition-all duration-300 ${disabled
          ? "opacity-50 cursor-not-allowed bg-gray-900 border-gray-700"
          : "border-gray-700 hover:border-[#FEAE3F] focus:border-[#FEAE3F] focus:outline-none"
          } ${className}`}
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        disabled={disabled}
      />
    </div>
  );
};

const DateTimePicker = ({ selectedDate, setSelectedDate, disabled = false, onFocus, onBlur, className = "", label = 'label' }) => {
  // Giới hạn Thời gian tiệm hoạt động
  const minTime = setHours(setMinutes(new Date(), 0), 9);
  const maxTime = setHours(setMinutes(new Date(), 0), 22);

  // Giới hạn Đặt là từ ngày hiện tại đến 7 ngày sau
  const today = new Date();
  const maxDate = addDays(today, 7);

  return (
    <div className="relative group flex flex-col gap-2">
      <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">
        {label}
      </label>

      <div
        className={`DatePicker-Container flex flex-row
       w-full px-4 py-3 rounded-xl bg-transparent
        border-solid border-[1px] items-center justify-between transition-all duration-300 ${disabled
            ? "opacity-50 cursor-not-allowed bg-gray-900 border-gray-700"
            : "border-gray-700 hover:border-[#FEAE3F] focus:border-[#FEAE3F]"
          } ${className}`}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        <DatePicker
          className="bg-transparent w-full"
          selected={selectedDate}
          onChange={(date) => setSelectedDate(date)}
          minDate={today}
          maxDate={maxDate}
          minTime={minTime}
          maxTime={maxTime}
          timeIntervals={120}
          showTimeSelect
          dateFormat="Pp"
          timeFormat="HH:mm"
          placeholderText="Hãy chọn ngày và giờ xăm"
          disabled={disabled}
        />
        <Calander />
      </div>
    </div>
  );
};

const InputArea = ({ value, onChange, disabled = false, onFocus, onBlur, className = "", label = "label" }) => {
  return (
    <div className="relative group flex flex-col gap-2">
      <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">
        {label}
      </label>
      <textarea
        className={`flex flex-row
  w-full px-4 py-3 rounded-xl bg-transparent
   border-solid border-[1px] items-center transition-all duration-300 resize-none ${disabled
            ? "opacity-50 cursor-not-allowed bg-gray-900 border-gray-700"
            : "border-gray-700 hover:border-[#FEAE3F] focus:border-[#FEAE3F] focus:outline-none"
          } ${className}`}
        rows={4}
        cols={30}
        maxLength={200}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder="Nêu ngắn gọn Ý tưởng và vị trí hình xăm (Nếu có)"
        disabled={disabled}
      ></textarea>
    </div>
  );
};

export default Input;
export { DateTimePicker, InputArea };
