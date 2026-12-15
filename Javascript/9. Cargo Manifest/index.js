function normalizeUnits(manifest) {
  const normalizedManifest = { ...manifest };

  if (manifest.unit === "lb") {
    normalizedManifest.weight = manifest.weight * 0.45;
  }

  normalizedManifest.unit = "kg";

  return normalizedManifest;
}

function validateManifest(manifest) {
  const errors = {};

  const requiredProperties = [
    "containerId",
    "destination",
    "weight",
    "unit",
    "hazmat",
  ];

  for (const property of requiredProperties) {
    if (!(property in manifest)) {
      errors[property] = "Missing";
    }
  }

  if (
    "containerId" in manifest &&
    (!Number.isInteger(manifest.containerId) || manifest.containerId <= 0)
  ) {
    errors.containerId = "Invalid";
  }

  if (
    "destination" in manifest &&
    (typeof manifest.destination !== "string" ||
      manifest.destination.trim() === "")
  ) {
    errors.destination = "Invalid";
  }

  if (
    "weight" in manifest &&
    (typeof manifest.weight !== "number" ||
      Number.isNaN(manifest.weight) ||
      manifest.weight <= 0)
  ) {
    errors.weight = "Invalid";
  }

  if ("unit" in manifest && !["kg", "lb"].includes(manifest.unit)) {
    errors.unit = "Invalid";
  }

  if ("hazmat" in manifest && typeof manifest.hazmat !== "boolean") {
    errors.hazmat = "Invalid";
  }

  return errors;
}

function processManifest(manifest) {
  const validationErrors = validateManifest(manifest);

  if (Object.keys(validationErrors).length === 0) {
    console.log(`Validation success: ${manifest.containerId}`);

    const normalizedManifest = normalizeUnits(manifest);

    console.log(`Total weight: ${normalizedManifest.weight} kg`);
  } else {
    console.log(`Validation error: ${manifest.containerId}`);

    console.log(validateManifest(manifest));
  }
}
