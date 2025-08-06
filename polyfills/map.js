let arr = [1,2,3,4,5];

console.log(arr.map(e => e*2));

Array.prototype.myMap = function(cb) {
    let arr = [];
    for(let i = 0; i < this.length; i++) {
        arr.push(cb(this[i]));
    }
    return arr;
};

arr.myMap(e => e*2);