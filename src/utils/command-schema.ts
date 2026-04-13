export type CommandFieldKind = "positional" | "option";
export type CommandFieldSection = "primary" | "secondary" | "options" | "advanced";

export interface CommandField {
  key: string;
  label: string;
  placeholder: string;
  required: boolean;
  kind: CommandFieldKind;
  section: CommandFieldSection;
  help?: string;
  defaultValue?: string;
  flag?: string;
  example?: string;
}

export interface CommandSchema {
  key: string;
  label: string;
  description: string;
  help?: string;
  examples?: string[];
  fields: CommandField[];
}

export interface CommandService {
  key: string;
  label: string;
  description: string;
  alias: string;
  commands: CommandSchema[];
}

export interface BuildCommandArgsResult {
  ok: boolean;
  args: string[];
  missingFields: CommandField[];
}

function positionalField(
  key: string,
  label: string,
  placeholder: string,
  options: Partial<Omit<CommandField, "key" | "label" | "placeholder" | "kind">> = {},
): CommandField {
  return {
    key,
    label,
    placeholder,
    kind: "positional",
    required: options.required ?? true,
    section: options.section ?? "primary",
    help: options.help,
    defaultValue: options.defaultValue,
    example: options.example,
  };
}

function optionField(
  key: string,
  label: string,
  placeholder: string,
  flag: string,
  options: Partial<Omit<CommandField, "key" | "label" | "placeholder" | "flag" | "kind">> = {},
): CommandField {
  return {
    key,
    label,
    placeholder,
    flag,
    kind: "option",
    required: options.required ?? false,
    section: options.section ?? "options",
    help: options.help,
    defaultValue: options.defaultValue,
    example: options.example,
  };
}

function command(
  key: string,
  description: string,
  fields: CommandField[] = [],
  options: Partial<Omit<CommandSchema, "key" | "description" | "fields">> = {},
): CommandSchema {
  return {
    key,
    label: options.label ?? key,
    description,
    fields,
    help: options.help,
    examples: options.examples,
  };
}

