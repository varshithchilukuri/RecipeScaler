export function scaleQuantity(quantity, scaleFactor) {
  if (quantity === null || quantity === undefined) return null
  return quantity * scaleFactor
}

export function scaleIngredient(ingredient, scaleFactor) {
  return {
    ...ingredient,
    scaledQuantity: scaleQuantity(ingredient.quantity, scaleFactor),
    scaledQuantity2: scaleQuantity(ingredient.quantity2, scaleFactor),
  }
}

export function scaleAllIngredients(ingredients, scaleFactor) {
  return ingredients.map(ing => scaleIngredient(ing, scaleFactor))
}
