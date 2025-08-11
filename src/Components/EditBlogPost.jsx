// src/Components/EditBlogPost.jsx
import { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { getSinglePostAsync, updatePostAsync } from "../Services/Action/PostAction";
import { useNavigate, useParams } from "react-router";
import "./EditBlogPost.css";


const EditBlogPost = () => {
  const { id } = useParams();
  const initialState = { title: "", content: "", image: "", category: "", author: "", tags: "", publishedDate: "", readingTime: "" };
  const [inputForm, setInputForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { post, isUpdate, errMSG } = useSelector((state) => state.postReducer || {});
  const { user } = useSelector((state) => state.userReducer || {});

  const handleChanged = (e) => setInputForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  useEffect(() => {
    if (!id) return;
    console.log("Edit page Received ID:", id);
    dispatch(getSinglePostAsync(id));
  }, [id, dispatch]);

  useEffect(() => {
    if (post) setInputForm({ ...post });
  }, [post]);

  useEffect(() => { if (isUpdate) navigate("/"); }, [isUpdate, navigate]);

  useEffect(() => { if (!user) navigate("/signIn"); }, [user, navigate]);

  const validate = () => {
    const formError = {};
    if (!inputForm.title?.trim()) formError.title = "Title is required!";
    if (!inputForm.content?.trim()) formError.content = "Content is required!";
    if (!inputForm.author?.trim()) formError.author = "Author is required!";
    setErrors(formError);
    return Object.keys(formError).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    console.log("Submitting update for id:", id, inputForm);
    dispatch(updatePostAsync(id, inputForm));
  };

  return (
    <div className="blog-bg">
      <Container>
        <div className="form-wrapper">
          <h3 className="text-center mb-3">✏️ Edit Blog Post</h3>
          {errMSG && <p className="text-danger text-center">{errMSG}</p>}
          <Form className="mt-4" onSubmit={handleSubmit}>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm="3">Title</Form.Label>
              <Col sm="9"><Form.Control type="text" name="title" value={inputForm.title || ""} onChange={handleChanged} placeholder="Enter blog post title" />{errors.title && <div className="error">{errors.title}</div>}</Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm="3">Content</Form.Label>
              <Col sm="9"><Form.Control as="textarea" rows={6} name="content" value={inputForm.content || ""} onChange={handleChanged} placeholder="Enter blog post content" />{errors.content && <div className="error">{errors.content}</div>}</Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3"><Form.Label column sm="3">Category</Form.Label><Col sm="9"><Form.Control type="text" name="category" value={inputForm.category || ""} onChange={handleChanged} placeholder="Category" /></Col></Form.Group>
            <Form.Group as={Row} className="mb-3"><Form.Label column sm="3">Image URL</Form.Label><Col sm="9"><Form.Control type="text" name="image" value={inputForm.image || ""} onChange={handleChanged} placeholder="Image url" /></Col></Form.Group>
            <Form.Group as={Row} className="mb-3"><Form.Label column sm="3">Author</Form.Label><Col sm="9"><Form.Control type="text" name="author" value={inputForm.author || ""} onChange={handleChanged} placeholder="Author" />{errors.author && <div className="error">{errors.author}</div>}</Col></Form.Group>
            <Form.Group as={Row} className="mb-3"><Form.Label column sm="3">Published Date</Form.Label><Col sm="9"><Form.Control type="date" name="publishedDate" value={inputForm.publishedDate || ""} onChange={handleChanged} /></Col></Form.Group>
            <Form.Group as={Row} className="mb-3"><Form.Label column sm="3">Reading Time</Form.Label><Col sm="9"><Form.Control type="text" name="readingTime" value={inputForm.readingTime || ""} onChange={handleChanged} placeholder="e.g. 5 min read" /></Col></Form.Group>
            <Button type="submit">Update Blog Post</Button>
          </Form>
        </div>
      </Container>
    </div>
  );
};

export default EditBlogPost;
