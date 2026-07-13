
import { useState } from "react";
import Modal from "./Modal";
const DummyProfile = () => {

const [isModalOpen, setIsModalOpen] = useState(false);

const [profile, setProfile] = useState({
  name: "Sumanth Lanka",
  role: "Administrator",
  email: "sumanth@example.com",
  department: "IT Department",
  location: "Kadapa, Andhra Pradesh",
});

const [editProfile, setEditProfile] = useState(profile);
const handleSave = () => {
  setProfile(editProfile);

  setIsModalOpen(false);
};

  return (
    <div className="page-card">

      <div className="profile-header">
        <div className="profile-avatar">S</div>

        <div>
          <h1>{profile.name}</h1>
          <p>{profile.role}</p>
        </div>
      </div>

      <div className="profile-details">

        <div className="profile-item">
          <strong>Email</strong>
         <p>{profile.email}</p>
        </div>

        <div className="profile-item">
          <strong>Role</strong>
         <p>{profile.role}</p>
        </div>

        <div className="profile-item">
          <strong>Department</strong>
        <p>{profile.department}</p>
        </div>

        <div className="profile-item">
          <strong>Location</strong>
        <p>{profile.location}</p>
        </div>

      </div>

      <button
  className="edit-profile-btn"
  onClick={() => {
  setEditProfile(profile);
  setIsModalOpen(true);
}}
>
  Edit Profile
</button>
<Modal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
>
  <h2>Edit Profile</h2>

<input
className="profile-input"
  type="text"
  value={editProfile.name}
  onChange={(e) =>
    setEditProfile({
      ...editProfile,
      name: e.target.value,
    })
  }
/>

<br /><br />

<input
className="profile-input"
  type="email"
  value={editProfile.email}
  onChange={(e) =>
    setEditProfile({
      ...editProfile,
      email: e.target.value,
    })
  }
/>

<br /><br />

<input
className="profile-input"
  type="text"
  value={editProfile.role}
  onChange={(e) =>
    setEditProfile({
      ...editProfile,
      role: e.target.value,
    })
  }
  placeholder="Enter Role"
/>

<br /><br />

<input
className="profile-input"
  type="text"
  value={editProfile.department}
  onChange={(e) =>
    setEditProfile({
      ...editProfile,
      department: e.target.value,
    })
  }
  placeholder="Enter Department"
/>

<br /><br />

<input
className="profile-input"
  type="text"
  value={editProfile.location}
  onChange={(e) =>
    setEditProfile({
      ...editProfile,
      location: e.target.value,
    })
  }
  placeholder="Enter Location"
/>







<br /><br />

<div className="profile-btn-group">
  <button
    className="save-btn"
    onClick={handleSave}
  >
    Save Changes
  </button>

  <button
    className="cancel-btn"
    onClick={() => {
      setEditProfile(profile);
      setIsModalOpen(false);
    }}
  >
    Cancel
  </button>
  
</div>

</Modal>

    </div>
  );
};

export default DummyProfile;