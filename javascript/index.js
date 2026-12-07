// let n=120

// for(let i=0;i<n;i++){
//     console.log(i)
// }
// for(let i=0;i<100;i++){
//     console.log("Hello world")
// }
// let n1=100;
// for(let b=1;b<=n1;b++){
//     console.log(b)
// }
// let arr=[2,3,4,5,6,78,4];
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }
// const arrray=["Apna","Name","Ruksana"];
// for(let i=0;i<arrray.length;i++){
//     console.log(arrray[i]);
// };
// var array=[2,3,4,5,6,7];
// for(let i=0;i<array.length;i++){
//     console.log(array[i]);
// };
// console.log("now i want to konw more about let const var diffrence and loop diffrence;")

// let i=0;
// while(i<=10){
//     console.log(i)
//     i++;
// }
// console.log("this will star form 1")
// let j=1;
// while(j<=100){
//     console.log(j);
//     j++;
// }

// let student_marks=[100,200,300,400,500];
// let k=0;
// while(k<student_marks.length){
//     console.log(student_marks[k]);
//     k++;
// };

// console.log("from here start do while loop")
//   let m=1;
// do{
//   console.log(m)
//   m++;
// }while(m<=0);
// console.log("here i am checking in while loop")
// let o=1;
// let length=0;

// while(o<=length){
//     console.log(0)
//     o++;
// }
// console.log("nothing get printend")

// for(let i=0;i<4;i++){
//     for(j=0;j<4;j++){
//         console.log(i,j)
//     }
// }
// console.log("i am checking loop in loop")
// let r=10;
// for(let i=0;i<r;i++){
//     for(let j=0;j<i;j++){
//         console.log(i,j)
//     }

// }
// // let me dry run form my mind
// // let i=0;
// // 0<10;
// // j=0
// // 0<0
// // wrong 
// // 1<10 yes
// // 0<1 yesh  2<0 yesh 2<3;no 0<3;yesh 
// // (print)
// // (1,0)
// // (2,0)
// // (2,1)
// // (2,2)
// // (3,0f
// for(let i=0;i<=4;i++){
//     let row=" "
//     for(let j=0;j<=4;j++){
//         row=row + "*"
//     }
//     console.log(row)

// }
// for(let i=0;i<5;i++){
//     let row="";
//     for(let j=0;j<i+1;j++){
//         row=row +"*";

//     }
//     console.log(row)
    
// }
// // konw how is it working but i do not know how it is working realy i do not know how it works
// console.log("i know how to print this type of stat but i really do not know how it's working i should dry run")

// for(let i=0;i<5;i++){
//     let row=" "
//     for(let j=0;j<6;j++){
//        row=row + "*";
//     }
//     console.log(row)
// }
// console.log("i am only doing dry run right")

// for(let i=0;i<4;i++){
//     for(let j=0;j<4;j++){
//         console.log(i,j);

//     }
// }

// function countdigit(n){
//     if(n==0)return 1;
//   n=Math.abs(n)  
//     let count=0;
//     while(n>0){
//         n=Math.floor(n/10);
//         count++;
//     }
//   return count ;
// }
// let num=-1293492;
// let result=countdigit(num);
// console.log(result)

// let nums=[0,1,1,1,2,2,2,3,3,3,4,4,4,4,4];

//  var remove=function removeduplicatenumber(nums){
//     let x=0;
//     for(let i=0;i<nums.length;i++){
//     if(nums[i]>nums[x]){
//         x=x+1
//         nums[x]=nums[i]
        
//     }
   
// };
// return x+1;

// }
// const result = remove(nums);
// console.log(result);
// console.log(nums);
// let nums = [0,1,1,1,2,2,2,3,3,3,4,4,4,4,4];

// function removeDuplicateNumber(nums) {
//     let val=4;
//     let x = 0;

//     for (let i = 0; i < nums.length; i++) {
//         if (nums[i]!= val) {
//             nums[x] = nums[i];
//                    x=x+1;
//         }
//     }

//     nums.length = x ; 
//     return nums;
// }

// const result = removeDuplicateNumber(nums);

// console.log(result);

let char=["h","e","l","l","o"];

function reverstring(s){
    let n=s.length;
    for(let i=0;i<Math.floor(n/2);i++){
        let temp=s[i];
        
        s[i] = s[n - 1 - i]; 
s[n - 1 - i] = temp
        
    } 
    return s

}
const result=reverstring(char);
console.log(result);
