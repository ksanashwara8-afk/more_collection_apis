const split = require("../src/split_the_array");
const sort = require("../src/sort_the_items");
const diff = require("../src/difference_of_arrays");
const inter = require("../src/intersection_of_arrays");
const skip = require("../src/skip_items");
const take = require("../src/take_the_items");
const pick = require("../src/pick_properties");
const group = require("../src/group_elements");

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

describe("Sort the items", () => {
    it("Empty array", () => {
        assert.deepStrictEqual(
            sort.orderBy([], (word) => word.length, "asc"),
            [],
        );
    });
    it("Based on length asc", () => {
        assert.deepStrictEqual(
            sort.orderBy(
                ["ant", "elephant", "cat"],
                (word) => word.length,
                "asc",
            ),
            ["ant", "cat", "elephant"],
        );
    });
    it("Based on length desc", () => {
        assert.deepStrictEqual(
            sort.orderBy(
                ["ant", "elephant", "cat"],
                (word) => word.length,
                "desc",
            ),
            ["elephant", "ant", "cat"],
        );
    });
    it("Based on ascii asc", () => {
        assert.deepStrictEqual(
            sort.orderBy(["ant", "elephant", "cat"], (word) => word, "asc"),
            ["ant", "cat", "elephant"],
        );
    });
    it("Based on ascii desc", () => {
        assert.deepStrictEqual(
            sort.orderBy(["ant", "elephant", "cat"], (word) => word, "desc"),
            ["elephant", "cat", "ant"],
        );
    });
});

describe("Difference of arrays", () => {
    it("Empty array", () => {
        (diff.difference([], [1, 2]), []);
    });
    it("Multiple occurences", () => {
        (diff.difference([1, 3, 6, 8, 1, 2], [1, 2]), [3, 6, 8]);
    });
});

describe("Intersection of arrays", () => {
    it("Empty array", () => {
        (inter.intersection([], [1, 2]), []);
    });
    it("Multiple occurences", () => {
        (inter.intersection([1, 3, 6, 8, 1, 2], [1, 2, 5]), [1, 2]);
    });
});

describe("Skip items", () => {
    it("Empty array", () => {
        (skip.drop([], 2), []);
    });
    it("Count as 4", () => {
        (skip.drop([1, 3, 6, 8, 1, 2], 4), [1, 2]);
    });
    it("Count as length of array", () => {
        (skip.drop([1, 3, 6, 8, 1, 2], 6), []);
    });
});

describe("Take items", () => {
    it("Empty array", () => {
        (take.take([], 2), []);
    });
    it("Count as 4", () => {
        (take.take([1, 3, 6, 8, 1, 2], 4), [1, 3, 6, 8]);
    });
    it("Count as length of array", () => {
        (take.take([1, 3, 6, 8, 1, 2], 6), [1, 3, 6, 8, 1, 2]);
    });
});

describe("Pick properties", () => {
    it("Empty object", () => {
        (pick.pick({}, ["name", "score", "city"]), {});
    });
    it("Empty keys array", () => {
        (pick.pick({ name: "Asha", score: 0, team: "Blue" }, []), {});
    });
    it("0 as value", () => {
        (pick.pick({ name: "Asha", score: 0, team: "Blue" }, [
            "name",
            "score",
            "city",
        ]),
            { name: "Asha", score: 0 });
    });
});

describe("Group elements", () => {
    it("Empty array", () => {
        (group.chunk([], 2), []);
    });
    it("0 as size", () => {
        (group.chunk([1, 3, 5, 6], 0), []);
    });
    it("2 as isze", () => {
        (group.chunk([1, 3, 5, 6, 6], 2), [[1, 3], [5, 6], [6]]);
    });
});
