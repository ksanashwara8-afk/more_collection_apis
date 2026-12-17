const chunk = function (items, size) {
    if (size === 0) return [];
    const result = [];
    for (let i = 0; i < items.length; i += size) {
        result.push(items.slice(i, i + size));
    }
    return result;
};

// const result = chunk([1, 2, 3, 4, 5], 0);
// console.log(result);

module.exports = {
    chunk,
};
