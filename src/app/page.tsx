import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import ProblemaSection from "@/components/ProblemaSection";
import ComoFuncionaSection from "@/components/ComoFuncionaSection";
import CamadasSection from "@/components/CamadasSection";
import ManifestoSection from "@/components/ManifestoSection";
import EstelaSection from "@/components/EstelaSection";
import ComparativoSection from "@/components/ComparativoSection";
import SegmentosSection from "@/components/SegmentosSection";
import PlanosSection from "@/components/PlanosSection";
import FaqSection from "@/components/FaqSection";
import CtaFinalSection from "@/components/CtaFinalSection";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export default function Home() {
  return (
    <>
      <RevealObserver />
      <Navbar />
      <main id="conteudo">
        <HeroSection />
        <StatsBar />
        <ProblemaSection />
        <ComoFuncionaSection />
        <CamadasSection />
        <ManifestoSection />
        <EstelaSection />
        <ComparativoSection />
        <SegmentosSection />
        <PlanosSection />
        <FaqSection />
        <CtaFinalSection />
      </main>
      <Footer />
    </>
  );
}
