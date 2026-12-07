import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import AppRoutes from "./AppRoutes.jsx";
import Breadcrumb from "./components/breadcrumb";
import ProjectNavigation from "./components/projectNavigation";
import Footer from "./components/footer/index.jsx";
import Header from "./components/header/index.jsx";
import ScrollToTop from "./components/scrollToTop";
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
            <div className={styles.routeContent}>
                <ScrollToTop />
                <Breadcrumb />
                <ProjectNavigation />
                <AppRoutes />
            </div>
        </OverlayScrollbarsComponent>
        <Footer />
    </div>
);

export default App;