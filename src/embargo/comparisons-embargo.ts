/** every comparison image, one place each; the public and embargoed versions keep the same order */
export const comparisonsWtmlFile = "./comparisons-embargo.wtml";

/** comparison key, tour<Name>-<N>-<tag>, to its place's index in the comparisons wtml and its names (shortName labels the slider) */
export const comparisons = {
  "tourF-zoom-webb": { iset: "Sagittarius A* (Webb)", name: "Sagittarius A* (Webb)", shortName: "Webb" },
  "tourF-zoom-hst": { iset: "Sagittarius A* (Hubble)", name: "Sagittarius A* (Hubble)", shortName: "Hubble" },
  "tourF-zoom-ground": { iset: "Sagittarius A* (Ground)", name: "Sagittarius A* (Ground)", shortName: "Ground/AO" },
  "tourF-zoom-radio": { iset: "Sagittarius A* (Radio)", name: "Sagittarius A* (Radio)", shortName: "Radio" },
  "tourF-zoom-xray": { iset: "Sagittarius A* (Chandra)", name: "Sagittarius A* (Chandra)", shortName: "Chandra" },
  "tourF-wide-ground": { iset: "Galactic Center (Ground)", name: "Galactic Center (Ground)", shortName: "Infrared (Ground)" },
  "tourF-wide-xray": { iset: "Galactic Center (Chandra)", name: "Galactic Center (Chandra)", shortName: "Chandra" },
  "tourF-wide-hst": { iset: "Galactic Center (Hubble)", name: "Galactic Center (Hubble)", shortName: "Hubble" },
  "tourF-wide-radio": { iset: "Galactic Center (Radio)", name: "Galactic Center (Radio)", shortName: "Radio" },
  "tourF-wide-spitzer": { iset: "Galactic Center (Hubble + Spitzer)", name: "Galactic Center (Hubble + Spitzer)", shortName: "Hubble + Spitzer" },
  "tourF-brick-webb": { iset: "The Brick (Webb)", name: "The Brick (Webb)", shortName: "Webb" },
  "tourF-arches-hst": { iset: "Densest Star Cluster (Hubble)", name: "Densest Star Cluster (Hubble)", shortName: "Hubble" },
  "tourF-sgrb2-webb": { iset: "Huge Star-Forming Cloud (Webb)", name: "Huge Star-Forming Cloud (Webb)", shortName: "Webb" },
  
  "tourB-1-hst": { iset: "Cosmic Cliffs (Hubble)", name: "Cosmic Cliffs (Hubble)",shortName: "Hubble" },
  "tourB-1-jwst": { iset: "Cosmic Cliffs (Webb)", name: "Cosmic Cliffs (Webb)",shortName: "Webb" },
  
  "tourC-1": { iset: "Spiral Shaped Nebula (Ground)", name: "Spiral Shaped Nebula (Ground)", shortName: "Ground" },
  "tourC-2": { iset: "Supernova Remnant N132D (Chandra)", name: "Supernova Remnant N132D (Chandra)", shortName: "Chandra (X-ray)" },
  "tourC-4-hubble": { iset: "Globular Cluster (Hubble)", name: "Globular Cluster (Hubble)", shortName: "Hubble" },
  "tourC-5-chandra": { iset: "Supernova Remnant 0519-69.0 (Chandra)", name: "Supernova Remnant 0519-69.0 (Chandra)", shortName: "Chandra" },
  "tourC-ground": { iset: "LMC (Ground)", name: "LMC (Ground)", shortName: "Ground" },
  
  "tourD-1-hst": { iset: "Orion Nebula (Hubble)", name: "Orion Nebula (Hubble)",shortName: "Hubble" },
  
  "tourE-hubble": { iset: "Dusty Galaxy Center (Hubble)", name: "Dusty Galaxy Center (Hubble)", shortName: "Hubble"},
  "tourE-radio": {iset: "Fornax A (Radio)", name: "Fornax A (Radio)", shortName: "Radio Jets"},
  "tourE-ground": {iset: "Fornax Cluster (Ground)", name: "Fornax Cluster (Ground)", shortName: "Ground"},

  "tourA-euclid": { iset: "DO NOT USE EUCLID", name: "DO NOT USE EUCLID", shortName: "noEuclid"},

} as const;

export type ComparisonKey = keyof typeof comparisons;
