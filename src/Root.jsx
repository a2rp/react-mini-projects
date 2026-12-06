import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { useOverlayScrollbars } from "overlayscrollbars-react";
import "overlayscrollbars/overlayscrollbars.css";
import "./index.css";
import "./theme.css";
import App from "./App.jsx";

const Root = () => {
    const [initializeOverlayScrollbars] = useOverlayScrollbars({
        defer: true,
        options: {
            scrollbars: {
                theme: "os-theme-react-mini",
                autoHide: "scroll",
                autoHideDelay: 800,
                autoHideSuspend: true,
            },
        },
    });

    useEffect(() => {
        const mainContent = document.getElementById("main-content");
        if (mainContent) initializeOverlayScrollbars(mainContent);
    }, [initializeOverlayScrollbars]);

    return (
        <BrowserRouter>
            <App />
        </BrowserRouter>
    );
};

export default Root;
