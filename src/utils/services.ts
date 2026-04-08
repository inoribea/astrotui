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
    subcommands: ["object", "ids", "bibcode"],
    queryArg: "object",
  },
  {
    key: "vizier",
    label: "VizieR",
    description: "Catalog database search",
    alias: "viz",
    subcommands: ["find-catalogs", "object", "region"],
    queryArg: "object",
  },
  {
    key: "gaia",
    label: "Gaia",
    description: "ESA Gaia mission data",
    alias: "",
    subcommands: ["object", "cone-search", "adql-query"],
    queryArg: "object",
  },
  {
    key: "alma",
    label: "ALMA",
    description: "ALMA radio telescope observations",
    alias: "",
    subcommands: ["object", "region"],
    queryArg: "object",
  },
  {
    key: "heasarc",
    label: "HEASARC",
    description: "X-ray and Gamma-ray data",
    alias: "hea",
    subcommands: ["query", "list"],
    queryArg: "query",
  },
  {
    key: "jpl",
    label: "JPL Horizons",
    description: "Solar System ephemerides",
    alias: "",
    subcommands: ["horizons", "sbdb"],
    queryArg: "horizons",
  },
  {
    key: "mast",
    label: "MAST",
    description: "Space Telescope Archive (HST, JWST)",
    alias: "",
    subcommands: ["object", "region", "get-products"],
    queryArg: "object",
  },
  {
    key: "ads",
    label: "ADS",
    description: "Astrophysics literature search",
    alias: "",
    subcommands: ["query", "get-bibtex"],
    queryArg: "query",
  },
  {
    key: "ned",
    label: "NED",
    description: "NASA/IPAC Extragalactic Database",
    alias: "",
    subcommands: ["object", "region", "images"],
    queryArg: "object",
  },
  {
    key: "nist",
    label: "NIST",
    description: "Atomic spectra database",
    alias: "",
    subcommands: ["query"],
    queryArg: "query",
  },
  {
    key: "exoplanet",
    label: "NASA Exoplanet",
    description: "Exoplanet catalog",
    alias: "exo",
    subcommands: ["planet"],
    queryArg: "planet",
  },
  {
    key: "sdss",
    label: "SDSS",
    description: "Sloan Digital Sky Survey",
    alias: "",
    subcommands: ["query"],
    queryArg: "query",
  },
  {
    key: "eso",
    label: "ESO",
    description: "European Southern Observatory",
    alias: "",
    subcommands: ["query", "list"],
    queryArg: "query",
  },
  {
    key: "splatalogue",
    label: "Splatalogue",
    description: "Molecular line database",
    alias: "spl",
    subcommands: ["lines", "species-table"],
    queryArg: "lines",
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
    subcommands: ["object", "clear-cache"],
    queryArg: "object",
  },
  {
    key: "irsa",
    label: "IRSA",
    description: "Infrared Science Archive",
    alias: "",
    subcommands: ["gator", "region", "dust"],
    queryArg: "gator",
  },
  {
    key: "esasky",
    label: "ESASky",
    description: "ESA Sky archive",
    alias: "",
    subcommands: ["object", "region", "list"],
    queryArg: "object",
  },
];

export function buildArgs(service: ServiceInfo, subcommand: string, query: string): string[] {
  return [service.key, subcommand, query];
}
