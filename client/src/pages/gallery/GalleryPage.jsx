import { useState, useEffect } from "react";
import HeaderJustLogo from "../../components/layouts/header-logo.jsx";
import TitleSection from "../../components/title-section.jsx";
import Loader from "../../components/loader.jsx";

const GalleryPage = () => {
    const [images, setImages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(null);
    const [filter, setFilter] = useState("all");

    // Mock gallery data with categories
    const mockGalleryData = [
        {
            id: 1,
            title: "Hoa hồng đơn",
            category: "flower",
            image: "https://images.unsplash.com/photo-1565712566961-ea926fcoro98?w=500&h=500&fit=crop",
            description: "Thiết kế hoa hồng cổ điển với các chi tiết tuyệt vời",
        },
        {
            id: 2,
            title: "Con Rồng",
            category: "dragon",
            image: "https://images.unsplash.com/photo-1552082206-5f4fc383149d?w=500&h=500&fit=crop",
            description: "Rồng Á Đông với phong cách truyền thống",
        },
        {
            id: 3,
            title: "Bụi cây",
            category: "nature",
            image: "https://images.unsplash.com/photo-1570541541405-9aab5e79ca85?w=500&h=500&fit=crop",
            description: "Thiết kế thiên nhiên tối giản nhưng ấn tượng",
        },
        {
            id: 4,
            title: "Hình hình học",
            category: "geometric",
            image: "https://images.unsplash.com/photo-1589712221351-231e26305305?w=500&h=500&fit=crop",
            description: "Các mẫu hình học tinh tế",
        },
        {
            id: 5,
            title: "Chân dung",
            category: "portrait",
            image: "https://images.unsplash.com/photo-1578482326433-ad5220c3ae5d?w=500&h=500&fit=crop",
            description: "Chân dung chi tiết và sống động",
        },
        {
            id: 6,
            title: "Biển cảnh",
            category: "nature",
            image: "https://images.unsplash.com/photo-1609450292147-52fd01b4b35e?w=500&h=500&fit=crop",
            description: "Cảnh biển sóng bập bõm",
        },
        {
            id: 7,
            title: "Ký ức và Thời gian",
            category: "abstract",
            image: "https://images.unsplash.com/photo-1611078489935-0b1dcb3cb0b0?w=500&h=500&fit=crop",
            description: "Thiết kế trừu tượng đầy ý nghĩa",
        },
        {
            id: 8,
            title: "Linh Thú",
            category: "animal",
            image: "https://images.unsplash.com/photo-1578482326433-ad5220c3ae5d?w=500&h=500&fit=crop",
            description: "Các loài động vật hoang dã",
        },
    ];

    // Simulate loading
    useEffect(() => {
        setIsLoading(true);
        setTimeout(() => {
            setImages(mockGalleryData);
            setIsLoading(false);
        }, 1500);
    }, []);

    // Filter images
    const filteredImages =
        filter === "all" ? images : images.filter((img) => img.category === filter);

    const categories = [
        { id: "all", name: "Tất cả" },
        { id: "flower", name: "Hoa" },
        { id: "dragon", name: "Rồng" },
        { id: "nature", name: "Thiên nhiên" },
        { id: "geometric", name: "Hình học" },
        { id: "portrait", name: "Chân dung" },
        { id: "abstract", name: "Trừu tượng" },
        { id: "animal", name: "Động vật" },
    ];

    return (
        <div className="pb-24 min-h-screen">
            {/* Header */}
            <HeaderJustLogo />

            {/* Title Section */}
            <div className="body flex flex-col gap-8">
                <TitleSection
                    title={"Bộ sưu tập"}
                    subtitle={"Khám phá những tác phẩm của chúng tôi"}
                />

                {/* Filter Buttons */}
                <div className="flex flex-wrap gap-3 justify-center px-4">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setFilter(cat.id)}
                            className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${filter === cat.id
                                ? "bg-[#FEAE3F] text-black shadow-lg shadow-[#FEAE3F]/50"
                                : "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600"
                                }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* Loading State */}
                {isLoading ? (
                    <div className="flex justify-center items-center py-20">
                        <Loader size="lg" />
                    </div>
                ) : (
                    <>
                        {/* Gallery Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4 md:px-8">
                            {filteredImages.map((image) => (
                                <div
                                    key={image.id}
                                    className="group relative overflow-hidden rounded-lg cursor-pointer h-64 sm:h-72"
                                    onClick={() => setSelectedImage(image)}
                                >
                                    {/* Image */}
                                    <img
                                        src={image.image}
                                        alt={image.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                        <h3 className="text-white font-bold text-lg">{image.title}</h3>
                                        <p className="text-gray-300 text-sm mt-1">
                                            {image.description}
                                        </p>
                                    </div>

                                    {/* Border Effect */}
                                    <div className="absolute inset-0 border-2 border-[#FEAE3F] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                                </div>
                            ))}
                        </div>

                        {/* No Results */}
                        {filteredImages.length === 0 && (
                            <div className="text-center py-12">
                                <p className="text-gray-400 text-lg">
                                    Không có hình ảnh trong danh mục này
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Image Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="max-w-4xl w-full max-h-[90vh] relative flex flex-col items-center animate-fade-in">
                        {/* Close Button */}
                        <button
                            className="absolute top-4 right-4 text-white text-3xl font-bold hover:text-[#FEAE3F] transition-colors z-10"
                            onClick={() => setSelectedImage(null)}
                        >
                            ✕
                        </button>

                        {/* Image */}
                        <img
                            src={selectedImage.image}
                            alt={selectedImage.title}
                            className="w-full h-auto rounded-lg shadow-2xl shadow-[#FEAE3F]/50 max-h-[70vh] object-contain"
                        />

                        {/* Info */}
                        <div className="mt-6 text-center">
                            <h2 className="text-2xl font-bold text-[#FEAE3F] mb-2">
                                {selectedImage.title}
                            </h2>
                            <p className="text-gray-300">{selectedImage.description}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Custom CSS for animations */}
            <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
        </div>
    );
};

export default GalleryPage;
