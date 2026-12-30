import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Education } from "./components/Education";
import { Community } from "./components/Community";
import { Gallery } from "./components/Gallery";
import { Footer } from "./components/Footer";
export const App = () => (
  <>
    <a href="#Home" className="skip">
      Skip navigation
    </a>
    <Header />
    <main>
      <Hero />
      <Education />
      <Community />
      <Gallery />
    </main>
    <Footer />
  </>
);
