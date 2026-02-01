import logo from './logo.svg';
import './App.css';
import Header from './Header/Header';
import Home from './Home/home';
import AboutMe from './AboutMe/aboutme';
import Projects from './Projects/projects';
import Services from './Services/services';
import Contact from './Contact/contact';
import Footer from './Footer/footer';
import {Routes, Route} from 'react-router-dom';

function App() {
  // commit test
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/AboutMe" element={<AboutMe />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
