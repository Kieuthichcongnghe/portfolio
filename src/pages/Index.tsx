import { useState } from "react";
import LoadingScreen from "../sections/LoadingScreen";
import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import SelectedWorks from "../sections/SelectedWorks";
import Journal from "../sections/Journal";
import Explorations from "../sections/Explorations";
import Stats from "../sections/Stats";
import Footer from "../sections/Footer";

export default function Index() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      {!isLoading && (
        <>
          <Navbar />
          <main>
            <Hero />
            <SelectedWorks />
            <Journal />
            <Explorations />
            <Stats />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
