import './App.css';
import Home from './components/Home';
import About from './components/About'
import Contact from './components/Contact';
import NavBar from './components/NavBar';
import { Route, Routes } from 'react-router-dom';

function App() {

  return (
   <div>

    <NavBar />

    <Routes>
      <Route path="/home" element= {<Home />}></Route>
      <Route path="/about" element= {<About />}></Route>
      <Route path="/contact" element= {<Contact />}></Route>
    </Routes>
   
   </div>
  )
}

export default App
