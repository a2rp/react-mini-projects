import AppRoutes from "./AppRoutes.jsx";
import Footer from "./components/footer/index.jsx";
import Header from "./components/header/index.jsx";
import styles from "./App.module.css";

const App = () => (
    <div className={styles.app}>
        <Header />
        <main className={styles.mainContent} id="main-content">
            <AppRoutes />
        </main>
        <Footer />
    </div>
);

export default App;