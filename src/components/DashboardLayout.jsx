import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (  
    <div className="dash-layout">
      {/* Sidebar */}
      <aside
        className={`dash-sidebar ${isSidebarOpen ? "open" : "closed"}`}
      >
        <div className="dash-logo">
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
        <header className="dash-header">
          <button
  className="dash-menu-btn"
  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
>
  ☰
</button>

          <h2>User Management Dashboard</h2>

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

        <main className="dash-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;