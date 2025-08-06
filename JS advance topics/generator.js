function* generateSequence() {
    yield 1;
    yield 2;
    return 4;
}

const generator = generateSequence();
console.log(generator);
const one = generator.next();
console.log(one);
console.log(one.value);
console.log(one.done);

console.log(generator.next());
console.log(generator.next());
console.log(generator.next());

for (let i of generateSequence()) {
    console.log(i);
}



function* sequence(start, end) {
  for (let i = start; i <= end; i++) {
    yield i;
  }
}

const num = sequence(1,10);
console.log(num.next().value);
console.log(num.next().value);
console.log(num.next().value);


function* first() {
    yield 20;
    yield 30;
}


function* second() {
    yield 10;
    yield* first();
    yield 40;
}

const n = second();


console.log(n.next().value);
console.log(n.next().value);
console.log(n.next().value);
console.log(n.next().value);



