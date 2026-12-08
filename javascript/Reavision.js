// find the largest problem in this aaray;
let arr=[10, 25, 8, 40, 15];
let largest=arr[0];
// how can i find out the largest number in this arr simple okay comparison with tow array
function largestNumber(arr){
    for(let i=1;i<arr.length;i++){
        if(arr[i]>largest){
            largest=arr[i]
        }
    }
    return largest
}
console.log(largestNumber(arr))

//find out the smallest number
function smallestNumber(arr){
    let small = arr[0];
    for(let i=1;i<arr.length;i++){
        if(arr[i]<small){
            small=arr[i]
        }
    }
    return small
}
console.log(smallestNumber(arr))
function summofaaray(arr){
    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum=sum+arr[i]
    }
    return sum;
}
console.log(summofaaray(arr))
function countevenoddNumber(arr){
    let even=0;
    let odd=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i] % 2 === 0){
            even++
        }
        else{
            odd++
        }
    }
    return{
        even:even,
        odd:odd
    }
}
console.log(countevenoddNumber(arr))

function Reaverse(arr){
 let left=0;
let right=arr.length-1;
    while(left<right){
        let temp=arr[left];
        arr[left]=arr[right];
        arr[right]=temp;
        left++;
        right--;

    }
    return arr

}
console.log(Reaverse(arr))
let arr1=["hairkirat","Ruksana","Khatunbiwi"]
function Reaversearr(){
    let left=0;
    let right=arr1.length-1;
   while(left<right){
       let temp=arr1[left];
       arr1[left]=arr1[right];
       arr1[right]=temp
       left++;
       right--;
   }
   return arr1;
}
console.log(Reaversearr(arr1))


function findsecoondlargetNumber(arr){
    let first=-Infinity;
    let second=-Infinity;
    for(let i=0;i<arr.length;i++){
        if(arr[i]>first){
            second=first
            first=arr[i]
        }
        else if(arr[i]>second && arr[i]<first){
            second=arr[i]
        }
    }
    return second
}

console.log( findsecoondlargetNumber(arr))
let arr2= [12, 35, 20, 50, 40, 10];
let target=40
function linearSearch(arr,target){
    for(let i=0;i<arr.length;i++){
        if(arr[i]===target){
            return i
        }

    }
    return -1

}
console.log(linearSearch(arr,target))