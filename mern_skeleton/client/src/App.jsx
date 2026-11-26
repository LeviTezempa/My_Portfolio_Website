import { BrowserRouter as Router } from 'react-router-dom';
import MainRouter from './MainRouter.jsx';
import { AuthProvider } from './lib/AuthProvider.jsx';

const App = () => {
   return (
    <Router>
        <AuthProvider>
            <MainRouter />
        </AuthProvider>
    </Router>
   );
};

export default App;