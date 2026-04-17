import { merge } from "../src/merge";

describe("merge function", () => {

  test("basic case", () => {
    const c1 = [1, 3, 5];
    const c2 = [9, 7, 6];
    const c3 = [2, 4, 8];

    expect(merge(c1, c2, c3)).toEqual([1,2,3,4,5,6,7,8,9]);
  });

  test("with empty arrays", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("one empty", () => {
    expect(merge([1,2], [], [3,4])).toEqual([1,2,3,4]);
  });

  test("duplicates", () => {
    const c1 = [1, 2];
    const c2 = [5, 3, 2];
    const c3 = [2, 6];

    expect(merge(c1, c2, c3)).toEqual([1,2,2,2,3,5,6]);
  });

});