// let arr=[10,20,30,40,50]
// function moveZeroend(arr){
//     let x=0;
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]!=0){
//             arr[x]=arr[i]
//             x++;
//         }
//     }
//     for(let i=x;i<arr.length;i++){
//         arr[i]=0;
//     }
//     return arr
// }
// console.log(moveZeroend(arr))

//     let k1=2;
//     let n1=arr.length;
//     k1=k1 % n1;
//     let lastnumner=arr.slice(n1-k1);
//     let firstnumber= arr.slice(0,n1-k1);
//     let result1=lastnumner.
//     concat(firstnumber)
//     console.log(result1)



// let n = 4;
// let k = 11;

// k = k % n; // 3
// let result=arr.slice(n-k).concat(arr.slice(0,n-k));
// console.log(result)

function reverse(arr, left, right) {

    while (left < right) {

        let temp = arr[left];

        arr[left] = arr[right];

        arr[right] = temp;

        left++;
        right--;
    }
}

function rotateArray(arr, k) {

    let n = arr.length;

    if (n === 0) {
        return arr;
    }

    k = k % n;

    // Step 1: Reverse the complete array
    reverse(arr, 0, n - 1);

    // Step 2: Reverse the first k elements
    reverse(arr, 0, k - 1);

    // Step 3: Reverse the remaining elements
    reverse(arr, k, n - 1);

    return arr;
}

let arr = [10, 20, 30, 40, 50];
let k = 2;

console.log(rotateArray(arr, k));

let maxsum = -2;
function maxsubarrysum(arr){
    
    let curretsum=arr[0];
    let maxsum=arr[0];
    for(let i=0;i<arr.length;i++){
        curretsum=Math.max(arr[i],curretsum + arr[i]);
        maxsum=Math.max(maxsum,curretsum)
    }
    return maxsum
}
console.log(maxsubarrysum(arr))

// find out massubaaray sum
function maxsubarray(){
    for(let i=0;i<arr.length;i++){
        for(j=i;j<arr.length;j++){
            let subarray=arr.slice(i,j+1)
            console.log(subarray)
        }
    }
}
maxsubarray(arr)
function findmaxsubaary(arr){
    

}