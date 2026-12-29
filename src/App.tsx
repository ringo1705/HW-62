import './App.css'
import Toolbar from "./components/Toolbar/Toolbar.tsx";
import Footer from "./components/Footer/Footer.tsx";
import {Route, Routes} from "react-router-dom";
import Home from "./containers/Home/Home.tsx";
import AboutMe from "./containers/AboutMe/AboutMe.tsx";
import Contact from "./containers/Contact/Contact.tsx";
import Interests from "./containers/Interests/Interests.tsx";

function App() {

  return (
    <>
      <header>
        <Toolbar />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-me" element={<AboutMe />} />
          <Route path="/interests" element={<Interests />} />
          <Route path="/contacts" element={<Contact />} />
        </Routes>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  )
}

export default App