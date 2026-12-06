import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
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
        initializeOverlayScrollbars(document.body);
    }, [initializeOverlayScrollbars]);

    return (
        <BrowserRouter>
            <App />
        </BrowserRouter>
    );
};

createRoot(document.getElementById("root")).render(<Root />);