import './App.css';
import NavBar from './Components/NavBar';
import News from './Components/News';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>

      <NavBar />

      <Routes>
        <Route path="/" element={<News key="general" category="general" />} />
        <Route path="/business" element={<News key="business" category="business" />} />
        <Route path="/entertainment" element={<News key="entertainment" category="entertainment" />} />
        <Route path="/general" element={<News key="general" category="general" />} />
        <Route path="/health" element={<News key="health" category="health" />} />
        <Route path="/science" element={<News key="science" category="science" />} />
        <Route path="/sports" element={<News key="sports" category="sports" />} />
        <Route path="/technology" element={<News key="technology" category="technology" />} />
      </Routes>

    </Router>
  );
}

export default App;