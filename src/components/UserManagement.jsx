import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";

import SearchBar from "./SearchBar";
import UserTable from "./UserTable";
import Pagination from "./Pagination";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";

import Modal from "./Modal";
import "../App.css";



const UserManagement = () => {
 
  // State Management
  
const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");

  const [currentPage, setCurrentPage] = useState(1);




  const usersPerPage = 4;

  // -----------------------------
  // Fetch Users
  // -----------------------------
 const fetchUsers = async () => {
  try {
    setLoading(true);
    setError("");

    const response = await getUsers();
    setUsers(response);
  } catch (err) {
    console.error(err);
    setError("Failed to load users.");
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  const loadUsers = async () => {
    await fetchUsers();
  };

  loadUsers();
}, []);

    // -----------------------------
  // Search
  // -----------------------------

  const handleSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  
  const filteredUsers = users.filter((user) => {
    return (
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  
  // Custom Pagination
  

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const indexOfLastUser = currentPage * usersPerPage;

  const indexOfFirstUser = indexOfLastUser - usersPerPage;

  const currentUsers = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  // -----------------------------
  // Results Counter dynamic data tracker
  // -----------------------------

  const totalUsers = filteredUsers.length;

  const startUser =
    totalUsers === 0 ? 0 : indexOfFirstUser + 1;

  const endUser = Math.min(indexOfLastUser, totalUsers);  

  
  // Retry
  

  const handleRetry = () => {
    fetchUsers();
  };



  
   return ( 
  <div className="um-container">

    <div className="um-header">

      <div>
        <h2 className="um-title">Employee Management</h2>

        <p className="um-subtitle">
          Manage all employee information from one dashboard.
        </p>
      </div>

      <div className="um-count">
        Showing {startUser} to {endUser} of {totalUsers} users
      </div>

    </div>

    

    {loading && <LoadingSpinner />}

    {!loading && error && (
      <ErrorMessage
        message={error}
        onRetry={handleRetry}
      />
    )}

    {!loading && !error && (
      <>
        <div className="um-stats">

          <div className="stat-card">
            <h4>Total Users</h4>
            <h2>{users.length}</h2>
          </div>

          <div className="stat-card">
            <h4>Companies</h4>
            <h2>{new Set(users.map(user => user.company.name)).size}</h2>
          </div>

          <div className="stat-card">
            <h4>Cities</h4>
            <h2>{new Set(users.map(user => user.address.city)).size}</h2>
          </div>

          <div className="stat-card">
            <h4>Emails</h4>
            <h2>{users.length}</h2>
          </div>

        </div>

        <div className="um-search-wrapper">
          <SearchBar onSearch={handleSearch} />
        </div>

        <UserTable
  users={currentUsers}
  setSelectedUser={setSelectedUser}
/>

        {filteredUsers.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />
        )}

        {filteredUsers.length === 0 && (
          <div className="um-empty">
            <h3>No Users Found</h3>
            <p>Try searching with another name or email.</p>
          </div>
        )}
      </>
    )}
    <Modal
  isOpen={selectedUser !== null}
  onClose={() => setSelectedUser(null)}
>
  {selectedUser && (
    <>
      <h2>{selectedUser.name}</h2>

      <p>
        <strong>Email:</strong> {selectedUser.email}
      </p>

      <p>
        <strong>Phone:</strong> {selectedUser.phone}
      </p>

      <p>
        <strong>Company:</strong> {selectedUser.company?.name}
      </p>

      <p>
        <strong>City:</strong> {selectedUser.address?.city}
      </p>

      <p>
        <strong>Website:</strong> {selectedUser.website}
      </p>
    </>
  )}
</Modal>

  </div>
);

};
export default UserManagement;