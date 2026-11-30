/**
 * Format a number as money with commas and appropriate decimals
 * @param amount - The amount to format
 * @returns Formatted money string (e.g., "$2,025", "$1,000.50")
 */
export function formatMoney(amount: number): string {
  // Check if the amount has decimals
  const hasDecimals = amount % 1 !== 0
  
  if (hasDecimals) {
    // Format with up to 2 decimal places, removing trailing zeros
    return `$${amount.toLocaleString('en-US', { 
      minimumFractionDigits: 0,
      maximumFractionDigits: 2 
    })}`
  } else {
    // Format as integer with commas
    return `$${amount.toLocaleString('en-US', { 
      minimumFractionDigits: 0,
      maximumFractionDigits: 0 
    })}`
  }
}
