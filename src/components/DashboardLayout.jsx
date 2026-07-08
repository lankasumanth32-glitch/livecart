import { useState, useContext } from "react";

import { NavLink, Outlet } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
const { theme, toggleTheme } = useContext(ThemeContext);
  return (  
    <div className={`dash-layout ${theme}`}>
      {/* Sidebar */}
<aside
className={`dash-sidebar ${isSidebarOpen ? "open" : "closed"} ${theme}`}
>        <div className="dash-logo">
          <div className="dash-logo-icon">WT</div>
          <h2>Web Traffic</h2>
        </div>

        <nav className="dash-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "dash-link active" : "dash-link"
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/users"
            className={({ isActive }) =>
              isActive ? "dash-link active" : "dash-link"
            }
          >
            Users
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              isActive ? "dash-link active" : "dash-link"
            }
          >
            Profile
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive ? "dash-link active" : "dash-link"
            }
          >
            Settings
          </NavLink>


{/* for shopping cart */}
<NavLink
  to="/shopping"
  className={({ isActive }) =>
    isActive ? "dash-link active" : "dash-link"
  }
>
  🛒 Shopping Cart
</NavLink>





        </nav>
      </aside>

      {/* Main */}
      <div className="dash-main">
      <header className={`dash-header ${theme}`}>
          <button
  className="dash-menu-btn"
  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
>
  ☰   
</button>

          <h2> User Management Dashboard</h2>
<button
  className="theme-btn"
  onClick={toggleTheme}
>
  {theme === "light"
    ? "🌙 Dark Mode"
    : "☀️ Light Mode"}
</button>
          <div className="dash-profile">

    <div className="profile-avatar">
        S
    </div>

    <div className="profile-info">
        <h4>Sumanth</h4>
        <p>Administrator</p>
    </div>

</div>
        </header>

        <main className={`dash-content ${theme}`}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;