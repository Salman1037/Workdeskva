
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Header from './components/Header';
import Footer from './components/Footer';
import Pricing from './pages/Pricing';
import ScrollToTop from './components/ScrollToTop';
import Aisoftware from './pages/services/ai-software-engineers';
import Digitalmarkiting from './pages/services/Digitalmarkiting';
import Adminsupport from './pages/services/Adminsupport';
import TeamServices from './pages/services/Teamservices';
import Aidataindustry from './pages/industries/Ai-data-industry';
// import Contact from './pages/contact';


function App() {
  return (
    <div className="App">
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Pricing" element={<Pricing />} />
        {/* <Route path="/contact" element={<Contact />} /> */}
        <Route path="/Aisoftware" element={<Aisoftware />} />
        <Route path="/Digitalmarkiting" element={<Digitalmarkiting />} />
        <Route path="/Adminsupport" element={<Adminsupport />} />
        <Route path="/TeamServices" element={<TeamServices />} />
        <Route path="/Ai-data-industry" element={<Aidataindustry />} />

      </Routes>
      <Footer />
    </div>
  );
}

export default App;