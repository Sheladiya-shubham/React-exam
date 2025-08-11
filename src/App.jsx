import { Route, Routes } from "react-router";
import "./App.css";

// Blog Components
import AddPost from "./Components/Add-post";
import EditBlogPost from "./Components/EditBlogPost"; 
import PostDetails from "./Components/BlogDetails";
import SignIn from "./Components/SignIn/SignIn";
import SignUp from "./Components/SignIN/SIgnUp";
import BlogNavbar from "./Components/Navbar";
import PostList from "./Components/PostList";
import SinglePost from "./Components/BlogDetails";

function App() {
  return (
    <>
      {/* 📰 Blog Navigation */}
      <BlogNavbar />

      {/* 📌 Blog Routes */}
      <Routes>
        <Route path="/" element={<PostList />} />
        <Route path="/signIn" element={<SignIn />} />
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/add-post" element={<AddPost />} />
        <Route path="/edit-post/:id" element={<EditBlogPost />} />
        
        <Route path="/post/:id" element={<PostDetails />} />
        <Route path="/single-post/:id" element={<SinglePost />} />

      </Routes>
    </>
  );
}

export default App;
