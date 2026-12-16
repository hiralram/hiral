let arr = [69, 80, 30, 20, 40, 10, 50];

let newArr = [];

for (let i = 0; i < arr.length; i++) {
    if (!newArr.includes(arr[i])) {
        newArr.push(arr[i]);
    }
}

console.log("Original Array: " + arr);
console.log("Array after removing duplicates: " + newArr);
