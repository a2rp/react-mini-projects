import React, { Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Loader from "./components/loader";
import ScrollToTop from "./components/scrollToTop";
import Breadcrumb from "./components/breadcrumb";
import styles from "./AppRoutes.module.css";

const Home = React.lazy(() => import("./pages/home"));
const About = React.lazy(() => import("./pages/about"));
const Projects = React.lazy(() => import("./pages/projects"));
const PasswordGenerator = React.lazy(() => import("./pages/projects/passwordGenerator"));
const Accordions = React.lazy(() => import("./pages/projects/accordions"));
const StarRatings = React.lazy(() => import("./pages/projects/starRatings"));
const CustomTabs = React.lazy(() => import("./pages/projects/customTabs"));
const Modals = React.lazy(() => import("./pages/projects/modals"));
const PrivacyPolicy = React.lazy(() => import("./pages/legal/privacyPolicy"));
const TermsOfUse = React.lazy(() => import("./pages/legal/termsOfUse"));
const Disclaimer = React.lazy(() => import("./pages/legal/disclaimer"));
const NotFound = React.lazy(() => import("./pages/notFound"));

const AppRoutes = () => {
    const { pathname } = useLocation();
    return (
        <div className={styles.routeContent}>
            <ScrollToTop />
            <Breadcrumb />
            <Suspense key={pathname} fallback={<Loader />}>
                <Routes>
                    <Route path="/" element={<Navigate to="/home" replace />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/projects/password-generator-strength-validator" element={<PasswordGenerator />} />
                    <Route path="/projects/accordions" element={<Accordions />} />
                    <Route path="/projects/star-ratings" element={<StarRatings />} />
                    <Route path="/projects/custom-tabs" element={<CustomTabs />} />
                    <Route path="/projects/modals" element={<Modals />} />
                    <Route path="/legal/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/legal/terms-of-use" element={<TermsOfUse />} />
                    <Route path="/legal/disclaimer" element={<Disclaimer />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Suspense>
        </div>
    );
};

export default AppRoutes;