function* numberGenerator(){// * after function makes it generator function
  yield 1// may be 1000 lines of code before yielding
  yield 2
  yield 3
}

// first time this is called it returns 1, next time we call it it retuns 2, and next call it returns 3

let gen = numberGenerator();
console.log(gen.next().value);//1
console.log(gen.next().value);//2
console.log(gen.next().value);//3
console.log(gen.next().value);//undefined, so after 3 yields if we call again it wont go back and give 1, rather it just stops and gives undefined.

let gen2 = numberGenerator();
console.log(gen2.next().value);//1
console.log(gen2.next().value);//2

// sp the next(), we are doing is Iterator, it iterates through the yields and retuns one after the other. function* is generator.