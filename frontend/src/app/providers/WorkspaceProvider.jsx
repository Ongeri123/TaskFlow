import { useReducer, useCallback, useEffect } from "react";
import { WorkspaceContext } from "./WorkspaceContext";
import { useAuth } from "./useAuth";
const initialState = {
  workspaces: [],
  memberships: [],
  activeWorkspaceId: null,
};

function workspaceReducer(state, action) {
  switch (action.type) {
    case "SET_WORKSPACES":
      return {
        ...state,
        workspaces: action.payload,
      };

    case "SET_MEMBERSHIPS":
      return {
        ...state,
        memberships: action.payload,
      };

    case "SWITCH_WORKSPACE":
      return {
        ...state,
        activeWorkspaceId: action.payload,
      };
    case "RESET_WORKSPACE":
      return initialState;
    default:
      return state;
  }
}

export function WorkspaceProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const [state, dispatch] = useReducer(workspaceReducer, initialState);
  useEffect(() => {
    if (!isAuthenticated) {
      dispatch({ type: "RESET_WORKSPACE" });
    }
  }, [isAuthenticated]);

  const setWorkspaces = useCallback((workspaces) => {
    dispatch({ type: "SET_WORKSPACES", payload: workspaces });
  }, []);

  const setMemberships = useCallback((memberships) => {
    dispatch({ type: "SET_MEMBERSHIPS", payload: memberships });
  }, []);

  const switchWorkspace = useCallback(
    (workspaceId) => {
      // Check authentication
      if (!isAuthenticated || !user) {
        throw new Error("User is not authenticated");
      }

      // Check whether the workspace exists
      const workspaceExists = state.workspaces.some(
        (workspace) => workspace.id === workspaceId,
      );

      if (!workspaceExists) {
        throw new Error("Workspace does not exist");
      }

      // Check user membership
      const hasMembership = state.memberships.some(
        (membership) =>
          membership.userId === user.id &&
          membership.workspaceId === workspaceId,
      );

      if (!hasMembership) {
        throw new Error("Access denied to this workspace");
      }

      // Switch workspace after successful validation
      dispatch({
        type: "SWITCH_WORKSPACE",
        payload: workspaceId,
      });
    },
    [user, isAuthenticated, state.workspaces, state.memberships],
  );
  return (
    <WorkspaceContext.Provider
      value={{
        ...state,
        setWorkspaces,
        setMemberships,
        switchWorkspace,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}
