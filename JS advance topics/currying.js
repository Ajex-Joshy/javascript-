const _ = require('lodash');
// npm install lodash (if not installed)

function curry(func) {
    return function(a) {
        return function(b) {
            return func(a,b);
        };
        
    };
}

function sum(a,b) {
    console.log(a + b);
}

let curriedSum =  curry(sum);
curriedSum(1)(2);


// currying using lodash library

const lodashSum = _.curry(sum);
lodashSum(5)(10);
lodashSum(10,20);
// in lodash we can give as currying or in normal arguments

// now lets implement our own lodash
console.log(sum.length); // this will return the no of umber of declared parameters for a function.

function mySum(sum) {
    let param = sum.length;
    return function find(...args) {
        if (args.length >= param) {
            return sum.apply(this,args);
        } else {
            return function(...args2) {
                let arg = [...args,...args2];
                return find.apply(this,arg);
            };
        }
    };

}

const myLodashSum = mySum(sum);
myLodashSum(10)(200);
myLodashSum(25,2);