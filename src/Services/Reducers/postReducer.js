// src/Reducers/postReducer.js
const initialState = {
  posts: [],
  post: null,
  isLoading: false,
  errMSG: "",
  isCreate: false,
  isUpdate: false,
  currentPage: 1,
  itemsPerPage: 8
};

const postReducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOADING":
      return { ...state, isLoading: true, errMSG: "" };

    case "ERROR":
      return { ...state, isLoading: false, errMSG: action.payload || "An error occurred" };

    case "ADD_POST":
      return { ...state, isCreate: true, isLoading: false };

    case "GET_ALL_POSTS":
      return { ...state, posts: action.payload || [], filteredPosts: action.payload || [], isLoading: false, isCreate: false, isUpdate: false, errMSG: "" };

    case "GET_SINGLE_POST":
      return { ...state, post: action.payload || null, isLoading: false, errMSG: action.payload ? "" : "Post not found" };

    case "UPDATE_POST":
      return { ...state, post: action.payload ? { ...(state.post || {}), ...action.payload } : state.post, isUpdate: true, isLoading: false };

    case "DELETE_POST":
      return { ...state, posts: state.posts.filter(p => p.id !== action.payload), isLoading: false };

    default:
      return state;
  }
};

export default postReducer;
