import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "overlayscrollbars/overlayscrollbars.css";
import "./index.css";
import "./theme.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
    <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
    </BrowserRouter>,
);
