

// This was my approach

// let arr = [1, 2, 4, 7, 11, 15];
//  let target=15
// function twosum(arr,target){
//     let left=0;
//     let right=arr.length-1
//     while(left<right){
//         if(arr[left]+arr[right]===target)
//         return{
//             left,right

//         } 
        
//     }

// }
// console.log(twosum(arr,target))


// This is gpt repsonse

// function twoSum(arr, target) {

//     let left = 0;
//     let right = arr.length - 1;

//     while (left < right) {

//         let sum = arr[left] + arr[right];

//         if (sum === target) {
//             return [left + 1, right + 1];
//         }

//         else if (sum < target) {
//             left++;
//         }

//         else {
//             right--;
//         }
//     }

//     return [];
// }

// let arr = [1, 2, 4, 7, 11, 15];
// let target = 15;


// console.log(twoSum(arr, target));

let arr = [2, 4, 6, 8, 10];
let target = 10;

let left = 0;
let right = 4;
function towsummarray(arr,target){
    let left=0;
    let right=arr.length-1;
    while(left<right){
        let sum=arr[left]+arr[right];
        if(sum===target){
             return [left +1,right + 1]
            
        }
        else if (sum<left){
            left++
        }
        else{
            right--
        }
    }
}
console.log(towsummarray(arr,target))