import { buildAlonicaScreenshots } from "./assets/alonica.mjs";
import { buildCateringScreenshots } from "./assets/catering.mjs";
import { buildCv } from "./assets/cv.mjs";
import { buildInventoryScreenshots } from "./assets/inventory.mjs";
import { buildOtopartScreenshots } from "./assets/otopart.mjs";

export function buildScreenshots({ screenshot }) {
  buildOtopartScreenshots(screenshot);
  buildInventoryScreenshots(screenshot);
  buildAlonicaScreenshots(screenshot);
  buildCateringScreenshots(screenshot);
}

export { buildCv };
