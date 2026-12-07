// there are three way to srote variable 

// find the largest number
//  let arr=[10, 25, 8, 40, 15]

// let largest=arr[0];
// function findlargest(arr){
//     if (arr.length === 0) {
//         return null;
//     }

// for(let i=1;i<arr.length;i++){
//     if(arr[i]>largest){
//         largest=arr[i];
//     }
//    }
//    return largest;

// }

// console.log(findlargest(arr))
// and the complexity of this is 
// we have 5 number comparison hum kr rhe hi 4 time mean 
// agr humare pas 100 number rhega to 99 time mean n time hum kr rhe hi 
// bing of o(n)
// SPACE O USE ONL LARGEST MEAN 1 O(1)
// let arr=[10, 25, 8, 40, 15]

// function findSmallest(arr) {
//     let small=arr[0]
// for(let i=1;i<arr.length;i++){
//   if(arr[i]<small){
//     small=arr[i]
// }

// }
// return small
// }

// console.log(findSmallest(arr));

// function findSmallest(arr) {
//     if (arr.length === 0) {
//         return null;
//     }

//     let small = arr[0];

//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] < small) {
//             small = arr[i];
//         }
//     }

//     return small;
// }
//  let arr=[10, 15, 20, 25, 30, 35]
// function checkoddeven(arr){
//     let odd=0
//     let even=0;
//     for(let i=0;i<arr.length;i++){
//         if(i % 2 == 0){
//             even++
//         }
//         else{
//             odd++
//         }
//     }
//     return{
//         even:even,
//         odd:odd

//     } 
// }
// console.log(checkoddeven(arr))

// function reversandaary(arr){
//     let left=0;
//     let right=arr.length-1;
//     while(left<right){
//         let temp=arr[left]
//          arr[left] = arr[right];
//         arr[right] = temp;
//         left++;
//         right--;

//     }
//     return arr;
// }
// console.log(reversandaary([10, 20, 30, 40, 50]));

// function reverarry(arr){
//     let left=0;
//     let right=arr.length-1;
//     while(left<right){
//         let temp=arr[left];
//         arr[left]=arr[right];
//         arr[right]=temp;
//         left++;
//         right--;
//     }
//     return arr;
// }
// console.log(reverarry(arr))
// let arr=[10, 15, 20, 25, 30, 35]
// function secondlargest(arr){
//     let largest=-Infinity
//     let second=-Infinity
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>largest){
//             second=largest
//             largest=arr[i];
//         }
//         else if (arr[i] > second && arr[i] < largest) {

//             second = arr[i];
//         }
         
    

//     }
//     return second;
// }
// console.log(secondlargest(arr))let arr=[10, 15, 20, 25, 30, 35]
//  function linearSearch(arr, target) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === target) {
//             return i;
//         }
//     }

//     return -1;
// }

// console.log(linearSearch([10, 20, 30, 40, 50], 30));
// let arr=[10,12,3,5,67]
// let target=5;
// function linearsearch1(arr,target){
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]==target){
//             return i;
//         }
//     }
//     return -1;
// }
// console.log(linearsearch1(arr,target))
// let arr=[10,20,30,40,50];
// let target=50;
// function binarysearch(arr,target){
//     for(let i=0;i<arr.length/2;i++){
//         if(arr[i]==target)
//             return i;

//     }
// return -1;
// // }
// console.log(binarysearch(arr,target))
// function binarySearch(arr, target) {
//     let left = 0;
//     let right = arr.length - 1;

//     while (left <= right) {
//         let mid = Math.floor((left + right) / 2);

//         if (arr[mid] === target) {
//             return mid;
//         } 
//         else if (arr[mid] < target) {
//             left = mid + 1;
//         } 
//         else {
//             right = mid - 1;
//         }
//     }

//     return -1;
// }

// console.log(binarySearch([10, 20, 30, 40, 50], 40));

// let arr = [2, 4, 6, 8, 10, 12, 14];
// let target = 4;

// function binarySearch(arr,target){
//     let left=arr[0]
//     let right=arr.length-1;
//     let mid=Math.floor(left+right)/2;
//     while(left<=right){
//         if(arr[mid]==target){
//             return target
//         }
//          else if (arr[mid] < target) {
//             left = mid + 1;
//         } else {
//             right = mid - 1;
//         }
        
//     }
// }
// console.log(binarySearch(arr, target));

// find two number sum whoese index is equal to target
// function twoSum(arr, target) {

//     for (let i = 0; i < arr.length; i++) {

//         for (let j = i + 1; j < arr.length; j++) {

//             if (arr[i] + arr[j] === target) {
//                 return [i, j];
//             }

//         }
//     }

//     return [];
// }

// let arr = [3, 4, 6, 8, 10];
// let target = 14;

// console.log(twoSum(arr, target));

 