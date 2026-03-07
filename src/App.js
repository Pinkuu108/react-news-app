import './App.css';
import NavBar from './Components/NavBar';
import News from './Components/News';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoadingBar from 'react-top-loading-bar';
import { useState } from 'react';
function App() {
  const [progress, setProgress] = useState(0);
  const apiKey = "0cac5afcbf414152bf89620286ce0f62";

  return (

    <Router>
      <LoadingBar
        color='#f11946'
        progress={progress}
      />
      <NavBar />
<Routes>

<Route path="/" element={<News setProgress={setProgress} key="general" pageSize={9} country="us" category="general" apiKey={apiKey}/>}/>

<Route path="/business" element={<News setProgress={setProgress} key="business" pageSize={9} country="us" category="business" apiKey={apiKey}/>}/>

<Route path="/entertainment" element={<News setProgress={setProgress} key="entertainment" pageSize={9} country="us" category="entertainment" apiKey={apiKey}/>}/>

<Route path="/health" element={<News setProgress={setProgress} key="health" pageSize={9} country="us" category="health" apiKey={apiKey}/>}/>

<Route path="/science" element={<News setProgress={setProgress} key="science" pageSize={9} country="us" category="science" apiKey={apiKey}/>}/>

<Route path="/sports" element={<News setProgress={setProgress} key="sports" pageSize={9} country="us" category="sports" apiKey={apiKey}/>}/>

<Route path="/technology" element={<News setProgress={setProgress} key="technology" pageSize={9} country="us" category="technology" apiKey={apiKey}/>}/>

</Routes>

    </Router>
  );
}

export default App;