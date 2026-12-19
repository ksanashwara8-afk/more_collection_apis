const api = require("../src/collection_apis");

const assert = require("node:assert");
const { describe, it } = require("node:test");

describe("Partition by", () => {
    it("Empty array", () => {
        assert.deepStrictEqual(
            api.partitionBy([], (n) => n % 2),
            [],
        );
    });
    it("Even and odd", () => {
        assert.deepStrictEqual(
            api.partitionBy([1, 2, 4, 1, 3], (n) => n % 2),
            [[1], [2, 4], [1, 3]],
        );
    });
    it("All are odds", () => {
        assert.deepStrictEqual(
            api.partitionBy([1, 23, 3, 41], (n) => n % 2),

            [[1, 23, 3, 41]],
        );
    });
    it("All are evens", () => {
        assert.deepStrictEqual(
            api.partitionBy([12, 2, 32, 4], (n) => n % 2),

            [[12, 2, 32, 4]],
        );
    });
});

describe("Sort the items", () => {
    it("Empty array", () => {
        assert.deepStrictEqual(
            api.orderBy([], (word) => word.length, "asc"),
            [],
        );
    });
    it("Based on length asc", () => {
        assert.deepStrictEqual(
            api.orderBy(
                ["ant", "elephant", "cat"],
                (word) => word.length,
                "asc",
            ),
            ["ant", "cat", "elephant"],
        );
    });
    it("Based on length desc", () => {
        assert.deepStrictEqual(
            api.orderBy(
                ["ant", "elephant", "cat"],
                (word) => word.length,
                "desc",
            ),
            ["elephant", "ant", "cat"],
        );
    });
    it("Based on ascii asc", () => {
        assert.deepStrictEqual(
            api.orderBy(["ant", "elephant", "cat"], (word) => word, "asc"),
            ["ant", "cat", "elephant"],
        );
    });
    it("Based on ascii desc", () => {
        assert.deepStrictEqual(
            api.orderBy(["ant", "elephant", "cat"], (word) => word, "desc"),
            ["elephant", "cat", "ant"],
        );
    });
});

describe("Difference of arrays", () => {
    it("Empty array", () => {
        (api.difference([], [1, 2]), []);
    });
    it("Multiple occurences", () => {
        (api.difference([1, 3, 6, 8, 1, 2], [1, 2]), [3, 6, 8]);
    });
});

describe("Intersection of arrays", () => {
    it("Empty array", () => {
        (api.intersection([], [1, 2]), []);
    });
    it("Multiple occurences", () => {
        (api.intersection([1, 3, 6, 8, 1, 2], [1, 2, 5]), [1, 2]);
    });
});

describe("Skip items", () => {
    it("Empty array", () => {
        (api.drop([], 2), []);
    });
    it("Count as 4", () => {
        (api.drop([1, 3, 6, 8, 1, 2], 4), [1, 2]);
    });
    it("Count as length of array", () => {
        (api.drop([1, 3, 6, 8, 1, 2], 6), []);
    });
});

describe("Take items", () => {
    it("Empty array", () => {
        (api.take([], 2), []);
    });
    it("Count as 4", () => {
        (api.take([1, 3, 6, 8, 1, 2], 4), [1, 3, 6, 8]);
    });
    it("Count as length of array", () => {
        (api.take([1, 3, 6, 8, 1, 2], 6), [1, 3, 6, 8, 1, 2]);
    });
});

describe("Pick properties", () => {
    it("Empty object", () => {
        (api.pick({}, ["name", "score", "city"]), {});
    });
    it("Empty keys array", () => {
        (api.pick({ name: "Asha", score: 0, team: "Blue" }, []), {});
    });
    it("0 as value", () => {
        (api.pick({ name: "Asha", score: 0, team: "Blue" }, [
            "name",
            "score",
            "city",
        ]),
            { name: "Asha", score: 0 });
    });
});

describe("Group elements", () => {
    it("Empty array", () => {
        (api.chunk([], 2), []);
    });
    it("0 as size", () => {
        (api.chunk([1, 3, 5, 6], 0), []);
    });
    it("2 as isze", () => {
        (api.chunk([1, 3, 5, 6, 6], 2), [[1, 3], [5, 6], [6]]);
    });
});

describe("Truthy elements", () => {
    it("Empty array", () => {
        (api.compact([]), []);
    });
    it("all truthy", () => {
        (api.compact([1, 3, 5, 6]), [1, 3, 5, 6]);
    });
    it("truthy and falsy", () => {
        (api.compact(["", 0, [], {}, NaN, undefined, null]), [[], {}]);
    });
});

describe("Take while", () => {
    it("Empty array", () => {
        (api.takeWhile([], (n) => n % 2 === 0), []);
    });
    it("falsy at last", () => {
        (api.takeWhile([1, 3, 5, 6], (n) => n % 2 === 1), [1, 3, 5]);
    });
    it("falsy in middle", () => {
        (api.takeWhile([2, 4, 5, 6], (n) => n % 2 === 0), [2, 4]);
    });
});

describe("Distinct", () => {
    it("Empty array", () => {
        (api.distinct([]), []);
    });
    it("2 duplicates", () => {
        (api.distinct([1, 3, 1, 3, 5]), [1, 3, 5]);
    });
});

describe("Dedupe", () => {
    it("Empty array", () => {
        (api.dedupe([]), []);
    });
    it("no neighbour duplicates", () => {
        (api.dedupe([1, 3, 5, 1, 3]), [1, 3, 5, 1, 3]);
    });
    it("Duplicate neighbours", () => {
        (api.dedupe([1, 1, 2, 2, 4, 5, 1]), [1, 2, 4, 5, 1]);
    });
});
