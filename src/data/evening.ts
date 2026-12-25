import s1 from "../assets/s1.webp";
import s2 from "../assets/s2.webp";
import s3 from "../assets/s3.webp";
import s4 from "../assets/s4.webp";
import s5 from "../assets/s5.webp";
import s6 from "../assets/s6.webp";
import s7 from "../assets/s7.webp";

export type Chapter = {
  time: string;
  label: string;
  title: [string, string];
  text: string;
  img: string;
  /** Focal point so the photo crops well on phones. */
  focus: string;
};

/** One evening at the venue, told scene by scene as the visitor scrolls. */
export const EVENING: Chapter[] = [
  { time: "18:00", label: "Ankommen", title: ["Ihr Abend.", "Unser Raum."], text: "Ein Haus für Feiern bis 60 Gäste, mit eigener Küche, Bar und Garten. Scrollen Sie durch einen Abend bei uns.", img: s1, focus: "50% 60%" },
  { time: "18:30", label: "Empfang", title: ["Die Türen", "öffnen sich."], text: "Kerzen, Blumen und ein Glas Sekt im Garten, bevor der Saal Sie empfängt.", img: s2, focus: "52% 60%" },
  { time: "19:00", label: "Dinner", title: ["Gedeckt für", "Ihre Gäste."], text: "Runde Tafeln, Leinen und Kerzenlicht. Unsere Küche serviert drei Gänge, frisch im Haus gekocht.", img: s3, focus: "45% 60%" },
  { time: "20:30", label: "Fingerfood", title: ["Derselbe Saal,", "ein neues Kapitel."], text: "Nach dem Dinner wird umgebaut: Mini-Burger, Wraps und Dessertbecher auf Etageren, während die Bar öffnet.", img: s4, focus: "40% 60%" },
  { time: "21:30", label: "Dessert", title: ["Etwas Süßes", "zum Schluss?"], text: "Torte, Macarons und Beeren-Tartelettes. Das Dessertbuffet lässt sich zu jedem Paket dazubuchen.", img: s5, focus: "35% 60%" },
  { time: "22:00", label: "Erster Tanz", title: ["Der Moment,", "an den alle denken."], text: "Die Tische rücken zur Seite, das Licht wird wärmer, und die Tanzfläche gehört Ihnen.", img: s6, focus: "52% 55%" },
  { time: "23:30", label: "Ausklang", title: ["Ihr Abend.", "Wann ist Ihrer?"], text: "Draußen im Kerzenschein klingt die Nacht aus. Schauen Sie, welche Termine noch frei sind.", img: s7, focus: "40% 55%" },
];
