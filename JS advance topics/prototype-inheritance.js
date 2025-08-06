
let animal = {
    walk() {
        console.log('Animal Walks');
    }
};

let dog = {
    sound() {
        console.log('Dog barks');
    },
    //__proto__ : animal // not recommended for production
};
//dog.__proto__ = animal; // outdated
Object.setPrototypeOf(dog,animal); // modern & recommended
dog.walk();
console.log(Object.getPrototypeOf(dog));


// here we have shown 3 ways of to set up prototypical inheritance


//console.log(dog.hasOwnProperty('walk')); // red line because of linting
//console.log(dog.hasOwnProperty('sound'));
console.log(Object.prototype.hasOwnProperty.call(dog,'walk'));


