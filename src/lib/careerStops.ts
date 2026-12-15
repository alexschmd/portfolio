import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import ItNrwLogo from "@/assets/it-nrw.svg.astro";

export type CareerStop = {
  company: string;
  companyUrl?: string | null;
  title: string;
  start: string;
  end?: string | null;
  description: string;
  Logo?: AstroComponentFactory;
  imageSrc?: string;
};

export const careerStops: CareerStop[] = [
  {
    Logo: ItNrwLogo,
    company: "Information und Technik Nordrhein-Westfalen (IT.NRW)",
    companyUrl: "https://www.it.nrw/",
    title: "Informatik Oberinspektoranwärter",
    start: "2023-09",
    description:
      "Im SAP-CC in Düsseldorf entwickle ich mit SAPUI5 und ABAP Anwendungen für die Landesverwaltung Nordrhein-Westfalen.",
  },
  {
    imageSrc: "/logos/hsrw.svg",
    companyUrl: "https://www.hochschule-rhein-waal.de/",
    company: "Hochschule Rhein-Waal",
    title: "Verwaltungsinformatik – E-Government (B.Sc.)",
    start: "2023-09",
    description:
      "Im dualen Studium verbinde ich Informatik mit Verwaltung, Recht und Wirtschaft.",
  },
  {
    imageSrc: "/logos/mwg.png",
    companyUrl: "https://www.mwg-essen.de/",
    company: "Maria-Wächtler-Gymnasium Essen",
    title: "Abitur",
    start: "2015-08",
    end: "2023-06",
    description:
      "Noch vor dem Abitur habe ich meine ersten eigenen Projekte umgesetzt und dabei angefangen, Software zu entwickeln.",
  },
];
