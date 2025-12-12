import React, { useEffect, useState } from "react";
import More from "../../svg/more";
import { Link } from "react-router-dom";

const HEADER_TAB = [
  {
    name: "TRANG CHỦ",
    route: "Header",
  },
  {
    name: "DỊCH VỤ",
    route: "about",
  },
  {
    name: "NGHỆ SĨ",
    route: "products",
  },
  {
    name: "TÁC PHẨM",
    route: "artist",
  },
  {
    name: "BẢNG GIÁ",
    route: "price",
  },
  {
    name: "CAM KẾT",
    route: "feedback",
  },
];

const Header = ({ activeSection, onNavigate }) => {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("lang") || "vi";
    } catch (e) {
      return "vi";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("lang", lang);
    } catch (e) {
      // ignore storage errors
    }
  }, [lang]);

  const handleLangChange = (e) => {
    setLang(e.target.value);
  };
  // Bắt sự kiện khi người dùng scroll sẽ gọi đến function isSticky
  useEffect(() => {
    window.addEventListener("scroll", isSticky);
    return () => {
      window.removeEventListener("scroll", isSticky);
    };
  });

  // Function isSticky kiểm tra vị trí cuộn trang.
  // Khi người dùng bắt đầu scroll và cách top 1px thì sẽ thêm 'is-Sticky' và phần tử có className="header-container" được lưu vào biến header và nếu các top dưới 1 thì xóa "is-Sticky đi"
  const isSticky = (e) => {
    const header = document.querySelector(".header-container");
    const scrollTop = window.scrollY;
    scrollTop >= 1
      ? header.classList.add("is-Sticky")
      : header.classList.remove("is-Sticky");
  };

  return (
    <header className="header-container flex w-full px-6 sm:px-12 py-6 z-10 justify-center">
      <div className="container w-full flex items-center">
        <a
          href="/"
          className="logo w-3/4 md:w-2/4 lg:w-1/4 md:text-[32px] text-[24px]  text-[#FEAE3F]"
        >
          Neki's Tattoo
        </a>
        <div className="navbar md:w-2/4 lg:w-3/4 pl-6 md:flex justify-end hidden">
          <ul className="navbar-list flex items-center gap-6 text-[14px] justify-center font-bold">
            {HEADER_TAB.map((tab, index) => (
              <li
                className={`${
                  activeSection === tab.route ? "active" : ""
                } cursor-pointer`}
                onClick={() => onNavigate(tab.route)}
              >
                <h4>{tab.name}</h4>
              </li>
            ))}

            {/* Language selector as nav item */}
            <li className="flex items-center">
              <label htmlFor="lang-select" className="sr-only">
                Language
              </label>
              <select
                id="lang-select"
                value={lang}
                onChange={handleLangChange}
                className="bg-transparent text-[14px] font-bold text-white appearance-none px-1 py-0"
                aria-label="Select language"
              >
                <option value="vi">VI</option>
                <option value="en">EN</option>
              </select>
            </li>
          </ul>
        </div>

        <div className="dropdown-menu w-1/4 md:relative md:hidden flex justify-end">
          <More />
        </div>
      </div>
    </header>
  );
};

export default Header;
