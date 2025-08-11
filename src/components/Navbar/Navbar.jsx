import { assets } from "../../assets/assets";
import "./Navbar.css";

export const Navbar = () => {
  return (
    <div className="navbar">
      <img className="logo" src={assets.logo} alt="admin-logo" />
      <img className="profile" src={assets.profile_image} alt="rprofile-image" />
    </div>
  );
};
