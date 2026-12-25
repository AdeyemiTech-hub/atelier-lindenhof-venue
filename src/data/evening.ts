export type Chapter = {
  time: string;
  label: string;
  title: [string, string];
  text: string;
  focus: string;
  /** Start time in the stitched video (seconds). */
  videoStart: number;
  /** End time in the stitched video (seconds). */
  videoEnd: number;
};

/** One evening at the venue, told scene by scene as the visitor scrolls. */
export const EVENING: Chapter[] = [
  { time: "18:00", label: "Ankommen",     title: ["Ihr Abend.", "Unser Raum."],           text: "Ein Haus für Feiern bis 60 Gäste, mit eigener Küche, Bar und Garten. Scrollen Sie durch einen Abend bei uns.", focus: "50% 60%", videoStart: 0,    videoEnd: 7.5 },
  { time: "18:30", label: "Empfang",      title: ["Die Türen", "öffnen sich."],           text: "Kerzen, Blumen und ein Glas Sekt im Garten, bevor der Saal Sie empfängt.",                                       focus: "52% 60%", videoStart: 7.5,  videoEnd: 15 },
  { time: "19:00", label: "Dinner",       title: ["Gedeckt für", "Ihre Gäste."],          text: "Runde Tafeln, Leinen und Kerzenlicht. Unsere Küche serviert drei Gänge, frisch im Haus gekocht.",                focus: "45% 60%", videoStart: 15,   videoEnd: 22.5 },
  { time: "20:30", label: "Fingerfood",   title: ["Derselbe Saal,", "ein neues Kapitel."],text: "Nach dem Dinner wird umgebaut: Mini-Burger, Wraps und Dessertbecher auf Etageren, während die Bar öffnet.",      focus: "40% 60%", videoStart: 22.5, videoEnd: 30 },
  { time: "21:30", label: "Dessert",      title: ["Etwas Süßes", "zum Schluss?"],         text: "Torte, Macarons und Beeren-Tartelettes. Das Dessertbuffet lässt sich zu jedem Paket dazubuchen.",                focus: "35% 60%", videoStart: 30,   videoEnd: 37.5 },
  { time: "22:00", label: "Erster Tanz",  title: ["Der Moment,", "an den alle denken."],  text: "Die Tische rücken zur Seite, das Licht wird wärmer, und die Tanzfläche gehört Ihnen.",                          focus: "52% 55%", videoStart: 37.5, videoEnd: 45 },
  { time: "23:30", label: "Ausklang",     title: ["Ihr Abend.", "Wann ist Ihrer?"],       text: "Draußen im Kerzenschein klingt die Nacht aus. Schauen Sie, welche Termine noch frei sind.",                      focus: "40% 55%", videoStart: 45,   videoEnd: 53 },
];

export const TOUR_VIDEO = "./tour.mp4";
export const TOUR_DURATION = 53;
