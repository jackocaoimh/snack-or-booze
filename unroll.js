/**
 * Unrolls a square array in a spiral pattern.
 * 
 * Traverses the square array starting from the top-left corner, moving right,
 * then down, then left, then up, repeating until all elements are collected.
 * 
 * @param {Array<Array>} squareArray - A square array (n x n grid)
 * @returns {Array} - A single array containing values in spiral order
 * 
 * @example
 * const square = [
 *   [1, 2, 3, 4],
 *   [5, 6, 7, 8],
 *   [9, 10, 11, 12],
 *   [13, 14, 15, 16]
 * ];
 * unroll(square); // [1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10]
 */
function unroll(squareArray) {
  // Handle edge cases
  if (!squareArray || squareArray.length === 0) {
    return [];
  }
  
  if (squareArray.length === 1) {
    return squareArray[0];
  }

  const result = [];
  let top = 0;
  let bottom = squareArray.length - 1;
  let left = 0;
  let right = squareArray[0].length - 1;

  // Traverse in spiral pattern
  while (top <= bottom && left <= right) {
    // Move right along the top row
    for (let i = left; i <= right; i++) {
      result.push(squareArray[top][i]);
    }
    top++;

    // Move down along the right column
    for (let i = top; i <= bottom; i++) {
      result.push(squareArray[i][right]);
    }
    right--;

    // Move left along the bottom row (if there's still a row to traverse)
    if (top <= bottom) {
      for (let i = right; i >= left; i--) {
        result.push(squareArray[bottom][i]);
      }
      bottom--;
    }

    // Move up along the left column (if there's still a column to traverse)
    if (left <= right) {
      for (let i = bottom; i >= top; i--) {
        result.push(squareArray[i][left]);
      }
      left++;
    }
  }

  return result;
}

module.exports = unroll;
