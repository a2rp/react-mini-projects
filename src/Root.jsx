import { BrowserRouter } from "react-router-dom";
import "overlayscrollbars/overlayscrollbars.css";
import "./index.css";
import "./theme.css";
import App from "./App.jsx";

const Root = () => (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
    </BrowserRouter>
);

export default Root;
