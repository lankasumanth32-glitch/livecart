import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./components/DashboardLayout";
import DashboardHome from "./components/DashboardHome";
import UserManagement from "./components/UserManagement";
import UserDetails from "./components/UserDetails";
import DummyProfile from "./components/DummyProfile";
import Settings from "./components/Settings";

import "./App.css";



import ShoppingCart from "./Task-14/ShoppingCart";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />

          <Route path="users" element={<UserManagement />} />

          <Route path="users/:id" element={<UserDetails />} />

          <Route path="profile" element={<DummyProfile />} />

          <Route path="settings" element={<Settings />} />

<Route path="shopping" element={<ShoppingCart />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;