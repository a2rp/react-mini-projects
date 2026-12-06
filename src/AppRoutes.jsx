import React, { Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import routeConfig from "./data/routes.json";
import Loader from "./components/loader";
import ScrollToTop from "./components/scrollToTop";
import Breadcrumb from "./components/breadcrumb";
import styles from "./AppRoutes.module.css";

const routeComponents = {
    Home: React.lazy(() => import("./pages/home")),
    About: React.lazy(() => import("./pages/about")),
    Projects: React.lazy(() => import("./pages/projects")),
    PasswordGenerator: React.lazy(() => import("./pages/projects/001-password-generator")),
    Accordions: React.lazy(() => import("./pages/projects/002-accordions")),
    StarRatings: React.lazy(() => import("./pages/projects/003-star-ratings")),
    CustomTabs: React.lazy(() => import("./pages/projects/004-custom-tabs")),
    Modals: React.lazy(() => import("./pages/projects/005-modals")),
    PrivacyPolicy: React.lazy(() => import("./pages/legal/privacyPolicy")),
    TermsOfUse: React.lazy(() => import("./pages/legal/termsOfUse")),
    Disclaimer: React.lazy(() => import("./pages/legal/disclaimer")),
    NotFound: React.lazy(() => import("./pages/notFound")),
};

const AppRoutes = () => {
    const { pathname } = useLocation();

    return (
        <div className={styles.routeContent}>
            <ScrollToTop />
            <Breadcrumb />
            <Suspense key={pathname} fallback={<Loader />}>
                <Routes>
                    {routeConfig.map(({ path, component, redirectTo }) => {
                        if (redirectTo) {
                            return (
                                <Route
                                    key={path}
                                    path={path}
                                    element={<Navigate to={redirectTo} replace />}
                                />
                            );
                        }

                        const Page = routeComponents[component];
                        return <Route key={path} path={path} element={<Page />} />;
                    })}
                </Routes>
            </Suspense>
        </div>
    );
};

export default AppRoutes;
