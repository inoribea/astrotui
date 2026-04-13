import test from "node:test";
import assert from "node:assert/strict";

import {
  COMMAND_SERVICES,
  buildCommandArgs,
  buildCommandPreview,
  getCommandSchema,
} from "../src/utils/command-schema.ts";

test("command schema exposes corrected representative commands", () => {
  const gaia = COMMAND_SERVICES.find((service) => service.key === "gaia");
  const exoplanet = COMMAND_SERVICES.find((service) => service.key === "exoplanet");

  assert.ok(gaia, "gaia service should exist");
  assert.deepEqual(
    gaia.commands.map((command) => command.key),
    ["object", "cone-search", "adql-query"],
  );

  assert.ok(exoplanet, "exoplanet service should exist");
  assert.deepEqual(
    exoplanet.commands.map((command) => command.key),
    ["query"],
  );
});

test("buildCommandArgs builds positional args and named options from schema", () => {
  const command = getCommandSchema("gaia", "object");

  assert.ok(command, "gaia object command should exist");

  const result = buildCommandArgs("gaia", command, {
    target: "M31",
    radius: "0.2 deg",
    tableName: "gaiadr3.gaia_source",
    col: "source_id",
  });

  assert.equal(result.ok, true);
  assert.deepEqual(result.args, [
    "gaia",
    "object",
    "M31",
    "--radius",
    "0.2 deg",
    "--table-name",
    "gaiadr3.gaia_source",
    "--col",
    "source_id",
  ]);
});

test("buildCommandArgs reports missing required positional fields", () => {
  const command = getCommandSchema("vizier", "object");

  assert.ok(command, "vizier object command should exist");

  const result = buildCommandArgs("vizier", command, {
    target: "M31",
    radius: "",
  });

  assert.equal(result.ok, false);
  assert.deepEqual(result.missingFields.map((field) => field.key), ["radius"]);
});

test("buildCommandPreview quotes values with spaces and omits blank optional options", () => {
  const command = getCommandSchema("ads", "query");

  assert.ok(command, "ads query command should exist");

  const result = buildCommandArgs("ads", command, {
    queryString: 'author:"Gaia Collaboration"',
    rows: "25",
    sort: "",
  });

  assert.equal(result.ok, true);
  assert.equal(
    buildCommandPreview(result.args),
    'ads query "author:\\"Gaia Collaboration\\"" --rows 25',
  );
});
