import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { BlockchainProvider } from './context/BlockchainContext';
import Home from './pages/Home';
import Listings from './pages/Listings';
import Profile from './pages/Profile';
import Marketplace from './pages/Marketplace';
import Navbar from './components/Navbar';

function App() {
  return (
    <AuthProvider>
      <BlockchainProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/listings" element={<Listings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/marketplace" element={<Marketplace />} />
          </Routes>
        </Router>
      </BlockchainProvider>
    </AuthProvider>
  );
}

export default App;
