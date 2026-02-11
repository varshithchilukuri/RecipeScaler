import { parseIngredient } from 'parse-ingredient'
import { generateId } from '../utils/id'
import { categorizeIngredient } from './categorizer'
import { UNIT_ALIASES } from '../data/units'

export function parseRecipeText(rawText) {
  const lines = rawText
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)

  if (lines.length === 0) {
    return { ingredients: [], instructions: '', title: '' }
  }

  const { ingredientLines, instructionLines, titleLine } = separateContent(lines)

  // Parse ingredient lines
  const parsed = parseIngredient(ingredientLines.join('\n'), {
    normalizeUOM: true,
  })

  const ingredients = parsed.map((item, index) => {
    const unitKey = item.unitOfMeasureID
      ? (UNIT_ALIASES[item.unitOfMeasureID] || item.unitOfMeasureID)
      : null

    return {
      id: generateId(),
      originalText: ingredientLines[index] || '',
      quantity: item.quantity,
      quantity2: item.quantity2,
      unit: unitKey,
      unitDisplay: item.unitOfMeasure || '',
      name: item.description || '',
      category: categorizeIngredient(item.description),
      isGroupHeader: item.isGroupHeader || false,
    }
  })

  return {
    ingredients,
    instructions: instructionLines.join('\n'),
    title: titleLine,
  }
}

function separateContent(lines) {
  const ingredientLines = []
  const instructionLines = []
  let titleLine = ''
  let pastIngredients = false
  let foundFirstIngredient = false

  // Common section headers to skip
  const sectionHeaders = /^(ingredients|directions|instructions|method|steps|preparation|for the|notes|tips|nutrition)\s*:?\s*$/i

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    if (pastIngredients) {
      // Skip section headers in instructions
      if (!sectionHeaders.test(line)) {
        instructionLines.push(line)
      }
      continue
    }

    // Skip common section headers
    if (sectionHeaders.test(line)) {
      continue
    }

    const looksLikeIngredient = isLikelyIngredient(line)
    const looksLikeInstruction = isLikelyInstruction(line)

    // First non-header, non-ingredient line could be a title
    if (!foundFirstIngredient && !looksLikeIngredient && i === 0 && line.length < 80) {
      titleLine = line
      continue
    }

    if (looksLikeIngredient) {
      foundFirstIngredient = true
      ingredientLines.push(line)
    } else if (looksLikeInstruction && foundFirstIngredient) {
      pastIngredients = true
      instructionLines.push(line)
    } else if (foundFirstIngredient && line.length > 60) {
      // Long lines after ingredients are probably instructions
      pastIngredients = true
      instructionLines.push(line)
    } else {
      ingredientLines.push(line)
    }
  }

  return { ingredientLines, instructionLines, titleLine }
}

function isLikelyIngredient(line) {
  // Starts with a number, fraction, unicode fraction, or common quantity words
  return /^(\d|[\u00BC-\u00BE\u2150-\u215E]|one |two |three |four |five |six |seven |eight |nine |ten |a |an )/i.test(line) ||
    // Group header pattern: "For the sauce:"
    /^for (the |a )/i.test(line) && line.endsWith(':')
}

function isLikelyInstruction(line) {
  return /^(step\s*\d|directions?|instructions?|\d+[\.\)]\s+[A-Z]|preheat|combine|mix|stir|bake|cook|heat|add the|pour|whisk|fold|let |place|set |serve|remove|transfer|bring|in a |using a )/i.test(line)
}
