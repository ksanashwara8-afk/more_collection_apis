const partitionBy = (items, selectKey) => {
    const result = [];
    const keys = items.map(selectKey);

    let start = 0;

    for (let i = 1; i <= items.length; i++) {
        if (i === items.length || keys[i] !== keys[i - 1]) {
            result.push(items.slice(start, i));
            start = i;
        }
    }
    return result;
};

const orderBy = (items, selectValue, direction) => {
    return items.sort((a, b) => {
        const valueA = selectValue(a);
        const valueB = selectValue(b);

        if (valueA > valueB) {
            return direction === "asc" ? 1 : -1;
        }
        if (valueA < valueB) {
            return direction === "asc" ? -1 : 1;
        }
    });
};

const difference = (items, excludedItems) =>
    items.filter((n) => !excludedItems.includes(n));

const intersection = (firstItems, secondItems) => {
    const inter = firstItems.filter((n) => secondItems.includes(n));
    return inter.filter((value, index) => inter.indexOf(value) === index);
};

const drop = (items, count) => items.slice(count);

const take = (items, count) => items.slice(0, count);

const pick = (object, keys) => {
    const a = {};

    for (const i in object) {
        if (keys.includes(String(i))) {
            a[i] = object[i];
        }
    }
    return a;
};

const chunk = (items, size) => {
    if (size === 0) return [];
    const result = [];

    for (let i = 0; i < items.length; i += size) {
        result.push(items.slice(i, i + size));
    }
    return result;
};

const compact = (items) => items.filter((x) => Boolean(x));

const takeWhile = (items, predicate) => {
    const result = [];

    for (const i of items) {
        if (!predicate(i)) return result;
        result.push(i);
    }
};

const distinct = function (items) {
    const result = [];

    for (let i = 0; i < items.length; i++) {
        if (!result.includes(items[i])) {
            result.push(items[i]);
        }
    }
    return result;
};

const dedupe = function (items) {
    const result = [];

    for (let i = 0; i < items.length; i++) {
        if (i === 0 || items[i] !== items[i - 1]) {
            result.push(items[i]);
        }
    }
    return result;
};

module.exports = {
    partitionBy,
    orderBy,
    difference,
    intersection,
    drop,
    take,
    pick,
    chunk,
    compact,
    takeWhile,
    distinct,
    dedupe,
};
