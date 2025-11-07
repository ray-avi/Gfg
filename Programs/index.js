// 1. Multiplication Table

// let n=2

// for(i=1;i<=10;i++){
//     res= n*i;
//     // console.log(res)
//     console.log(`${n}*${i}= ${res}`);
// }

// 2. Factorial

// let a=5

// for(i=5;i>0;i--){
//     res=
// }


// let marks= 67;
// switch(marks){

// case(marks>90):
//     console.log("Grade A")
//     break;

// case(marks<90):
// console.log("Grade B")
// break;

// case(marks<80):
// console.log("Grade C")
// break;

// default:
//     console.log("Fail")
//     break;

// }


function isPrime(num) {
  // Numbers less than or equal to 1 are not prime
  if (num <= 1) {
    return false;
  }

  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) {
      return false; 
    }
  }

  return true; 
}

// Example usage:
console.log(isPrime(7));    // Output: true
console.log(isPrime(10));   // Output: false
console.log(isPrime(2));    // Output: true
console.log(isPrime(1));    // Output: false





let arr=[1,2,4,5,7,]



for (let i=2; i<arr[i]/2  ;i++){


}
