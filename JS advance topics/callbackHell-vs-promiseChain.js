// E - Commerce Order Placement

const cart = ['apple', 'banana','orange','grape'];

// function createOrder(cart, callback) {
//     if (cart.length > 0) {
//         console.log('cart validated');
//         const id = 4567;
//         callback(id);
//     } else {
//         console.log('cart not validated');
//     }
// }

// function proceedToPayment(id,callback) {
//     if (id > 1000) {
//         console.log('payment initiated');
//         const status = 'success';
//         callback(status);
//     } else {
//         console.log('payment not initiated');
//         const status = 'fail';
//         callback(status);
//     }
// } 

// function paymentInfo(status) {
//     if (status === 'success') {
//         console.log('payment success');
//         console.log('order placed');
//     } else {
//         console.log('order not placed');
//     }
// }

// createOrder(cart,(id) =>{
//     proceedToPayment(id, (status) => {
//         paymentInfo(status);
//     });
// });

// this is the callback hell

function createOrder(cart) {
    const pr = new Promise((resolve,reject) => {
        if (cart.length > 0) {
            resolve(3567);
        } else {
            reject(Error('cart not validated'));
        }
    });
    return pr;
}

function proceedToPayment(id) {
    const pr = new Promise((resolve,reject) => {
        if (id > 1000) {
            resolve('success');
        } else {
            reject(Error('payment not initiated'));
        }
    });
    return pr;
}

function paymentInfo(status) {
    console.log(status);
    const pr = new Promise((resolve,reject) => {
        if (status === 'success') {
            resolve('order placed');
        } else {
            reject(Error('order not placed'));
        }
    });
    return pr;
}

// function initiate() {
//     createOrder(cart)
//     .then((id) => {
//         console.log('cart validated');
//         return proceedToPayment(id);
//     })
//     .then ((status) => {
//         console.log('status' + status);
//         console.log('payment initiated');
//         return paymentInfo(status);
//     })
//     .then ((e) => {
//         console.log(e);
//     })
//     .catch(err => console.log(err.message));
// }

// initiate();

async function initiate() {
    try {
        const id =  await createOrder(cart);
        console.log('cart validated');
        const status = await proceedToPayment(id);
        console.log('payment initiated');
        await paymentInfo(status);
        console.log('order placed');
    } catch (err) {
        console.log(err.message);
    }
    
}

initiate();

// in promise chain dont forget to return the next promise