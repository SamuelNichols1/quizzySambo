import './App.css';
import Home from './Home';
import Lobby from './Lobby';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lobby" element={<Lobby />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;