export const COMMAND_SERVICES: CommandService[] = [
  {
    key: "simbad",
    label: "SIMBAD",
    description: "Astronomical database & object identification",
    alias: "sim",
    commands: [
      command("object", "Query object by name or identifier", [
        positionalField("objectName", "Object name", "M31, HD12345", {
          help: "Astronomical object name or identifier.",
        }),
      ]),
      command("ids", "List identifiers for an object", [
        positionalField("objectName", "Object name", "M31, HD12345", {
          help: "Astronomical object name or identifier.",
        }),
      ]),
      command("bibcode", "Query by bibliographic code", [
        positionalField("bibcodes", "Bibcodes", "2003A&A...409..581H", {
          help: "One or more bibliographic codes.",
        }),
      ]),
    ],
  },
  {
    key: "vizier",
    label: "VizieR",
    description: "Catalog database search",
    alias: "viz",
    commands: [
      command("find-catalogs", "Search VizieR catalogs by keyword or metadata", [
        optionField("keyword", "Keyword", "photometry", "--keyword", {
          section: "primary",
          help: "Keyword to search for in catalog metadata.",
        }),
        optionField("ucd", "UCD", "phot.mag;em.opt.V", "--ucd", {
          section: "secondary",
          help: "Filter by Unified Content Descriptor.",
        }),
        optionField("source", "Source", "II/246", "--source", {
          section: "options",
          help: "Restrict results to a specific source or catalog family.",
        }),
      ]),
      command("object", "Query catalogs around an object", [
        positionalField("target", "Target", "M31, NGC 224", {
          section: "primary",
          help: "Object name or coordinates.",
        }),
        positionalField("radius", "Radius", "0.1deg, 5arcmin", {
          section: "secondary",
          required: true,
          defaultValue: "0.1deg",
          help: "Search radius.",
        }),
        optionField("catalog", "Catalog", "II/246", "--catalog", {
          help: "Specific catalog identifier.",
        }),
        optionField("col", "Column", "Vmag", "--col", {
          help: "Column(s) to include in output.",
        }),
        optionField("filter", "Filter", "Vmag<12", "--filter", {
          section: "advanced",
          help: "Server-side filter expression.",
        }),
      ]),
      command("region", "Query catalogs around sky coordinates", [
        positionalField("coordinates", "Coordinates", "10.68h +41.26d", {
          section: "primary",
          help: "Central coordinates.",
        }),
        positionalField("radius", "Radius", "5arcmin, 0.1deg", {
          section: "secondary",
          required: false,
          help: "Cone search radius.",
        }),
        optionField("catalog", "Catalog", "II/246", "--catalog"),
        optionField("col", "Column", "Vmag", "--col"),
        optionField("filter", "Filter", "Vmag<12", "--filter", {
          section: "advanced",
        }),
      ]),
    ],
  },
  {
    key: "gaia",
    label: "Gaia",
    description: "ESA Gaia mission data",
    alias: "",
    commands: [
      command("object", "Query Gaia by object name", [
        positionalField("target", "Target", "M31, 10.68h +41.26d", {
          section: "primary",
          help: "Object name or coordinates.",
        }),
        optionField("radius", "Radius", "0.1deg", "--radius", {
          section: "secondary",
          help: "Search radius.",
        }),
        optionField("tableName", "Table", "gaiadr3.gaia_source", "--table-name", {
          help: "Override Gaia archive table.",
        }),
        optionField("col", "Column", "source_id", "--col", {
          help: "Column(s) to include in output.",
        }),
      ]),
      command("cone-search", "Cone search in Gaia", [
        positionalField("target", "Target", "M31, 10.68h +41.26d", {
          section: "primary",
          help: "Central object or coordinates.",
        }),
        optionField("radius", "Radius", "0.1deg", "--radius", {
          section: "secondary",
          defaultValue: "0.1deg",
          help: "Search radius.",
        }),
        optionField("tableName", "Table", "gaiadr3.gaia_source", "--table-name"),
      ]),
      command("adql-query", "Execute an ADQL query against Gaia", [
        positionalField("query", "ADQL query", "SELECT TOP 10 * FROM gaiadr3.gaia_source", {
          section: "primary",
          help: "ADQL query string.",
        }),
      ]),
    ],
  },
  {
    key: "alma",
    label: "ALMA",
    description: "ALMA radio telescope observations",
    alias: "",
    commands: [
      command("object", "Query ALMA by object name", [
        positionalField("objectName", "Object name", "Orion KL, Sgr B2", {
          help: "Astronomical object name.",
        }),
      ]),
      command("region", "Query ALMA by coordinates and radius", [
        positionalField("coordinates", "Coordinates", "10.68h +41.26d", {
          section: "primary",
        }),
        positionalField("radius", "Radius", "0.1deg, 5arcmin", {
          section: "secondary",
          defaultValue: "0.1deg",
        }),
      ]),
    ],
  },
  {
    key: "heasarc",
    label: "HEASARC",
    description: "X-ray and Gamma-ray data",
    alias: "hea",
    commands: [
      command("query", "Query HEASARC mission tables", [
        positionalField("mission", "Mission", "atnfpsr", {
          help: "HEASARC mission name (use 'list' to browse available missions).",
        }),
        optionField("maxRows", "Max rows", "25", "--max-rows-display", {
          section: "options",
          help: "Maximum number of rows to display (-1 for all).",
        }),
      ]),
      command("list", "List available HEASARC missions", [
        optionField("prefix", "Prefix", "chan", "--prefix", {
          section: "primary",
          help: "Filter missions by name prefix (e.g. 'chan' for Chandra).",
        }),
        optionField("showAllCols", "Full info", "", "--show-all-cols", {
          section: "options",
          help: "Show description column alongside mission names.",
        }),
        optionField("maxRows", "Max rows", "25", "--max-rows-display", {
          section: "options",
          help: "Maximum number of rows to display (-1 for all).",
        }),
      ]),
    ],
  },
  {
    key: "jpl",
    label: "JPL Horizons",
    description: "Solar System ephemerides",
    alias: "",
    commands: [
      command("horizons", "Query JPL Horizons ephemeris", [
        positionalField("target", "Target", "Mars, Ceres, @10", {
          required: false,
          help: "Object identifier.",
        }),
      ]),
      command("sbdb", "Query JPL small body database", [
        positionalField("target", "Target", "Ceres, 1P, 2023 BU", {
          required: false,
          help: "Small body identifier.",
        }),
      ]),
    ],
  },
  {
    key: "mast",
    label: "MAST",
    description: "Space Telescope Archive (HST, JWST)",
    alias: "",
    commands: [
      command("object", "Query MAST by object name", [
        positionalField("objectName", "Object name", "M31, NGC 224", {
          section: "primary",
        }),
        optionField("radius", "Radius", "0.1deg", "--radius", {
          section: "secondary",
          help: "Search radius.",
        }),
      ]),
      command("region", "Query MAST by sky region", [
        positionalField("coordinates", "Coordinates", "10.68h +41.26d", {
          section: "primary",
        }),
        positionalField("radius", "Radius", "0.1deg, 5arcmin", {
          section: "secondary",
          defaultValue: "0.1deg",
        }),
      ]),
      command("get-products", "Get data products by observation id", [
        positionalField("obsIds", "Obs IDs", "1234567890", {
          section: "primary",
        }),
      ]),
    ],
  },
  {
    key: "ads",
    label: "ADS",
    description: "Astrophysics literature search",
    alias: "",
    commands: [
      command("query", "Query ADS literature", [
        positionalField("queryString", "Query", "exoplanet detection", {
          section: "primary",
          required: false,
          help: "Search query string.",
        }),
        optionField("rows", "Rows", "25", "--rows", {
          help: "Maximum number of rows.",
        }),
        optionField("sort", "Sort", "date desc", "--sort", {
          section: "secondary",
          help: "Sort expression.",
        }),
      ]),
      command("get-bibtex", "Get BibTeX for bibliographic codes", [
        positionalField("bibcodes", "Bibcodes", "2023A&A...555..959W", {
          section: "primary",
        }),
      ]),
    ],
  },
  {
    key: "ned",
    label: "NED",
    description: "NASA/IPAC Extragalactic Database",
    alias: "",
    commands: [
      command("object", "Query NED by object name", [
        positionalField("objectName", "Object name", "M31, NGC 224"),
      ]),
      command("region", "Query NED by region", [
        positionalField("coordinates", "Coordinates", "10.68h +41.26d", {
          section: "primary",
        }),
        positionalField("radius", "Radius", "5arcmin, 0.1deg", {
          section: "secondary",
          defaultValue: "5arcmin",
        }),
      ]),
      command("images", "Fetch image products for an object", [
        positionalField("objectName", "Object name", "M31"),
      ]),
    ],
  },
  {
    key: "nist",
    label: "NIST",
    description: "Atomic spectra database",
    alias: "",
    commands: [
      command("query", "Query NIST atomic spectra", [
        positionalField("queryString", "Query", "H I, Fe II", {
          required: false,
        }),
      ]),
    ],
  },
  {
    key: "exoplanet",
    label: "NASA Exoplanet",
    description: "Exoplanet catalog",
    alias: "exo",
    commands: [
      command("query", "Query NASA Exoplanet archive", [
        positionalField("planetName", "Planet name", "Kepler-186 f", {
          help: "Exoplanet or host system name.",
        }),
      ]),
    ],
  },
  {
    key: "sdss",
    label: "SDSS",
    description: "Sloan Digital Sky Survey",
    alias: "",
    commands: [
      command("query", "Query SDSS with named options", [
        optionField("query", "Query", "M31", "--query", {
          section: "primary",
          help: "Main SDSS query string or target.",
        }),
        optionField("radius", "Radius", "0.1deg", "--radius", {
          section: "secondary",
        }),
      ]),
    ],
  },
  {
    key: "eso",
    label: "ESO",
    description: "European Southern Observatory",
    alias: "",
    commands: [
      command("query", "Query ESO archive", [
        optionField("target", "Target", "M31", "--target", {
          section: "primary",
          help: "Primary target constraint.",
        }),
      ]),
      command("list", "List available ESO instruments"),
    ],
  },
  {
    key: "splatalogue",
    label: "Splatalogue",
    description: "Molecular line database",
    alias: "spl",
    commands: [
      command("lines", "Query Splatalogue molecular lines", [
        positionalField("chemicalName", "Chemical", "CO, H2O", {
          section: "primary",
        }),
        positionalField("wavelengthRange", "Wavelength", "1mm - 3mm", {
          section: "secondary",
          required: false,
        }),
        positionalField("frequencyRange", "Frequency", "100GHz - 300GHz", {
          section: "secondary",
          required: false,
        }),
      ]),
      command("species-table", "Get NRAO recommended species table"),
    ],
  },
  {
    key: "aavso",
    label: "AAVSO VSX",
    description: "Variable Star Index",
    alias: "aav",
    commands: [
      command("object", "Query variable star by name or id", [
        positionalField("identifier", "Identifier", "SS Cyg, T CrB"),
      ]),
      command("region", "Search variable stars in a sky region", [
        positionalField("ra", "RA", "196.421", { section: "primary" }),
        positionalField("dec", "Dec", "18.018", { section: "primary" }),
        positionalField("radius", "Radius", "0.5", {
          section: "secondary",
          required: false,
          defaultValue: "0.5",
        }),
      ]),
    ],
  },
  {
    key: "fermi",
    label: "Fermi-LAT",
    description: "Gamma-ray telescope data",
    alias: "fer",
    commands: [
      command("object", "Query Fermi-LAT data", [
        positionalField("target", "Target", "3C 279, Mrk 421", {
          section: "primary",
        }),
        optionField("radius", "Radius", "5deg", "--radius", {
          section: "secondary",
        }),
        optionField("catalog", "Catalog", "4FGL", "--catalog"),
      ]),
      command("clear-cache", "Clear Fermi-LAT query cache"),
    ],
  },
  {
    key: "irsa",
    label: "IRSA",
    description: "Infrared Science Archive",
    alias: "",
    commands: [
      command("gator", "IRSA Gator catalog query", [
        positionalField("targetInput", "Target", "M31, NGC 224", {
          section: "primary",
          help: "Object name or coordinates.",
        }),
        positionalField("radius", "Radius", "10arcsec, 0.5deg", {
          section: "secondary",
          required: false,
          help: "Optional search radius.",
        }),
      ]),
      command("region", "Cone search in IRSA", [
        positionalField("coordinates", "Coordinates", "10.68h +41.26d", {
          section: "primary",
        }),
        positionalField("radius", "Radius", "10arcsec, 0.5deg", {
          section: "secondary",
          defaultValue: "10arcsec",
        }),
      ]),
      command("dust", "IRSA dust tools", [
        positionalField("target", "Target", "M31, NGC 224", {
          section: "primary",
          required: false,
          help: "Target for simple dust queries.",
        }),
      ]),
    ],
  },
  {
    key: "esasky",
    label: "ESASky",
    description: "ESA Sky archive",
    alias: "",
    commands: [
      command("object", "Query ESASky by object name", [
        positionalField("objectName", "Object name", "M31, NGC 224"),
      ]),
      command("region", "Query ESASky by coordinates and radius", [
        positionalField("coordinates", "Coordinates", "10.68h +41.26d", {
          section: "primary",
        }),
        positionalField("radius", "Radius", "0.1deg, 5arcmin", {
          section: "secondary",
          defaultValue: "0.1deg",
        }),
      ]),
      command("list", "List ESASky collections"),
    ],
  },
];

