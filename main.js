// const s = "tree"

// var frequencySort = function(s) {
//     const map = new Map();

//     for(let i = 0; i< s.length; i++){
//         map.set(s[i], (map.get(s[i]) || 0) + 1);
//     };

//     const freq = [...map.entries()];

//     freq.sort((a, b) => b[1] - a[1]); 

//     return freq.map(([char, count]) => char.repeat(count)).join('');
// };

// console.log(frequencySort(s));

const user = {
    name: "Shaqib",
    skills: ["JS", "React"]
};

Object.defineProperty(user, "name", {
    writable: false,
    enumerable: false,
});

user.skills.push("Node");
user.name = "Shaqib Khan";

console.log(user);