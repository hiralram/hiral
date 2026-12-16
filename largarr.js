let arr = [10, 50, 30, 80, 60];
arr.sort(function(a, b) {
    return b-a;
});

console.log("Second Largest Number: " + arr[1]);