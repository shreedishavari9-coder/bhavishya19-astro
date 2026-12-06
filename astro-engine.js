
/* =========================================
   BHAVISHYA19 ASTROLOGY ENGINE
   Main Engine Foundation
   Version: 1.1.0
========================================= */

window.BHAVISHYA19 = window.BHAVISHYA19 || {};

window.BHAVISHYA19.engine = {

    name: "BHAVISHYA19",

    version: "1.1.0",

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

    status: "Engine Initialized",

    calculationReady: false,

    getStatus: function () {

        return {
            name: this.name,
            version: this.version,
            ayanamsha: this.ayanamsha,
            planets: this.supportedPlanets,
            status: this.status,
            calculationReady: this.calculationReady
        };

    }

};

console.log(
    "BHAVISHYA19 Astrology Engine Loaded Successfully"
);
