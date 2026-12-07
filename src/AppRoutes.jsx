import { Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import routeConfig from "./data/routes.json";
import Loader from "./components/loader";
import routeComponents from "./routeComponents";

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
