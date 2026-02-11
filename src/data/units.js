// All volumes normalized to milliliters, all weights to grams
export const UNIT_DEFINITIONS = {
  // Volume - Imperial/US
  tsp:    { type: 'volume', ml: 4.929, display: { imperial: 'tsp', metric: 'ml' } },
  tbsp:   { type: 'volume', ml: 14.787, display: { imperial: 'tbsp', metric: 'ml' } },
  floz:   { type: 'volume', ml: 29.574, display: { imperial: 'fl oz', metric: 'ml' } },
  cup:    { type: 'volume', ml: 236.588, display: { imperial: 'cup', metric: 'ml' } },
  pint:   { type: 'volume', ml: 473.176, display: { imperial: 'pint', metric: 'ml' } },
  quart:  { type: 'volume', ml: 946.353, display: { imperial: 'quart', metric: 'l' } },
  gallon: { type: 'volume', ml: 3785.41, display: { imperial: 'gallon', metric: 'l' } },

  // Volume - Metric
  ml:  { type: 'volume', ml: 1, display: { imperial: 'tsp', metric: 'ml' } },
  l:   { type: 'volume', ml: 1000, display: { imperial: 'quart', metric: 'l' } },
  dl:  { type: 'volume', ml: 100, display: { imperial: 'fl oz', metric: 'dl' } },

  // Weight - Imperial
  oz:  { type: 'weight', g: 28.3495, display: { imperial: 'oz', metric: 'g' } },
  lb:  { type: 'weight', g: 453.592, display: { imperial: 'lb', metric: 'g' } },

  // Weight - Metric
  g:   { type: 'weight', g: 1, display: { imperial: 'oz', metric: 'g' } },
  kg:  { type: 'weight', g: 1000, display: { imperial: 'lb', metric: 'kg' } },
  mg:  { type: 'weight', g: 0.001, display: { imperial: 'oz', metric: 'mg' } },
}

// Maps parse-ingredient unitOfMeasureID to our normalized unit keys
export const UNIT_ALIASES = {
  teaspoon: 'tsp',
  tablespoon: 'tbsp',
  'fluid ounce': 'floz',
  cup: 'cup',
  pint: 'pint',
  quart: 'quart',
  gallon: 'gallon',
  milliliter: 'ml',
  liter: 'l',
  deciliter: 'dl',
  ounce: 'oz',
  pound: 'lb',
  gram: 'g',
  kilogram: 'kg',
  milligram: 'mg',
}

export const PREFERRED_DISPLAY = {
  imperial: {
    volume: [
      { unit: 'gallon', min: 3785.41 },
      { unit: 'quart', min: 946.353 },
      { unit: 'cup', min: 59.147 },
      { unit: 'tbsp', min: 14.787 },
      { unit: 'tsp', min: 0 },
    ],
    weight: [
      { unit: 'lb', min: 453.592 },
      { unit: 'oz', min: 0 },
    ],
  },
  metric: {
    volume: [
      { unit: 'l', min: 1000 },
      { unit: 'ml', min: 0 },
    ],
    weight: [
      { unit: 'kg', min: 1000 },
      { unit: 'g', min: 0 },
    ],
  },
}
