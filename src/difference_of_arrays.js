const difference = function (items, excludedItems) {
    return items.filter((n) => !excludedItems.includes(n));
};

// const result = difference([3, 1, 2, 1], [2, 3]);
// console.log(result);

module.exports = {
    difference,
};
