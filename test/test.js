const split = require("../src/split_the_array");
const assert = require("node:assert");
const { describe, it } = require("node:test");

describe("Partition by", () => {
    it("Empty array", () => {
        assert.deepStrictEqual(
            split.partitionBy([], (n) => n % 2),
            [],
        );
    });
    it("Even and odd", () => {
        assert.deepStrictEqual(
            split.partitionBy([1, 2, 4, 1, 3], (n) => n % 2),
            [[1], [2, 4], [1, 3]],
        );
    });
    it("All are odds", () => {
        assert.deepStrictEqual(
            split.partitionBy([1, 23, 3, 41], (n) => n % 2),

            [[1, 23, 3, 41]],
        );
    });
    it("All are evens", () => {
        assert.deepStrictEqual(
            split.partitionBy([12, 2, 32, 4], (n) => n % 2),

            [[12, 2, 32, 4]],
        );
    });
});
