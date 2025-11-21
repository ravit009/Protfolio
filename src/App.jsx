import About from "./About";
import Hero from "./Hero";
import MyNavbar from "./MyNavbar"
import 'bootstrap/dist/css/bootstrap.min.css';
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";
import { useState } from "react";
import Skills from "./Skills";



function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={theme === "dark" ? "bg-dark text-white min-vh-100" : "bg-light text-dark min-vh-100"}>
      <MyNavbar theme={theme} toggleTheme={toggleTheme} />
      <Hero theme={theme} />
      <About theme={theme} />
      <Skills theme={theme}/>
      <Projects theme={theme} />
      <Contact theme={theme} />
      <Footer theme={theme} />
    </div>
  );
}

export default App;