export function getServiceSchema(serviceKey: string): CommandService | undefined {
  return COMMAND_SERVICES.find((service) => service.key === serviceKey);
}

export function getCommandSchema(serviceKey: string, commandKey: string): CommandSchema | undefined {
  return getServiceSchema(serviceKey)?.commands.find((commandItem) => commandItem.key === commandKey);
}

export function getCommandFieldsBySection(commandItem: CommandSchema) {
  return {
    primary: commandItem.fields.filter((field) => field.section === "primary"),
    secondary: commandItem.fields.filter((field) => field.section === "secondary"),
    options: commandItem.fields.filter((field) => field.section === "options"),
    advanced: commandItem.fields.filter((field) => field.section === "advanced"),
  };
}

export function createInitialFieldValues(commandItem?: CommandSchema): Record<string, string> {
  if (!commandItem) {
    return {};
  }

  return Object.fromEntries(
    commandItem.fields
      .filter((field) => field.defaultValue)
      .map((field) => [field.key, field.defaultValue ?? ""]),
  );
}

export function buildCommandArgs(
  serviceKey: string,
  commandItem: CommandSchema,
  values: Record<string, string>,
): BuildCommandArgsResult {
  const args = [serviceKey, commandItem.key];
  const missingFields: CommandField[] = [];

  for (const field of commandItem.fields) {
    const rawValue = values[field.key] ?? field.defaultValue ?? "";
    const value = rawValue.trim();

    if (field.required && !value) {
      missingFields.push(field);
      continue;
    }

    if (!value) {
      continue;
    }

    if (field.kind === "positional") {
      args.push(value);
      continue;
    }

    if (field.flag) {
      args.push(field.flag, value);
    }
  }

  return {
    ok: missingFields.length === 0,
    args,
    missingFields,
  };
}

function quoteCliValue(value: string): string {
  if (!value) {
    return '""';
  }

  if (!/[\s"'\\]/.test(value)) {
    return value;
  }

  return `"${value.replace(/(["\\$`])/g, "\\$1")}"`;
}

export function buildCommandPreview(args: string[]): string {
  return args.map(quoteCliValue).join(" ");
}
