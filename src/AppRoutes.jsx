import React, { Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import routeConfig from "./data/routes.json";
import Loader from "./components/loader";

const routeComponents = {
    Home: React.lazy(() => import("./pages/home")),
    About: React.lazy(() => import("./pages/about")),
    Projects: React.lazy(() => import("./pages/projects")),
    PasswordGenerator: React.lazy(() => import("./pages/projects/001-password-generator")),
    Accordions: React.lazy(() => import("./pages/projects/002-accordions")),
    StarRatings: React.lazy(() => import("./pages/projects/003-star-ratings")),
    CustomTabs: React.lazy(() => import("./pages/projects/004-custom-tabs")),
    Modals: React.lazy(() => import("./pages/projects/005-modals")),
    ThemeSwitcher: React.lazy(() => import("./pages/projects/006-theme-switcher")),
    BmiCalculator: React.lazy(() => import("./pages/projects/007-bmi-calculator")),
    PrivacyPolicy: React.lazy(() => import("./pages/legal/privacyPolicy")),
    TermsOfUse: React.lazy(() => import("./pages/legal/termsOfUse")),
    Disclaimer: React.lazy(() => import("./pages/legal/disclaimer")),
    NotFound: React.lazy(() => import("./pages/notFound")),
};

const AppRoutes = () => {
    const { pathname } = useLocation();

    return (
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
    );
};

export default AppRoutes;
