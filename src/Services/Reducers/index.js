import { combineReducers } from "redux";
import postReducer from "../Reducers/postReducer"; // renamed import to match its real purpose
import userReducer from "../Reducers/user-Reducer";

export const rootReducer = combineReducers({
  postReducer, // now your useSelector((state) => state.postReducer) will work
  userReducer,
});
