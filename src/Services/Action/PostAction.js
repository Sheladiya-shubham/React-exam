// src/Services/Action/PostAction.js
import { collection, getDocs, doc, getDoc, updateDoc, deleteDoc, addDoc, setDoc } from "firebase/firestore";
import { db } from "../../Config/firebaseConfig"; // adjust path if needed

export const LOADING = "LOADING";
export const ERROR = "ERROR";
export const GET_ALL_POSTS = "GET_ALL_POSTS";
export const GET_SINGLE_POST = "GET_SINGLE_POST";
export const ADD_POST = "ADD_POST";
export const UPDATE_POST = "UPDATE_POST";
export const DELETE_POST = "DELETE_POST";

// Get all posts -> ensures we push Firestore document id into each item
export const getAllPostsAsync = () => async (dispatch) => {
  dispatch({ type: LOADING });
  try {
    const querySnapshot = await getDocs(collection(db, "posts"));
    const posts = querySnapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() }));
    dispatch({ type: GET_ALL_POSTS, payload: posts });
  } catch (err) {
    console.error("Error fetching posts:", err);
    dispatch({ type: ERROR, payload: err.message || "Failed to fetch posts" });
  }
};

// Get single post by Firestore doc id
export const getSinglePostAsync = (id) => async (dispatch) => {
  dispatch({ type: LOADING });
  try {
    const postRef = doc(db, "posts", id);
    const postSnap = await getDoc(postRef);
    if (postSnap.exists()) {
      dispatch({ type: GET_SINGLE_POST, payload: { id: postSnap.id, ...postSnap.data() } });
    } else {
      console.warn("getSinglePostAsync: Post not found", id);
      dispatch({ type: ERROR, payload: "Post not found" });
      dispatch({ type: GET_SINGLE_POST, payload: null });
    }
  } catch (err) {
    console.error("Error getting single post:", err);
    dispatch({ type: ERROR, payload: err.message || "Failed to get post" });
  }
};

// Add post. Two options: if post.id exists, we use setDoc to persist with that id.
// Otherwise use addDoc (Firestore auto id), then optionally update doc to include id.
export const addPostAsync = (post) => async (dispatch) => {
  dispatch({ type: LOADING });
  try {
    if (post.id) {
      // client generated id (e.g. generateUniqueId), use setDoc
      await setDoc(doc(db, "posts", post.id), post);
    } else {
      const ref = await addDoc(collection(db, "posts"), post);
      // optionally write id into the document itself for convenience
      await updateDoc(doc(db, "posts", ref.id), { id: ref.id }).catch(()=>{});
    }
    dispatch({ type: ADD_POST });
    dispatch(getAllPostsAsync());
  } catch (err) {
    console.error("Error adding post:", err);
    dispatch({ type: ERROR, payload: err.message || "Failed to add post" });
  }
};

// Update post — first check exists then update to avoid "No document to update"
export const updatePostAsync = (id, updatedData) => async (dispatch) => {
  dispatch({ type: LOADING });
  try {
    console.log("updatePostAsync called with ID:", id, updatedData);
    const postRef = doc(db, "posts", id);
    const snap = await getDoc(postRef);
    if (!snap.exists()) {
      console.error("updatePostAsync: No document found with ID:", id);
      dispatch({ type: ERROR, payload: `No post found with ID: ${id}` });
      return;
    }
    await updateDoc(postRef, updatedData);
    console.log("Post updated successfully:", id);
    dispatch({ type: UPDATE_POST, payload: { id, ...updatedData } });
    dispatch(getAllPostsAsync());
  } catch (err) {
    console.error("Error updating post:", err);
    dispatch({ type: ERROR, payload: err.message || "Failed to update post" });
  }
};

// Delete post
export const deletePostAsync = (id) => async (dispatch) => {
  dispatch({ type: LOADING });
  try {
    console.log("deletePostAsync called with ID:", id);
    await deleteDoc(doc(db, "posts", id));
    console.log("Post deleted successfully:", id);
    dispatch({ type: DELETE_POST, payload: id });
    dispatch(getAllPostsAsync());
  } catch (err) {
    console.error("Error deleting post:", err);
    dispatch({ type: ERROR, payload: err.message || "Failed to delete post" });
  }
};
