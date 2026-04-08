export interface ParamConfig {
  name: string;
  label: string;
  placeholder: string;
  required: boolean;
  default?: string;
  help?: string;
}

export interface SubcommandConfig {
  name: string;
  description: string;
  params: ParamConfig[];
}

export const SUBCOMMAND_PARAMS: Record<string, Record<string, SubcommandConfig>> = {
  vizier: {
    "find-catalogs": {
      name: "find-catalogs",
      description: "Search VizieR catalogs by keywords",
      params: [
        {
          name: "keywords",
          label: "Keywords",
          placeholder: "photometry, galaxy",
          required: true,
          help: "Search keywords (comma-separated)",
        },
      ],
    },
    object: {
      name: "object",
      description: "Query object by name/ID",
      params: [
        {
          name: "target",
          label: "Target",
          placeholder: "M31, NGC 224",
          required: true,
          help: "Object name or coordinates",
        },
        {
          name: "radius",
          label: "Radius",
          placeholder: "0.1deg, 5arcmin",
          required: true,
          default: "0.1deg",
          help: "Search radius",
        },
      ],
    },
    region: {
      name: "region",
      description: "Query by coordinates",
      params: [
        {
          name: "coordinates",
          label: "Coordinates",
          placeholder: "10.68h +41.26d",
          required: true,
          help: "Central coordinates",
        },
        {
          name: "radius",
          label: "Radius",
          placeholder: "5arcmin, 0.1deg",
          required: false,
          help: "Cone search radius (optional)",
        },
      ],
    },
  },
  simbad: {
    object: {
      name: "object",
      description: "Query object by name/ID",
      params: [
        {
          name: "object_name",
          label: "Object Name",
          placeholder: "M31, HD12345",
          required: true,
          help: "Object name or ID",
        },
      ],
    },
    "query-coordinates": {
      name: "query-coordinates",
      description: "Query by coordinates",
      params: [
        {
          name: "object_name",
          label: "Object/Coords",
          placeholder: "10.68h +41.26d",
          required: true,
          help: "Coordinates or object name",
        },
      ],
    },
    bibcode: {
      name: "bibcode",
      description: "Query by bibliographic code",
      params: [
        {
          name: "bibcodes",
          label: "Bibcodes",
          placeholder: "2003A&A...409..581H",
          required: true,
          help: "Bibliographic code(s)",
        },
      ],
    },
  },
  gaia: {
    query: {
      name: "query",
      description: "Query Gaia by object name",
      params: [
        {
          name: "target",
          label: "Target",
          placeholder: "M31, 10.68h +41.26d",
          required: true,
          help: "Object name or coordinates",
        },
      ],
    },
    "cone-search": {
      name: "cone-search",
      description: "Cone search in Gaia",
      params: [
        {
          name: "target",
          label: "Target",
          placeholder: "M31, 10.68h +41.26d",
          required: true,
          help: "Central object or coordinates",
        },
      ],
    },
    adql: {
      name: "adql",
      description: "Execute ADQL query",
      params: [
        {
          name: "query",
          label: "ADQL Query",
          placeholder: "SELECT TOP 10 * FROM...",
          required: true,
          help: "ADQL query string",
        },
      ],
    },
  },
  alma: {
    object: {
      name: "object",
      description: "Query ALMA by object name",
      params: [
        {
          name: "object_name",
          label: "Object Name",
          placeholder: "Orion KL, Sgr B2",
          required: true,
          help: "Astronomical object name",
        },
      ],
    },
    "cone-search": {
      name: "cone-search",
      description: "Cone search in ALMA",
      params: [
        {
          name: "coordinates",
          label: "Coordinates",
          placeholder: "10.68h +41.26d",
          required: true,
          help: "Coordinates",
        },
        {
          name: "radius",
          label: "Radius",
          placeholder: "0.1deg, 5arcmin",
          required: true,
          default: "0.1deg",
          help: "Search radius",
        },
      ],
    },
  },
  aavso: {
    object: {
      name: "object",
      description: "Query variable star by name/ID",
      params: [
        {
          name: "identifier",
          label: "Identifier",
          placeholder: "SS Cyg, T CrB",
          required: true,
          help: "Variable star name",
        },
      ],
    },
    region: {
      name: "region",
      description: "Search variable stars in a sky region",
      params: [
        {
          name: "ra",
          label: "RA",
          placeholder: "196.421",
          required: true,
          help: "Right Ascension (degrees)",
        },
        {
          name: "dec",
          label: "Dec",
          placeholder: "18.018",
          required: true,
          help: "Declination (degrees)",
        },
        {
          name: "radius",
          label: "Radius",
          placeholder: "0.5",
          required: false,
          default: "0.5",
          help: "Search radius (degrees)",
        },
      ],
    },
  },
  ads: {
    query: {
      name: "query",
      description: "Query ADS literature",
      params: [
        {
          name: "query_string",
          label: "Query",
          placeholder: "exoplanet detection",
          required: false,
          help: "Search query (optional)",
        },
      ],
    },
    "get-bibtex": {
      name: "get-bibtex",
      description: "Get BibTeX for bibliographic code",
      params: [
        {
          name: "bibcodes",
          label: "Bibcodes",
          placeholder: "2023A&A...555..959W",
          required: true,
          help: "Bibliographic code(s)",
        },
      ],
    },
  },
  mast: {
    object: {
      name: "object",
      description: "Query MAST by object name",
      params: [
        {
          name: "object_name",
          label: "Object Name",
          placeholder: "M31, NGC 224",
          required: true,
          help: "Astronomical object name",
        },
      ],
    },
    region: {
      name: "region",
      description: "Query MAST by sky region",
      params: [
        {
          name: "coordinates",
          label: "Coordinates",
          placeholder: "10.68h +41.26d",
          required: true,
          help: "Coordinates",
        },
        {
          name: "radius",
          label: "Radius",
          placeholder: "0.1deg, 5arcmin",
          required: true,
          default: "0.1deg",
          help: "Search radius",
        },
      ],
    },
    "get-products": {
      name: "get-products",
      description: "Get data products by observation ID",
      params: [
        {
          name: "obs_ids",
          label: "Obs IDs",
          placeholder: "1234567890",
          required: true,
          help: "Observation ID(s)",
        },
      ],
    },
  },
  ned: {
    object: {
      name: "object",
      description: "Query NED by object name",
      params: [
        {
          name: "object_name",
          label: "Object Name",
          placeholder: "M31, NGC 224",
          required: true,
          help: "Extragalactic object name",
        },
      ],
    },
    "cone-search": {
      name: "cone-search",
      description: "Cone search in NED",
      params: [
        {
          name: "coordinates",
          label: "Coordinates",
          placeholder: "10.68h +41.26d",
          required: true,
          help: "Coordinates",
        },
        {
          name: "radius",
          label: "Radius",
          placeholder: "5arcmin, 0.1deg",
          required: true,
          default: "5arcmin",
          help: "Search radius",
        },
      ],
    },
    bibcode: {
      name: "bibcode",
      description: "Query by bibliographic code",
      params: [
        {
          name: "object_name",
          label: "Object Name",
          placeholder: "M31",
          required: true,
          help: "Object name",
        },
      ],
    },
  },
  irsa: {
    gator: {
      name: "gator",
      description: "IRSA Gator catalog query",
      params: [
        {
          name: "target",
          label: "Target",
          placeholder: "M31, NGC 224",
          required: true,
          help: "Object name or coordinates",
        },
        {
          name: "radius",
          label: "Radius",
          placeholder: "10arcsec, 0.5deg",
          required: false,
          help: "Search radius (optional)",
        },
      ],
    },
    region: {
      name: "region",
      description: "Cone search in IRSA",
      params: [
        {
          name: "coordinates",
          label: "Coordinates",
          placeholder: "10.68h +41.26d",
          required: true,
          help: "Coordinates",
        },
        {
          name: "radius",
          label: "Radius",
          placeholder: "10arcsec, 0.5deg",
          required: true,
          default: "10arcsec",
          help: "Search radius",
        },
      ],
    },
    dust: {
      name: "dust",
      description: "IRSA dust map query",
      params: [
        {
          name: "target",
          label: "Target",
          placeholder: "M31, NGC 224",
          required: true,
          help: "Object name or coordinates",
        },
      ],
    },
  },
  jpl: {
    ephemeris: {
      name: "ephemeris",
      description: "Query JPL Horizons ephemeris",
      params: [
        {
          name: "target",
          label: "Target",
          placeholder: "Mars, Ceres, @10",
          required: false,
          help: "Object ID (optional)",
        },
      ],
    },
    "small-body": {
      name: "small-body",
      description: "Query small body data",
      params: [
        {
          name: "target",
          label: "Target",
          placeholder: "Ceres, 1P, 2023 BU",
          required: false,
          help: "Small body ID (optional)",
        },
      ],
    },
  },
  heasarc: {
    query: {
      name: "query",
      description: "Query HEASARC by mission",
      params: [
        {
          name: "mission",
          label: "Mission",
          placeholder: "atnfpsr",
          required: true,
          help: "HEASARC mission name",
        },
      ],
    },
  },
  exoplanet: {
    planet: {
      name: "planet",
      description: "Query exoplanet data",
      params: [
        {
          name: "planet_name",
          label: "Planet Name",
          placeholder: "Kepler-186 f",
          required: true,
          help: "Exoplanet name",
        },
      ],
    },
  },
  fermi: {
    object: {
      name: "object",
      description: "Query Fermi-LAT data",
      params: [
        {
          name: "target",
          label: "Target",
          placeholder: "3C 279, Mrk 421",
          required: true,
          help: "Object name or coordinates",
        },
      ],
    },
    "clear-cache": {
      name: "clear-cache",
      description: "Clear Fermi-LAT query cache",
      params: [],
    },
  },
  esasky: {
    object: {
      name: "object",
      description: "Query ESA by object name",
      params: [
        {
          name: "object_name",
          label: "Object Name",
          placeholder: "M31, NGC 224",
          required: true,
          help: "Astronomical object name",
        },
      ],
    },
    "cone-search": {
      name: "cone-search",
      description: "Cone search in ESA",
      params: [
        {
          name: "coordinates",
          label: "Coordinates",
          placeholder: "10.68h +41.26d",
          required: true,
          help: "Coordinates",
        },
        {
          name: "radius",
          label: "Radius",
          placeholder: "0.1deg, 5arcmin",
          required: true,
          default: "0.1deg",
          help: "Search radius",
        },
      ],
    },
  },
  nist: {
    query: {
      name: "query",
      description: "Query NIST atomic spectra",
      params: [
        {
          name: "query_string",
          label: "Query",
          placeholder: "H I, Fe II",
          required: false,
          help: "Search query (optional)",
        },
      ],
    },
  },
  splatalogue: {
    lines: {
      name: "lines",
      description: "Query Splatalogue molecular lines",
      params: [
        {
          name: "chemical_name",
          label: "Chemical",
          placeholder: "CO, H2O",
          required: true,
          help: "Chemical species name",
        },
        {
          name: "wavelength_range",
          label: "Wavelength",
          placeholder: "1mm - 3mm",
          required: false,
          help: "Wavelength range (optional)",
        },
        {
          name: "frequency_range",
          label: "Frequency",
          placeholder: "100GHz - 300GHz",
          required: false,
          help: "Frequency range (optional)",
        },
      ],
    },
    "species-table": {
      name: "species-table",
      description: "Get NRAO recommended species table",
      params: [],
    },
  },
  eso: {
    query: {
      name: "query",
      description: "Query ESO archive",
      params: [], // ESO uses only optional flags, no required positional arguments
    },
    list: {
      name: "list",
      description: "List available ESO instruments",
      params: [],
    },
  },
};

export function getSubcommandParams(service: string, subcommand: string): ParamConfig[] {
  return SUBCOMMAND_PARAMS[service]?.[subcommand]?.params || [];
}

export function hasMultipleParams(service: string, subcommand: string): boolean {
  const params = getSubcommandParams(service, subcommand);
  return params.length > 1;
}