import { useContext, useState } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);

  // Profile fields
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);

  // Password fields
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Update profile info
  const updateProfile = async () => {
    try {
      const res = await api.put("/users/profile", { fullName, email });
      setUser(res.data);
      setMessage("Profile updated successfully");
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
      setMessage("");
    }
  };

  // Change password
  const changePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      return setError("All password fields are required");
    }

    if (newPassword !== confirmPassword) {
      return setError("New passwords do not match");
    }

    try {
      await api.put("/users/change-password", {
        oldPassword,
        newPassword
      });

      setMessage("Password changed successfully");
      setError("");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Password change failed");
      setMessage("");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Profile</h2>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Profile Section */}
      <h3>Update Profile</h3>
      <input
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={updateProfile}>Save Profile</button>

      <hr />

      {/* Password Section */}
      <h3>Change Password</h3>
      <input
        type="password"
        placeholder="Old Password"
        value={oldPassword}
        onChange={(e) => setOldPassword(e.target.value)}
      />
      <input
        type="password"
        placeholder="New Password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />
      <input
        type="password"
        placeholder="Confirm New Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <button onClick={changePassword}>Change Password</button>
    </div>
  );
};

export default Profile;
