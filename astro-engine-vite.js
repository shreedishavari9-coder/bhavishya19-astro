
import { createEphemera, Body } from "@astrologer/ephemera";

window.BHAVISHYA19 = window.BHAVISHYA19 || {};

async function initializeAstrologyEngine() {
  try {
    const eph = await createEphemera();

    const jd = eph.julianDate(2026, 1, 1.5);
    const moon = eph.position(Body.Moon, jd);

    window.BHAVISHYA19.ephemeris = eph;

    window.BHAVISHYA19.engineTest = {
      status: "success",
      version: "0.4.1",
      sampleMoonLongitude: moon.longitude
    };

    console.log("BHAVISHYA19 Ephemeris Ready", moon);
  } catch (error) {
    console.error("BHAVISHYA19 Engine Error:", error);
  }
}

initializeAstrologyEngine();
