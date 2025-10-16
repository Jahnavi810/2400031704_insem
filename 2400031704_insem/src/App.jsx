import React from "react";
import "./App.css";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <About />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}

export default App;

