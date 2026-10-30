export const DEFAULT_TEXT_MAX_LENGTH = 92

/**
 * Keeps card copy within a predictable character budget without cutting a word
 * when a nearby word boundary is available.
 *
 * @param {string} value
 * @param {number} [maxLength=DEFAULT_TEXT_MAX_LENGTH]
 * @returns {string}
 */
export const limitTextLength = (value, maxLength = DEFAULT_TEXT_MAX_LENGTH) => {
  if (typeof value !== 'string') return ''

  const normalizedValue = value.trim().replace(/\s+/g, ' ')
  const safeMaxLength = Number.isFinite(maxLength)
    ? Math.max(1, Math.floor(maxLength))
    : DEFAULT_TEXT_MAX_LENGTH

  if (normalizedValue.length <= safeMaxLength) return normalizedValue
  if (safeMaxLength === 1) return '…'

  const availableText = normalizedValue.slice(0, safeMaxLength - 1).trimEnd()
  const lastWordBoundary = availableText.lastIndexOf(' ')
  const canPreserveWholeWord = lastWordBoundary >= Math.floor(safeMaxLength * 0.6)
  const limitedText = canPreserveWholeWord
    ? availableText.slice(0, lastWordBoundary)
    : availableText

  return `${limitedText.trimEnd()}…`
}

