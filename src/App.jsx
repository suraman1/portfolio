import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Skill from "./components/Skill";
import Project from "./components/Project";
import Header from "./components/Header";

function App() {
  return (
    <>
      <Header />
      <main>
        <Home />
        <About />
        <Skill />
        <Project />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
