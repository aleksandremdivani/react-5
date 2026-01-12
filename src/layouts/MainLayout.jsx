import { Outlet } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";

const MainLayout = () => {
  return (
    <div className="flex flex-col justify-between h-screen pb-[20px]">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainLayout;
