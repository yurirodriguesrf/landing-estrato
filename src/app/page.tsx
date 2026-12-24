import Navbar from "./components/Navbar";
import Cenas from "./components/Cenas";
import FaqAccordion from "./components/FaqAccordion";
import FooterWithModals from "./components/FooterWithModals";
import StickyCtaMobile from "./components/StickyCtaMobile";
import RaioXModal from "./components/RaioXModal";
import Fechamento from "./components/Fechamento";
import Movimento from "./components/Movimento";

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="conteudo">
        <Cenas />
        <FaqAccordion />
        <Fechamento />
      </main>
      <FooterWithModals />
      <StickyCtaMobile />
      <RaioXModal />
      <Movimento />
    </>
  );
}
