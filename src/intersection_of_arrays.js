const intersection = function (firstItems, secondItems) {
    const inter = firstItems.filter((n) => secondItems.includes(n));
    return inter.filter((value, index) => inter.indexOf(value) === index);
};

// const result = intersection([3, 1, 2, 1, 3], [2, 3]);
// console.log(result);

module.exports = {
    intersection,
};
