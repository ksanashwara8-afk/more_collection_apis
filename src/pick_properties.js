const pick = (object, keys) => {
    const a = {};
    for (const i in object) {
        if (keys.includes(String(i))) {
            a[i] = object[i];
        }
    }
    return a;
};

// const result = pick({ name: "Asha", score: 0, team: "Blue" }, [
//     "name",
//     "score",
//     "city",
// ]); //{ name: "Asha", score: 0 }
// console.log(result);

module.exports = {
    pick,
};
