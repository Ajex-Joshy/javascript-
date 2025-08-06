let arr = [1,2,3,4,5];

function printItems(n) {
    console.log(n);
}
arr.forEach(printItems);


Array.prototype.myForEach = function(cb) {
    for (let i = 0; i < this.length; i++) {
        cb(this[i]);
    }
};

arr.myForEach(e => console.log(e));