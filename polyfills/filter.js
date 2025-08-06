let arr = [1,2,3,4,5];

Array.prototype.myFilter = function(cb) {
    let arr = [];
    for (let i = 0; i < this.length; i++) {
        if (cb(this[i], i, this)) {
            arr.push(this[i]);
    }}
    return arr;
};

console.log(arr.myFilter(e => e < 3));