let arr = [1,2,3,4,5];


Array.prototype.myReduce = function(cb, initialValue) {
    let acc;
    if (initialValue === undefined) {
        acc = this[0];
    } else {
        acc = initialValue;
    }
    
    for (let i = 0; i < this.length; i++) {
        acc = cb(acc,this[i]);
    }

    return acc;
};


function cb(acc, curr) {
    if (curr > 4) {
        acc += curr;
    }
    return acc;
}


// let output =  arr.reduce(cb);
// console.log(output);
let output = arr.myReduce(cb);
console.log(output);


