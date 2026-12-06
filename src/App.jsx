import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import AppRoutes from "./AppRoutes.jsx";
import Footer from "./components/footer/index.jsx";
import Header from "./components/header/index.jsx";
import styles from "./App.module.css";

const scrollbarOptions = {
    scrollbars: {
        theme: "os-theme-react-mini",
        autoHide: "scroll",
        autoHideDelay: 800,
        autoHideSuspend: true,
    },
};

const App = () => (
    <div className={styles.app}>
        <Header />
        <OverlayScrollbarsComponent
            element="main"
            className={styles.mainContent}
            options={scrollbarOptions}
            defer
        >
            <AppRoutes />
        </OverlayScrollbarsComponent>
        <Footer />
    </div>
);

export default App;