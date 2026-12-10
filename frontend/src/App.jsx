import { AuthProvider } from "./app/providers/AuthProvider";
import AppRouter from "./app/router";
import { WorkspaceProvider } from "./app/providers/WorkspaceProvider";
function App() {
  return (
    <AuthProvider>
      <WorkspaceProvider>
        <AppRouter />
      </WorkspaceProvider>
    </AuthProvider>
  );
}

export default App;
