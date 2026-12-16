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

// const result = partitionBy([1, 3, 2, 4, 2, 6], (n) => n % 2);
// console.log(result);

module.exports = {
    partitionBy,
};
