import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './Components/Header';
import Home from './Components/Home';
import About from './Components/About';
import Projects from './Components/Projects';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <Home />
        <About />
        <Projects />
      </div>
    </BrowserRouter>
  );
}

export default App;
