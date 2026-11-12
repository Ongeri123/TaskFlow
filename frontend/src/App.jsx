import {AuthProvider} from './app/providers/AuthProvider';
import Approuter from './app/router';
function App() {
  return (
    <AuthProvider>
      <Approuter />
    </AuthProvider>
  )
}

export default App