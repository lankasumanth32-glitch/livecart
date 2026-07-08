const DummyProfile = () => {
  return (
    <div className="page-card">

      <div className="profile-header">
        <div className="profile-avatar">S</div>

        <div>
          <h1>Sumanth Lanka</h1>
          <p>Frontend Developer</p>
        </div>
      </div>

      <div className="profile-details">

        <div className="profile-item">
          <strong>Email</strong>
          <p>sumanth@example.com</p>
        </div>

        <div className="profile-item">
          <strong>Role</strong>
          <p>Administrator</p>
        </div>

        <div className="profile-item">
          <strong>Department</strong>
          <p>IT Department</p>
        </div>

        <div className="profile-item">
          <strong>Location</strong>
          <p>Kadapa, Andhra Pradesh</p>
        </div>

      </div>

      <button className="edit-profile-btn">
        Edit Profile
      </button>

    </div>
  );
};

export default DummyProfile;