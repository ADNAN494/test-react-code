import { Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import NotFoundPage from "@/pages/NotFoundPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}></Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
