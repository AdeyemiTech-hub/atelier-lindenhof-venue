import { useRef } from "react";
import Story from "./components/Story";
import Booking from "./components/Booking";

export default function App() {
  const book = useRef<HTMLElement>(null);
  const goBook = () => book.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <a className="skip" href="#buchen">Direkt zur Terminbuchung</a>
      <Story onBook={goBook} />
      <Booking ref={book} />
      <footer className="foot">
        <div>
          <b>Atelier Lindenhof</b>
          <p>Saal, Garten und Küche für Feiern von 20 bis 60 Gästen.</p>
        </div>
        <div>
          <p>Besichtigung nach Vereinbarung, Di bis Sa.</p>
          <p className="fine">Konzept-Demo von Aetherbyte. Ort und Preise sind Beispiele.</p>
        </div>
      </footer>
    </>
  );
}
