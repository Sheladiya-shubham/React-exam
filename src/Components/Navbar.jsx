import { Button, Container, Dropdown, Nav } from "react-bootstrap";
import { IoIosSearch } from "react-icons/io";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logOutAsync } from "../Services/Action/UserAction";
import { FaUser } from "react-icons/fa6";
import "./BlogNavbar.css";


function BlogNavbar() {
  const { user } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();

  const handleLogOut = () => {
    dispatch(logOutAsync());
  };

  return (
    <>
      {/* 🔝 Blog Header */}
      <header className="blog-header">
        <Container className="d-flex align-items-center justify-content-between gap-3">
          <Link to="/" className="blog-logo">
            MyBlog
          </Link>

          {/* 🔍 Search Box */}
          <div className="search-box d-flex align-items-center flex-grow-1 mx-3">
            <IoIosSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search articles, authors, categories..."
              className="search-input"
            />
          </div>

          {/* ➕ Add Post Button (Visible for Logged-In Users) */}
          <div className="d-flex align-items-center gap-3">
            <span>Categories ▾</span>
            {user && (
              <Link to="/add-post" className="menu-link">
                Add Post
              </Link>
            )}
          </div>

          {/* 👤 User Login / Dropdown */}
          {!user ? (
            <Link to="/signIn" className="btn btn-danger btn-sm">
              Sign In
            </Link>
          ) : (
            <Dropdown align="end">
              <Dropdown.Toggle variant="secondary" size="sm" id="user-dropdown">
                <FaUser /> {user.email}
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item>Profile</Dropdown.Item>
                <Dropdown.Item>My Posts</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleLogOut}>Logout</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          )}
        </Container>
      </header>

      {/* 📌 Bottom Navigation */}
      <div className="bottom-nav">
        <Container className="d-flex justify-content-between">
          <ul className="nav-left d-flex gap-4">
            <li>Home</li>
            <li>Tech</li>
            <li>Lifestyle</li>
            <li>Travel</li>
            <li>Food</li>
            <li>Business</li>
          </ul>
          <ul className="nav-right d-flex gap-4">
            <li>About Us</li>
            <li>Contact</li>
          </ul>
        </Container>
      </div>
    </>
  );
}

export default BlogNavbar;
