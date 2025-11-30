const unroll = require("./unroll");

describe("#unroll", function () {

  it("is a function", function () {
    expect(typeof unroll).toEqual("function");
  });

  it("handles empty array", function () {
    expect(unroll([])).toEqual([]);
  });

  it("handles single element array", function () {
    expect(unroll([[1]])).toEqual([1]);
  });

  it("handles 2x2 array", function () {
    const square = [
      [1, 2],
      [3, 4]
    ];
    expect(unroll(square)).toEqual([1, 2, 4, 3]);
  });

  it("handles 3x3 array with strings", function () {
    const smallerSquare = [
      ["a", "b", "c"],
      ["d", "e", "f"],
      ["g", "h", "i"]
    ];
    expect(unroll(smallerSquare)).toEqual(["a", "b", "c", "f", "i", "h", "g", "d", "e"]);
  });

  it("handles 4x4 array with numbers", function () {
    const square = [
      [1, 2, 3, 4],
      [5, 6, 7, 8],
      [9, 10, 11, 12],
      [13, 14, 15, 16]
    ];
    expect(unroll(square)).toEqual([1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10]);
  });

  it("handles 5x5 array", function () {
    const square = [
      [1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10],
      [11, 12, 13, 14, 15],
      [16, 17, 18, 19, 20],
      [21, 22, 23, 24, 25]
    ];
    const result = unroll(square);
    expect(result).toEqual([
      1, 2, 3, 4, 5,
      10, 15, 20, 25,
      24, 23, 22, 21,
      16, 11, 6,
      7, 8, 9,
      14, 19,
      18, 17,
      12,
      13
    ]);
    // Verify all 25 elements are present
    expect(result.length).toBe(25);
  });

  it("handles array with mixed types", function () {
    const square = [
      [1, "two", 3],
      [true, null, false],
      ["a", "b", "c"]
    ];
    expect(unroll(square)).toEqual([1, "two", 3, false, "c", "b", "a", true, null]);
  });

});
