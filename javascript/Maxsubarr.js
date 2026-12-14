
//  let arr=[10, 25, 8, 40, 15]
// function findmaxsubaaay(){
//     let currentsum=arr[0];
//     let maxsum=arr[0];
//     for(let i=1;i<arr.length;i++){
//         currentsum=Math.max(arr[i],currentsum +arr[i])
//         maxsum=Math.max(maxsum,currentsum)
        
//     }
//     return maxsum;
// }
// console.log(findmaxsubaaay(arr))

// let arr = [-2, 3, -1, 5, -2];
// function findsubaaray(arr){
//     let max=arr[0];
//     let sum=arr[0];
//     for(let i=1;i<arr.length;i++){
//         sum=Math.max(arr[i],sum + arr[i]);
//         max=Math.max(sum,max)


//     }
//     return max
// }
// console.log(findsubaaray(arr))
let arr = ["h","e","l","l","o"];
function Reversstring(arr){
    let left=0
    let right=arr.length-1;
    while(left<right){
        let temp=arr[left];
        arr[left]=arr[right];
        arr[right]=temp
        left++
        right--
       
    }
   return arr
}

console.log(Reversstring(arr))
