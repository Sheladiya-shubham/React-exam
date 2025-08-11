// src/Components/PostList.jsx
import { useEffect, useState } from "react";
import { Col, Container, Row, Spinner, Carousel, Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { deletePostAsync, getAllPostsAsync } from "../Services/Action/PostAction";
import { FaEdit, FaEye, FaRegTrashAlt } from "react-icons/fa";
import "./PostList.css";


const PostList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.userReducer || {});
  const { posts = [], isLoading = false, errMSG = "" } = useSelector((state) => state.postReducer || {});

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => { dispatch(getAllPostsAsync()); }, [dispatch]);

  useEffect(() => {
    if (!user) navigate("/signIn");
  }, [user, navigate]);

  const handleEdit = (id) => {
    console.log("Editing post with ID:", id);
    navigate(`/edit-post/${id}`);
  };
  const handleDelete = (id) => dispatch(deletePostAsync(id));
  const handleView = (id) => navigate(`/single-post/${id}`);

  const filteredPosts = posts.filter((post) =>
    (post.title || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (post.content || post.desc || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (post.author || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (post.category || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredPosts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="post-bg">
      <Carousel fade interval={3000} className="carousel-section mt-3">
        {["https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1350&q=80","https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1350&q=80","https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1350&q=80","https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1350&q=80","https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1350&q=80"].map((src, index) => (
          <Carousel.Item key={index}><img className="d-block w-100 carousel-img" src={src} alt={`Slide ${index+1}`} /></Carousel.Item>
        ))}
      </Carousel>

      <Container className="mt-4 mb-5">
        <h2 className="text-start mt-5 fs-4">Latest Posts</h2>
        <input type="text" placeholder="Search posts..." value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} className="form-control mt-3" />
      </Container>

      {errMSG && <p className="text-center text-danger fs-5">{errMSG}</p>}

      {isLoading ? (
        <div className="text-center mt-5"><h2>Loading...</h2><Spinner animation="border" variant="primary" /></div>
      ) : (
        <Container className="mt-4 mb-5">
          {filteredPosts.length === 0 ? <h2 className="text-center mt-5">No Posts Found...</h2> : (
            <>
              <Row className="g-4">
                {paginatedPosts.map((post) => (
                  <Col key={post.id} sm={6} md={4} lg={3}>
                    <div className="post-card">
                      <img src={post.image} alt={post.title} className="post-image" />
                      <div className="post-card-body">
                        <div className="post-title text-center">{post.title}</div>
                        <div className="post-info text-center"><strong>Author:</strong> {post.author}</div>
                        <div className="post-info text-center"><strong>Category:</strong> {post.category}</div>
                        <div className="post-actions d-flex justify-content-around mt-2">
                          <Button variant="outline-primary" size="sm" onClick={() => handleEdit(post.id)}><FaEdit /> Edit</Button>
                          <Button variant="outline-info" size="sm" onClick={() => handleView(post.id)}><FaEye /> View</Button>
                          <Button 
  variant="outline-danger" 
  size="sm" 
  onClick={() => handleDelete(post.id)}
>
  <FaRegTrashAlt /> Delete
</Button>

                        </div>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
              {/* simple pagination controls */}
              <div className="d-flex justify-content-center mt-4">
                {Array.from({length: totalPages}, (_,i) => i+1).map(n => (
                  <button key={n} className={`btn btn-sm mx-1 ${currentPage===n ? "btn-primary" : "btn-outline-primary"}`} onClick={()=>setCurrentPage(n)}>{n}</button>
                ))}
              </div>
            </>
          )}
        </Container>
      )}
    </div>
  );
};

export default PostList;
