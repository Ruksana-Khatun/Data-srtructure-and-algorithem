// find the largest problem in this aaray;
let arr=[10, 20, 300, 40];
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
let target=300
function linearSearch(arr,target){
    for(let i=0;i<arr.length;i++){
        if(arr[i]===target){
            return i
        }

    }
    return -1

}
console.log(linearSearch(arr,target))
function isdorted(arr){
    for(let i=1;i<arr.length;i++){
        if(arr[i]>arr[i-1]){
            return false
        }
    }
    return true
}
console.log(isdorted(arr))
let arr3 = [5, 5, 10, 10, 15, 20, 20];
let result=[]

function removeDuplicates(arr1) {
    for(let i=0;i<arr3.length;i++){
        if(arr3[i]!==arr3[i-1]){
            result.push(arr3[i])
        }
    }
    return result

    // Write your code here

}

console.log(removeDuplicates(arr3));
let array=[5,5,5,5,5,5,5,5,5, 10, 15, 20]
function removeDuplicate(array){
    let result=[];
    for(let i=0;i<array.length;i++){
        if(array[i]!==array[i-1]){
            result.push(array[i])
        }
    }
    return result

}
console.log(removeDuplicate(array))

let arra = [1, 2, 3, 5, 6, 7];
let n = 7;

function findMissingNumber(arra, n) {
    let expectendNumber=n*(n+1)/2;
    let actuallsum=0;
    for(let i=0;i<arra.length;i++){
        actuallsum+=arra[i]
    }
 return expectendNumber-actuallsum
    // Write your code here

}
console.log(findMissingNumber(arra,n))

function binarysearch(arr,target){
    
    let left=0;
    let right=arr.length-1
    while(left<=right){
        let mid=Math.floor((left+right)/2)
        if(arr[mid]==target){
            return mid;
        }
        else if(arr[mid]>target){
            right=mid-1
        }
        else{
            left=mid+1
        }
    }
    return -1;
}
console.log(binarysearch(arr,target));
let arrr = [3, 4, 6, 8, 10];
let taget = 14;
// Find two numbers whose sum equals the target. Return their indexes.
function sumofarray(){
    for(let i=0;i<arrr.length;i++){
        for(let j=i+1;j<arrr.length;j++){
            if(arrr[i]+arrr[j]===taget){
                return[i,j]
            }
        }
    }
    return -1;

}
console.log(sumofarray(arrr))