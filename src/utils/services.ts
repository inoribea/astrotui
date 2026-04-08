export interface ServiceInfo {
  key: string;
  label: string;
  description: string;
  alias: string;
  subcommands: string[];
  queryArg: string;
}

export const SERVICES: ServiceInfo[] = [
  {
    key: "simbad",
    label: "SIMBAD",
    description: "Astronomical database & object identification",
    alias: "sim",
    subcommands: ["object"],
    queryArg: "object",
  },
  {
    key: "vizier",
    label: "VizieR",
    description: "Catalog database search",
    alias: "viz",
    subcommands: ["find-catalogs", "object"],
    queryArg: "object",
  },
  {
    key: "gaia",
    label: "Gaia",
    description: "ESA Gaia mission data",
    alias: "",
    subcommands: ["object"],
    queryArg: "object",
  },
  {
    key: "alma",
    label: "ALMA",
    description: "ALMA radio telescope observations",
    alias: "",
    subcommands: ["object"],
    queryArg: "object",
  },
  {
    key: "heasarc",
    label: "HEASARC",
    description: "X-ray and Gamma-ray data",
    alias: "hea",
    subcommands: ["object"],
    queryArg: "object",
  },
  {
    key: "jpl",
    label: "JPL Horizons",
    description: "Solar System ephemerides",
    alias: "",
    subcommands: ["object"],
    queryArg: "object",
  },
  {
    key: "mast",
    label: "MAST",
    description: "Space Telescope Archive (HST, JWST)",
    alias: "",
    subcommands: ["object"],
    queryArg: "object",
  },
  {
    key: "ads",
    label: "ADS",
    description: "Astrophysics literature search",
    alias: "",
    subcommands: ["search", "bibcode"],
    queryArg: "search",
  },
  {
    key: "ned",
    label: "NED",
    description: "NASA/IPAC Extragalactic Database",
    alias: "",
    subcommands: ["object"],
    queryArg: "object",
  },
  {
    key: "nist",
    label: "NIST",
    description: "Atomic spectra database",
    alias: "",
    subcommands: ["search"],
    queryArg: "search",
  },
  {
    key: "exoplanet",
    label: "NASA Exoplanet",
    description: "Exoplanet catalog",
    alias: "exo",
    subcommands: ["object"],
    queryArg: "object",
  },
  {
    key: "sdss",
    label: "SDSS",
    description: "Sloan Digital Sky Survey",
    alias: "",
    subcommands: ["object"],
    queryArg: "object",
  },
  {
    key: "eso",
    label: "ESO",
    description: "European Southern Observatory",
    alias: "",
    subcommands: ["object"],
    queryArg: "object",
  },
  {
    key: "splatalogue",
    label: "Splatalogue",
    description: "Molecular line database",
    alias: "spl",
    subcommands: ["search"],
    queryArg: "search",
  },
  {
    key: "aavso",
    label: "AAVSO VSX",
    description: "Variable Star Index",
    alias: "aav",
    subcommands: ["object", "region"],
    queryArg: "object",
  },
  {
    key: "fermi",
    label: "Fermi-LAT",
    description: "Gamma-ray telescope data",
    alias: "fer",
    subcommands: ["object"],
    queryArg: "object",
  },
  {
    key: "irsa",
    label: "IRSA",
    description: "Infrared Science Archive",
    alias: "",
    subcommands: ["object"],
    queryArg: "object",
  },
];

export function buildArgs(service: ServiceInfo, subcommand: string, query: string): string[] {
  return [service.key, subcommand, query];
}
