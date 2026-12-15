// Expected Output: 16
// Container With Most Water — LeetCode 11
// 1. Two Pointers: left = 0, right = arr.length - 1.
// 2. Width = right - left.
// 3. Height = Math.min(height[left], height[right]).
// 4. Area = width * smallerHeight.
// Goal: Find the maximum area.]
let height=[1, 3, 2, 5, 4];

// function findmaxarai(arr){
//     let left=0;
//     let right=arr.length-1;
//     let maxarea=0;
//     while(left<right){
//         let width=right-left;
//         let minhinght=Math.min(arr[left],arr[right])
//         let are=width * minhinght;
//         maxarea=Math.max(maxarea,are)
//         if(arr[left]<arr[right]){
//             left++
//         }else{
//             right--
//         }
    
//     }
//     return maxarea;
// }
// console.log(findmaxarai(arr))


function maxarea(height){
    let left=0;
    let right=height.length-1;
    let maxarea=0;
    while(left<right){
        let width=right-left;
        let minhight=Math.min(height[left],height[right]);
        let area=width*minhight;
        maxarea=Math.max(maxarea,area);
        if(height[left]<height[right]){
        left++
    }
    else{
        right--
    }
    }
    return maxarea;
    
}
console.log(maxarea(height))