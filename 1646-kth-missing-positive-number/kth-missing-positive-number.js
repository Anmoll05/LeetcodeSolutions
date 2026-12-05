/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
    let obj = {};
    for (let ch of arr) {
        obj[ch] = true;
    }
    let c = 0;
    for (let i = 1; i <= arr[arr.length - 1]; i++) {
        if (!(i in obj)) c++;
        if (c == k) return i;
    }
    return arr[arr.length -1] + k - c;
};