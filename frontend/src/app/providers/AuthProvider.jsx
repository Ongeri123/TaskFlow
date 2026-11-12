
import {
  useReducer,
  useCallback,
} from "react";
import { AuthContext } from "../providers/AuthContext";


// 2. Define the initial authentication state
const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
};

// 3. Reducer manages authentication state transitions
function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
      };

    case "LOGOUT":
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
      };

    default:
      return state;
  }
}

// 4. Provider makes authentication state available
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // 5. Login function
  const login = useCallback((user) => {
    if (!user || !user.id) {
      throw new Error("A valid user is required");
    }

    dispatch({
      type: "LOGIN_SUCCESS",
      payload: user,
    });
  }, []);

  // 6. Logout function
  const logout = useCallback(() => {
    dispatch({ type: "LOGOUT" });
  }, []);

  // 7. Values accessible to child components
  const value = {
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}



