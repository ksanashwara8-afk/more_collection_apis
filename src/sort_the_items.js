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

// const result = orderBy(
//     ["ant", "elephant", "cat"],
//     (word) => word.length,
//     "asc",
// );
// console.log(result);

module.exports = {
    orderBy,
};
