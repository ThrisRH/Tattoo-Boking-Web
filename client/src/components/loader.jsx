import React from "react";
import "../css/loader.css";

const Loader = ({ size = "md", fullScreen = false }) => {
    const sizeClasses = {
        sm: "w-8 h-8",
        md: "w-12 h-12",
        lg: "w-16 h-16",
    };

    const loaderContent = (
        <div className={`relative ${sizeClasses[size]}`}>
            {/* Outer rotating ring */}
            <div className="loader-outer"></div>

            {/* Middle rotating ring */}
            <div className="loader-middle"></div>

            {/* Inner pulsing circle */}
            <div className="loader-inner"></div>
        </div>
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                {loaderContent}
            </div>
        );
    }

    return loaderContent;
};

export default Loader;
