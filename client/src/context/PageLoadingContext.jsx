import React, { createContext, useState, useCallback } from "react";

export const PageLoadingContext = createContext();

export const PageLoadingProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(false);

    const startLoading = useCallback(() => {
        setIsLoading(true);
    }, []);

    const stopLoading = useCallback(() => {
        setIsLoading(false);
    }, []);

    return (
        <PageLoadingContext.Provider value={{ isLoading, startLoading, stopLoading }}>
            {children}
        </PageLoadingContext.Provider>
    );
};

export const usePageLoading = () => {
    const context = React.useContext(PageLoadingContext);
    if (!context) {
        throw new Error("usePageLoading must be used within PageLoadingProvider");
    }
    return context;
};
