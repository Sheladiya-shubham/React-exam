// src/Components/BlogDetails.jsx
import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getSinglePostAsync } from "../Services/Action/PostAction";
import { Container, Button } from "react-bootstrap";
import "./BlogDetails.css";


const BlogDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { post, errMSG } = useSelector((state) => state.postReducer || {});
  const { user } = useSelector((state) => state.userReducer || {});

  useEffect(() => { dispatch(getSinglePostAsync(id)); }, [dispatch, id]);
  useEffect(() => { if (!user) navigate("/signIn"); }, [user, navigate]);

  if (errMSG) return <h2 className="text-center text-danger mt-5">{errMSG}</h2>;
  if (!post) return (
    <div className="text-center mt-5">
      <h2 className="mb-3">Blog Post Not Found</h2>
      <Link to="/" className="btn btn-primary">← Back to Home</Link>
    </div>
  );

  return (
    <Container className="my-5">
      <div className="card p-4 shadow-lg border-0">
        <div className="row g-4">
          <div className="col-md-5 d-flex justify-content-center align-items-center">
            <img src={post.image} alt={post.title} className="img-fluid rounded" style={{ maxHeight: "400px", objectFit: "cover" }} />
          </div>
          <div className="col-md-7">
            <h2 className="mb-3">{post.title}</h2>
            <div className="mb-2"><strong>🖋 Author:</strong> {post.author}</div>
            <div className="mb-2"><strong>📅 Published:</strong> {post.publishedDate || post.publishDate}</div>
            <div className="mb-2"><strong>🏷 Category:</strong> {post.category}</div>
            <div className="mb-2"><strong>📄 Content:</strong></div>
            <p>{post.content}</p>
            <div className="mt-4"><Link to="/" className="btn btn-outline-secondary">← Back to Home</Link></div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default BlogDetails;
