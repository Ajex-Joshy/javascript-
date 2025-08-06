pay(123).then(e => console.log(e)).catch(e => console.log(e.message));


function pay(id) {
    const pr = new Promise((resolve,reject) => {
        if (id > 100) {
            resolve('success');
        } else {
            reject(Error('rejected'));
        }
    });
    return pr;
}

function myPromise(executor) {
    
}