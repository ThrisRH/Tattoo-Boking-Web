import { useState } from "react";
import featured1 from "../../../image/featured1.png";
import featured2 from "../../../image/featured2.png";
import featured3 from "../../../image/featured3.png";
import featured4 from "../../../image/featured4.png";
import featured5 from "../../../image/featured5.png";
import featured6 from "../../../image/featured6.png";
import ButtonLine from "../../../components/button.jsx";

import UnderTitle from "../../../svg/title-under-frame.jsx";

const Featured = () => {
  const [hoveredId, setHoveredId] = useState(null);

  const products = [
    { id: 1, image: featured1, alt: "Sản phẩm 1" },
    { id: 2, image: featured2, alt: "Sản phẩm 2" },
    { id: 3, image: featured3, alt: "Sản phẩm 3" },
    { id: 4, image: featured4, alt: "Sản phẩm 4" },
    { id: 5, image: featured5, alt: "Sản phẩm 5" },
    { id: 6, image: featured6, alt: "Sản phẩm 6" },
    { id: 7, image: featured6, alt: "Sản phẩm 6" },
    { id: 8, image: featured6, alt: "Sản phẩm 6" },
    { id: 9, image: featured6, alt: "Sản phẩm 6" },
    { id: 10, image: featured6, alt: "Sản phẩm 6" },
  ];
  return (
    <div className="flex flex-col container gap-3 w-full items-center">
      {/* Title Section */}
      <div className="title text-center">
        <p className="h0">TÁC PHẨM TIÊU BIỂU</p>
      </div>
      <UnderTitle />

      {/* Desktop Grid */}
      <div className="content w-full hidden sm:block">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-3 gap-y-6 w-full justify-items-center">
          {products.map((product) => (
            <div
              key={product.id}
              className="relative group cursor-pointer overflow-hidden transition-all duration-500"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden bg-gray-900">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="w-[200px] h-[300px] sm:w-[180px] sm:h-[280px] lg:w-[260px] lg:h-[340px] object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-black transition-opacity duration-500 ${
                    hoveredId === product.id ? "opacity-30" : "opacity-0"
                  }`}
                ></div>

                {/* Border Effect */}
                <div
                  className={`absolute inset-0 border-2 transition-all duration-500 ${
                    hoveredId === product.id
                      ? "border-[#FEAE3F] shadow-lg shadow-[#FEAE3F]/30"
                      : "border-none"
                  }`}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Mobile Slider */}
      <div className="block sm:hidden w-full">
        <div className="overflow-x-auto flex gap-4 pb-4 scrollbar-hide scroll-smooth snap-x snap-mandatory">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="flex-shrink-0 snap-center animate-slideIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden group hover:shadow-lg hover:shadow-[#FEAE3F]/20 transition-all duration-500">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="w-40 h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 border-2 border-gray-700 group-hover:border-[#FEAE3F] transition-all duration-500 group-hover:shadow-inner group-hover:shadow-[#FEAE3F]/20"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* CTA Button */}
      <div className="mt-6">
        <ButtonLine name="Xem thêm" icon={"yes"} color={"#FEAE3F"} />
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Featured;
