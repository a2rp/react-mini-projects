import { BrowserRouter } from "react-router-dom";
import "overlayscrollbars/overlayscrollbars.css";
import "./index.css";
import "./theme.css";
import App from "./App.jsx";

const Root = () => (
    <BrowserRouter>
        <App />
    </BrowserRouter>
);

export default Root;
