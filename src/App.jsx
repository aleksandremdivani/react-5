import { Route, Routes } from "react-router-dom";
import "./App.css";
import MainLayout from "./layouts/MainLayout";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/home";
import Profile from "./pages/profile";
import SettingsLayout from "./layouts/SettingsLayout";
import HomeSettings from "./settings/HomeSettings";
import ChangePassword from "./settings/ChangePassword";
import Billing from "./settings/Billing";

function App() {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="/settings" element={<SettingsLayout />}>
          <Route index element={<HomeSettings />} />
          <Route path="password" element={<ChangePassword />} />
          <Route path="billing" element={<Billing />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
