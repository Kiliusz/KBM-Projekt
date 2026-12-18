export interface Social {
  label: "Facebook" | "YouTube";
  href: string;
}

// Own products of KBM Projekt, shared by the home page, /aplikacje, /firma and the footer.
export const products = [
  {
    tag: "Obliczenia cieplne",
    title: "OZCpro",
    text: "Obliczaj obciążenie cieplne pomieszczeń i charakterystykę energetyczną w jednym modelu budynku. Wczytaj rzut PDF i sprawdź pomieszczenia rozpoznane przez AI.",
    href: "https://ozcpro.pl",
    domain: "ozcpro.pl",
    socials: [] as Social[],
  },
  {
    tag: "Kalkulatory",
    title: "KalkulatorPro",
    text: "Kalkulatory online dla instalacji grzewczych, wentylacyjnych, wod-kan, gazowych i elektrycznych: dobór średnic, opory, spadki ciśnień.",
    href: "https://kalkulatorpro.pl",
    domain: "kalkulatorpro.pl",
    socials: [
      { label: "Facebook", href: "https://www.facebook.com/kalkulatorpropl" },
    ] as Social[],
  },
  {
    tag: "Profile sieci",
    title: "Altivo",
    text: "Profile podłużne sieci w przeglądarce: woda, kanalizacja, gaz, kable, ciepłownictwo. Trasa z mapy lub DXF, eksport do CAD i BIM (DXF, IFC).",
    href: "https://altivo.pro",
    domain: "altivo.pro",
    socials: [
      {
        label: "Facebook",
        href: "https://www.facebook.com/profile.php?id=61590497264096",
      },
      { label: "YouTube", href: "https://www.youtube.com/@altivopro" },
    ] as Social[],
  },
];

export const forum = {
  tag: "Społeczność",
  title: "Deska Kreślarska",
  text: "Forum projektantów instalacji i sieci. Nie ma głupich pytań: od studenta po profesjonalistę.",
  href: "https://forum.kalkulatorpro.pl",
  domain: "forum.kalkulatorpro.pl",
  socials: [] as Social[],
};
