import generateUniqueId from "generate-unique-id";
import { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { addPostAsync } from "../Services/Action/PostAction"; // ✅ updated import
import { useNavigate } from "react-router";
import "./AddBlog.css";

const AddBlog = () => {
  const { isCreate, errMSG } = useSelector((state) => state.postReducer); // ✅ match rootReducer
  const { user } = useSelector((state) => state.userReducer);

  const initialState = {
    id: "",
    title: "",
    desc: "",
    content: "",
    category: "",
    image: "",
    author: "",
    publishDate: "",
    readingTime: "",
    language: "",
    seoScore: "",
  };

  const [inputForm, setInputForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChanged = (e) => {
    const { name, value } = e.target;
    setInputForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const formError = {};
    if (!inputForm.title.trim()) formError.title = "Blog title is required!";
    if (!inputForm.desc.trim()) formError.desc = "Summary is required!";
    if (!inputForm.content.trim()) formError.content = "Content is required!";
    if (!inputForm.category.trim()) formError.category = "Category is required!";
    if (!inputForm.image.trim()) formError.image = "Cover image URL is required!";
    if (!inputForm.author.trim()) formError.author = "Author name is required!";
    if (!inputForm.publishDate.trim()) formError.publishDate = "Publish date is required!";
    if (!inputForm.readingTime.trim()) formError.readingTime = "Estimated reading time is required!";
    if (!inputForm.language.trim()) formError.language = "Language is required!";
    if (!inputForm.seoScore.trim()) formError.seoScore = "SEO score is required!";
    setErrors(formError);
    return Object.keys(formError).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const id = generateUniqueId({ length: 6, useLetters: false });
    const newBlog = { ...inputForm, id };
    dispatch(addPostAsync(newBlog)); // ✅ updated action call
    setInputForm(initialState);
  };

  useEffect(() => {
    if (isCreate) navigate("/");
  }, [isCreate, navigate]);

  useEffect(() => {
    if (!user) {
      navigate("/signIn");
    }
  }, [user, navigate]);

  return (
    <div className="blog-bg">
      <Container>
        {errMSG && <p className="text-center text-danger fs-5">{errMSG}</p>}
        <div className="form-wrapper">
          <h3 className="text-center mb-3">📝 Add New Blog Post</h3>
          <Form className="mt-4" onSubmit={handleSubmit}>

            {/* Blog Title */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm="3">Blog Title</Form.Label>
              <Col sm="9">
                <Form.Control
                  type="text"
                  name="title"
                  value={inputForm.title}
                  onChange={handleChanged}
                  placeholder="Enter Blog Post Title"
                />
                {errors.title && <div className="error">{errors.title}</div>}
              </Col>
            </Form.Group>

            {/* Summary */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm="3">Summary</Form.Label>
              <Col sm="9">
                <Form.Control
                  as="textarea"
                  name="desc"
                  value={inputForm.desc}
                  onChange={handleChanged}
                  placeholder="Enter short blog summary"
                />
                {errors.desc && <div className="error">{errors.desc}</div>}
              </Col>
            </Form.Group>

            {/* Content */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm="3">Content</Form.Label>
              <Col sm="9">
                <Form.Control
                  as="textarea"
                  rows={6}
                  name="content"
                  value={inputForm.content}
                  onChange={handleChanged}
                  placeholder="Write your full blog post content here..."
                />
                {errors.content && <div className="error">{errors.content}</div>}
              </Col>
            </Form.Group>

            {/* Category */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm="3">Category</Form.Label>
              <Col sm="9">
                <Form.Select
                  name="category"
                  value={inputForm.category}
                  onChange={handleChanged}
                >
                  <option value="">Select Category</option>
                  <option value="Tech">Tech</option>
                  <option value="Lifestyle">Lifestyle</option>
                  <option value="Travel">Travel</option>
                  <option value="Food">Food</option>
                  <option value="Education">Education</option>
                </Form.Select>
                {errors.category && <div className="error">{errors.category}</div>}
              </Col>
            </Form.Group>

            {/* Cover Image */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm="3">Cover Image</Form.Label>
              <Col sm="9">
                <Form.Control
                  type="text"
                  name="image"
                  value={inputForm.image}
                  onChange={handleChanged}
                  placeholder="Enter blog cover image URL"
                />
                {errors.image && <div className="error">{errors.image}</div>}
              </Col>
            </Form.Group>

            {/* Author */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm="3">Author</Form.Label>
              <Col sm="9">
                <Form.Control
                  type="text"
                  name="author"
                  value={inputForm.author}
                  onChange={handleChanged}
                  placeholder="Enter author name"
                />
                {errors.author && <div className="error">{errors.author}</div>}
              </Col>
            </Form.Group>

            {/* Publish Date */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm="3">Publish Date</Form.Label>
              <Col sm="9">
                <Form.Control
                  type="date"
                  name="publishDate"
                  value={inputForm.publishDate}
                  onChange={handleChanged}
                />
                {errors.publishDate && <div className="error">{errors.publishDate}</div>}
              </Col>
            </Form.Group>

            {/* Reading Time */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm="3">Reading Time</Form.Label>
              <Col sm="9">
                <Form.Control
                  type="text"
                  name="readingTime"
                  value={inputForm.readingTime}
                  onChange={handleChanged}
                  placeholder="e.g. 5 min read"
                />
                {errors.readingTime && <div className="error">{errors.readingTime}</div>}
              </Col>
            </Form.Group>

            {/* Language */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm="3">Language</Form.Label>
              <Col sm="9">
                <Form.Control
                  type="text"
                  name="language"
                  value={inputForm.language}
                  onChange={handleChanged}
                  placeholder="e.g. English"
                />
                {errors.language && <div className="error">{errors.language}</div>}
              </Col>
            </Form.Group>

            {/* SEO Score */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm="3">SEO Score</Form.Label>
              <Col sm="9">
                <Form.Control
                  type="number"
                  name="seoScore"
                  value={inputForm.seoScore}
                  onChange={handleChanged}
                  placeholder="e.g. 85"
                  step="1"
                  max="100"
                />
                {errors.seoScore && <div className="error">{errors.seoScore}</div>}
              </Col>
            </Form.Group>

            <Button type="submit">Add Blog Post</Button>
          </Form>
        </div>
      </Container>
    </div>
  );
};

export default AddBlog;
