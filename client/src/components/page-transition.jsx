import React, { useEffect, useState } from "react";
import "../css/pageTransition.css";

const PageTransition = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleRouteChange = () => {
            setIsVisible(true);
            const timer = setTimeout(() => {
                setIsVisible(false);
            }, 300);
            return () => clearTimeout(timer);
        };

        // Listen for route changes
        window.addEventListener("popstate", handleRouteChange);
        return () => window.removeEventListener("popstate", handleRouteChange);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="page-transition">
            <div className="transition-bar"></div>
            <div className="transition-bar"></div>
            <div className="transition-bar"></div>
        </div>
    );
};

export default PageTransition;
