/* BHAVISHYA19 Astrology Engine
   Initial calculation module
*/

window.BHAVISHYA19 = window.BHAVISHYA19 || {};

window.BHAVISHYA19.engine = {

  version: "1.0.0",

  ayanamsha: "Lahiri",

  supportedPlanets: [
    "Sun",
    "Moon",
    "Mars",
    "Mercury",
    "Jupiter",
    "Venus",
    "Saturn",
    "Rahu",
    "Ketu"
  ],

  status: "Engine foundation created",

  getStatus: function () {
    return {
      name: "BHAVISHYA19",
      version: this.version,
      ayanamsha: this.ayanamsha,
      planets: this.supportedPlanets,
      calculationReady: false
    };
  }

};

console.log("BHAVISHYA19 Engine Loaded");
