import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Reflections from "./components/Reflections";
import Services from "./components/Services";
import About from "./components/About";
import Modalities from "./components/Modalities";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Reflections />
        <Services />
        <About />
        <Modalities />
      </main>
      <Footer />
    </div>
  );
}