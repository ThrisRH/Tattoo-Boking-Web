import React, { useEffect, useRef, useState } from "react";
import "../../css/index.css";
import "../../css/input.css";
import "../../css/global.css";
import background from "../../image/background.png";

import Header from "../../components/layouts/header.jsx";
import Footer from "../../components/layouts/footer.jsx";
import HeroSection from "./sections/hero.jsx";
import About from "./sections/about.jsx";
import Featured from "./sections/featured.jsx";
import Artist from "./sections/artist/index.jsx";
import Feedback from "./sections/feedback.jsx";
import { Route, Routes } from "react-router-dom";
import Price from "./sections/price.jsx";
import BookingPage from "../booking/index.jsx";
import GalleryPage from "../gallery/GalleryPage.jsx";

const Home = () => {
  const aboutRef = useRef(null);
  const productsRef = useRef(null);
  const artistRef = useRef(null);
  const priceRef = useRef(null);
  const feedbackRef = useRef(null);
  const [activeSection, setActiveSection] = useState("Header");

  // Kiểm tra người dùng click hay scroll
  const [isScrolling, setIsScrolling] = useState(false);

  // Bắt sự kiện khi người dùng bắt đầu scroll

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  });

  // Function xử lý scroll khi đến 1 section nào đó sẽ lưu tên section vào currentSection
  const handleScroll = () => {
    if (isScrolling) return; // Nếu isScrolling = true thì sẽ không thực hiện hàm này

    const sections = document.querySelectorAll("section");
    let currentSection = "Header";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - sectionHeight / 3) {
        currentSection = section.getAttribute("id");
      }
    });
    setActiveSection(currentSection);
  };

  // Function scroll đến section khi click trên navbar
  const scrollToSection = (section) => {
    // Khi người dùng click trên navbar và thực thi hàm này sẽ chuyển biến ktra thành true
    // Để tránh việc thực thi 2 hàm cùng lúc
    setIsScrolling(true);

    if (section === "about" && aboutRef.current) {
      aboutRef.current.scrollIntoView({ behavior: "smooth" });
      setActiveSection(section);
    } else if (section === "products" && productsRef.current) {
      productsRef.current.scrollIntoView({ behavior: "smooth" });
      setActiveSection(section);
    } else if (section === "artist" && artistRef.current) {
      artistRef.current.scrollIntoView({ behavior: "smooth" });
      setActiveSection(section);
    } else if (section === "price" && priceRef.current) {
      priceRef.current.scrollIntoView({ behavior: "smooth" });
      setActiveSection(section);
    } else if (section === "feedback" && feedbackRef.current) {
      feedbackRef.current.scrollIntoView({ behavior: "smooth" });
      setActiveSection(section);
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      setActiveSection("Header");
    }

    // Sau khi click trên navbar xong thì chờ 1000ms và set biến ktra lại thành false
    setTimeout(() => setIsScrolling(false), 1000);
  };
  return (
    <div className="Mainlayout">
      <Routes>
        <Route
          path="/"
          element={
            <div className="flex flex-col items-center">
              {/* Nếu reponsive có kích thước thừ 768px trở lên thì sẽ hiện thì header và tiêu đề này */}
              <div className="layout-img fade-bottom relative w-full h-screen flex-col md:flex hidden items-center overflow-hidden">
                {/* VIDEO BACKGROUND */}
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute top-0 left-0 w-full h-full object-cover blur-sm"
                >
                  <source
                    src="/videos/4125745-uhd_4096_2160_25fps.mp4"
                    type="video/mp4"
                  />
                </video>

                {/* OPTIONAL: Fade overlay nếu bạn muốn giữ hiệu ứng fade-bottom */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40"></div>

                <Header
                  activeSection={activeSection}
                  onNavigate={scrollToSection}
                  setActiveSection={setActiveSection}
                />

                <div className="body max-w-[1240px] h-full relative px-12 lg:px-24 flex w-full py-6 z-10 justify-center items-center">
                  <HeroSection />
                </div>
              </div>

              <div className="flex w-full justify-center bg-[#101010]">
                <section
                  id="about"
                  ref={aboutRef}
                  className="max-w-[1200px] relative py-20 w-full flex flex-col bg-[#101010]"
                >
                  <About />
                </section>
              </div>

              <section
                id="artist"
                ref={artistRef}
                className="w-[1200px] relative py-28 flex-col flex"
              >
                {/* Section thợ xăm*/}
                <Artist />
              </section>

              <div className="flex w-full justify-center bg-[#101010]">
                <section
                  id="products"
                  ref={productsRef}
                  className="max-w-[1200px] relative py-28 w-full flex-col flex"
                >
                  {/* TranSection sản phẩm tiêu biểu*/}
                  <Featured />
                </section>
              </div>

              <section
                id="price"
                ref={priceRef}
                className="max-w-[1200px] relative py-28 w-full flex-col flex"
              >
                {/* Section bảng giá*/}
                <Price />
              </section>

              <div className="flex w-full justify-center bg-[#101010]">
                <section
                  id="feedback"
                  ref={feedbackRef}
                  className="max-w-[1240px] px-12 lg:px-24 relative py-8 w-full flex-col flex"
                >
                  {/* Section feedback khách hàng*/}
                  <Feedback />
                </section>
              </div>

              {/* Footer */}
              <Footer />
            </div>
          }
        />
        <Route path="booking" element={<BookingPage />} />
        <Route path="gallery" element={<GalleryPage />} />
      </Routes>
    </div>
  );
};

export default Home;
