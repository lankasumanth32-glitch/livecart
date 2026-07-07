import "../App.css";

const DashboardHome = () => {
  return (
    <div className="dashboard-home">

      <div className="welcome-card">
        <h1>Good Evening, Sumanth </h1>

        <p>
          Welcome to Enterprise User Management Dashboard.
          Monitor your users and application from one place.
        </p>
      </div>

      <div className="dashboard-stats">
<div className="dashboard-card">
    <div className="card-icon">👥</div>
    <div className="card-title">Users</div>
    <div className="card-value">10</div>
</div>

<div className="dashboard-card">
    <div className="card-icon">🏢</div>
    <div className="card-title">Companies</div>
    <div className="card-value">10</div>
</div>

<div className="dashboard-card">
    <div className="card-icon">🌍</div>
    <div className="card-title">Cities</div>
    <div className="card-value">10</div>
</div>

<div className="dashboard-card">
    <div className="card-icon">📊</div>
    <div className="card-title">Active</div>
    <div className="card-value">100%</div>
</div>

      </div>

      <div className="dashboard-grid">

        <div className="dashboard-box">

          <h2>Quick Actions</h2>  

          <ul>
            <li>👥 Manage Users</li>
            <li>⚙ Settings</li>
            <li>👤 Profile</li>
          </ul>

        </div>

        <div className="dashboard-box">

          <h2>Recent Activity</h2>

          <ul>
            <li> Users Loaded Successfully</li>
            <li> API Connected</li>
            <li> Last Sync : Just Now</li>
          </ul>

        </div>

      </div>

    </div>
  );
};

export default DashboardHome;