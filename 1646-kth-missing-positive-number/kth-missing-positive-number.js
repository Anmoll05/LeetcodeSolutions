/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
    // let obj = {};
    // for (let ch of arr) {
    //     obj[ch] = true;
    // }
    // let c = 0;
    // for (let i = 1; i <= arr[arr.length - 1]; i++) {
    //     if (!(i in obj)) c++;
    //     if (c == k) return i;
    // }
    // return arr[arr.length -1] + k - c;
  
    let l = 0;
    let h = arr.length - 1;

    while (l <= h) {
        const mid = Math.floor((l + h) / 2);

        const diff = arr[mid] - (mid + 1);

        if (diff < k) {
            l = mid + 1;
        } else {
            h = mid - 1;
        }
    }

    return l + k;

};