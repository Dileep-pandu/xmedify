import DownloadApp from "../components/DownloadApp";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import SearchSection from "../components/SearchSection";
import Specialisation from "../components/Specialisation";
import Specialists from "../components/Specialists";

export default function Home() {
  return (
    <>
      <Hero />
      <SearchSection />
      <Specialisation />
      <Specialists />
      <FAQ />
      <DownloadApp />
      <Footer />
    </>
  );
}
