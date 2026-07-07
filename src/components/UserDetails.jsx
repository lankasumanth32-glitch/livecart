import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getUserById } from "../services/userService";

const UserDetails = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const loadUser = async () => {

      try{

        const data = await getUserById(id);

        setUser(data);

      }

      catch(err){

        console.log(err);

      }

      finally{

        setLoading(false);

      }

    };

    loadUser();

  },[id]);
    if(loading){

    return <h2>Loading...</h2>;

  }

  return(

    <div className="user-details-card">

      <button
      className="back-btn"
      onClick={()=>navigate("/users")}
      >
        ← Back
      </button>

      <div className="user-details-card">

  <button
    className="back-btn"
    onClick={() => navigate("/users")}
  >
    ← Back to Users
  </button>

  <div className="user-header">

    <div className="user-avatar">
      {user.name.charAt(0)}
    </div>

    <div className="user-info">
      <h2>{user.name}</h2>
      <p>@{user.username}</p>
    </div>

  </div>

  <div className="details-grid">

    <div className="detail-box">
      <h4>Email</h4>
      <p>{user.email}</p>
    </div>

    <div className="detail-box">
      <h4>Phone</h4>
      <p>{user.phone}</p>
    </div>

    <div className="detail-box">
      <h4>Website</h4>
      <p>{user.website}</p>
    </div>

    <div className="detail-box">
      <h4>Company</h4>
      <p>{user.company.name}</p>
    </div>

    <div className="detail-box">
      <h4>City</h4>
      <p>{user.address.city}</p>
    </div>

    <div className="detail-box">
      <h4>Address</h4>
      <p>{user.address.street}, {user.address.suite}</p>
    </div>

  </div>

</div>
</div>

  );

};

export default UserDetails;