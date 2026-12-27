const CATEGORY_PROFILES = {
  Aprons: {
    optionsLabel: 'Apron Size & Fit',
    options: ['Standard (14" × 16")', 'Grand / Full (16" × 18")', 'Tall Waist Belt (up to 54")'],
    customPlaceholder: 'e.g. St. John’s Lodge No. 1 (embroidery under flap)',
    specs: [
      { label: 'Primary Material', value: 'Genuine Lambskin / Heavyweight Linen' },
      { label: 'Border & Trim', value: 'Sky-Blue Moiré Silk & Silver Bullion' },
      { label: 'Backing & Pocket', value: 'Fine Navy Cotton Lining with Rear Glove Pocket' },
      { label: 'Waist Fastening', value: 'Adjustable Elasticated Belt with Snake Clasp' },
      { label: 'Presentation', value: 'Acid-Free Archival Dust Sleeve Included' },
    ],
    sizingGuide:
      'Standard 14" × 16" suits most Craft jurisdictions. Select Grand / Full (16" × 18") for Grand Lodge or Provincial ranks. Waist belts adjust from 28" to 48" standard, or up to 54" on Tall Fit.',
    careInstructions:
      'Always store your apron flat inside its protective sleeve away from direct sunlight to preserve the moiré silk sheen. Never fold across bullion tassels or machine-wash lambskin; spot-clean gently with a dry soft cloth.',
    ritualContext:
      'Historically symbolizing purity of heart and upright conduct, the Masonic apron is presented upon initiation and worn during every stated communication and degree ceremony.',
  },
  'Jewels & Collars': {
    optionsLabel: 'Finish & Suspension',
    options: ['Silver / Rhodium Plate', 'Gilt Gold Plate', 'Collar + Jewel Complete Set'],
    customPlaceholder: 'e.g. Installed Master 2026 / Lodge No. engraving',
    specs: [
      { label: 'Collar Fabric', value: 'Heavyweight Royal Blue Velvet with Gold/Silver Braid' },
      { label: 'Jewel Alloy', value: 'Precision-Cast Solid Brass Core' },
      { label: 'Plating & Finish', value: 'Tarnish-Resistant Rhodium or 24k Gold Plate' },
      { label: 'Neck Clasp', value: 'Reinforced Swivel Hook & Concealed Rear Snap' },
      { label: 'Presentation', value: 'Velvet-Lined Clamshell Case' },
    ],
    sizingGuide:
      'Collars follow traditional V-drape proportions (approx. 18" drop) designed to sit comfortably over a dark suit jacket or tuxedo lapel without twisting.',
    careInstructions:
      'Wipe metal jewels with a dry microfiber cloth after lodge meetings to remove fingerprints. Store collars flat or hung by the neck loop away from humidity.',
    ritualContext:
      'Officer jewels identify the station and duties of each lodge officer—from the Master’s Square to the Senior Warden’s Level and Junior Warden’s Plumb.',
  },
  'Lodge Furniture': {
    optionsLabel: 'Wood & Engraving Option',
    options: ['Natural Hand-Rubbed Finish', 'With Brass Presentation Plaque', 'Gavel + Sounding Block Set'],
    customPlaceholder: 'e.g. Presented by W. Bro. J. Smith, 2026',
    specs: [
      { label: 'Timber', value: 'Kiln-Dried Solid Rosewood / Mahogany' },
      { label: 'Hardware', value: 'Turned Solid Brass Ferrule & Inlay' },
      { label: 'Acoustic Balance', value: 'Weighted Head for Crisp Ceremonial Strike' },
      { label: 'Finish', value: 'Hand-Rubbed Beeswax & Satin Lacquer' },
      { label: 'Packaging', value: 'Felt-Lined Presentation Box' },
    ],
    sizingGuide:
      'Master’s gavels measure approximately 10.5" in length with a balanced 3.25" head, paired with a 4.5" diameter turned sounding block.',
    careInstructions:
      'Dust with a soft dry cloth. Condition rosewood once a year with a light drop of natural beeswax polish; avoid abrasive cleaners on brass ferrules.',
    ritualContext:
      'Used in the East, West, and South to call the lodge to order, open and close stated communications, and mark solemn moments during degree work.',
  },
  'Books & Rituals': {
    optionsLabel: 'Binding & Edition',
    options: ['Presentation Leather Edition', 'Gilded Edge + Ribbon Markers', 'With Custom Lodge Bookplate'],
    customPlaceholder: 'e.g. Candidate Name & Initiation Date',
    specs: [
      { label: 'Cover Binding', value: 'Full-Grain Calfskin Leather with Gold Foil Embossing' },
      { label: 'Page Edges', value: '24k Gold Leaf Gilded Edges' },
      { label: 'Paper Stock', value: 'Archival Cream Bible Paper (Acid-Free)' },
      { label: 'Markers', value: '3 Woven Satin Ribbon Bookmarks' },
      { label: 'Slipcase', value: 'Protective Hardboard Slipcase Included' },
    ],
    sizingGuide:
      'Altar and presentation editions measure 6.25" × 9.25" (approx. 1.75" spine), ideal for both the lodge altar and candidate presentation.',
    careInstructions:
      'Keep in its slipcase when not upon the altar. Avoid prolonged exposure to direct heat so leather bindings remain supple.',
    ritualContext:
      'The Volume of the Sacred Law rests open upon the altar as the First Great Light in Masonry whenever a lodge is opened at labor.',
  },
  Accessories: {
    optionsLabel: 'Size / Gift Option',
    options: ['Size 9', 'Size 10', 'Size 11', 'Size 12', 'Presentation Gift Box'],
    customPlaceholder: 'e.g. Inside band initials or degree date',
    specs: [
      { label: 'Metal', value: '.925 Sterling Silver with 14k Gold Overlay' },
      { label: 'Detailing', value: 'Deep-Relief Lost-Wax Casting & Hand Enamel' },
      { label: 'Comfort Fit', value: 'Rounded Interior Band for Daily Wear' },
      { label: 'Hallmark', value: 'Stamped Purity & Craft Maker’s Mark' },
      { label: 'Box', value: 'Suede-Lined Keepsake Ring Box' },
    ],
    sizingGuide:
      'If between ring sizes, choose the larger half-size for comfort-fit wide signet bands. Custom resizing is available through our outfitter desk.',
    careInstructions:
      'Remove before heavy manual work or swimming. Buff gently with a jeweler’s polishing cloth to restore luster.',
    ritualContext:
      'Worn with pride outside the lodge room as a quiet emblem of Masonic fellowship, charity, and moral commitment.',
  },
};

export function getProductProfile(product) {
  return (
    CATEGORY_PROFILES[product?.category] ||
    CATEGORY_PROFILES.Aprons
  );
}
