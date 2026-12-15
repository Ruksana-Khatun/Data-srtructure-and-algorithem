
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
// let arr = ["h","e","l","l","o"];
// function Reversstring(arr){
//     let left=0
//     let right=arr.length-1;
//     while(left<right){
//         let temp=arr[left];
//         arr[left]=arr[right];
//         arr[right]=temp
//         left++
//         right--
       
//     }
//    return arr
// }

// console.log(Reversstring(arr))
let s = ["c", "o", "d", "e"];
function Rverstring(s){
// if it is let left=arr[0]
//  let arr[0]=c
    //  let left =0  mean 0 index 
    let left=0 
    let right=s.length-1;
    while(left<right){
        // this mean arr[0]
        // if it was let left  arr[0]
        //  then arr[arr[0]] this would be okay 
        let temp=s[left];
        // now tell me 
        // s[0]=c s[3]=e
        // s[3]=e s[0]=c
        // s[1]=o s[2]=d
        //  s[2]=d s[1]=o
        //   2<1 nope go ahead get it yout form function
        s[left]=s[right];
        s[right]=temp
        left ++;
        right--

    }
    return s


}
console.log(Rverstring(s))

