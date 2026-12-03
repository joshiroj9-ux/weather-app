import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";

export default function App() {
  // Persisted preferences live at the top so they survive route changes.
  const [unit, setUnit] = useLocalStorage("weather:unit", "C");
  const [theme, setTheme] = useLocalStorage("weather:theme", "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home unit={unit} setUnit={setUnit} theme={theme} setTheme={setTheme} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<main className="page prose"><h1>Page not found</h1></main>} />
      </Routes>
    </>
  );
}
