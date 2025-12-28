import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import TopBar from "./components/TopBar";
import MainNav from "./components/MainNav";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import MiningFields from "./components/MiningFields";
import ProductRange from "./components/ProductRange";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <TopBar />
      <MainNav />
      <HeroSection />
      <AboutSection />
      <MiningFields />
      <ProductRange />
      <ContactSection />
      <Footer />
    </>
  );
}

export default App;
