
for(let i=0;i<=4;i++){
    let row=""
    for(let j=0;j<=4;j++){
        row=row + "*";

    }
    console.log(row)
}
let n=5;
for(let i=0;i<n;i++){
let row=" ";
for(let j=0;j<i;j++){
    row=row+"*"
}
console.log(row)
}
for(let i=1;i<=4;i++){
    let row=""
    for(let j=1;j<=i;j++){
        row=row+j;
        
    }

    console.log(row)

};

//give an array [1,2,3,4,5] give me back a new array with multiplie 2right

// let array=[1,2,3,4,5]
// let newarray=[];
// for(let i=0;i<array.length;i++){
//     newarray.push(array[i]*2)
// }
// console.log(newarray)
// function sum(a,b){
//     return a+b;

// }
// const result=sum(2,3);
// console.log(result);
//map filter // or arraow function
let input=[1,2,3,4,5]
  const ans = input.filter (function(n){
    if(n % 2==0){
        return true;
    }
    return false;
})
console.log(ans)


let char=["R","U","K","S","A","N","A"];
function reverstring(s){
    n=s.length;
    for(let i=0;i<Math.floor(n/2);i++){
        let temp=s[i];
        s[i]=s[n-1-i];
        s[n-1-i]=temp;
    }
    return s
}

const result=reverstring(char);

console.log(result)