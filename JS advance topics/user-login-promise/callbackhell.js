// User Login
// check name is valid
// check in db
// send otp
// check otp
// send welcome mail

const nam = 'Arun';

function nameValidity(name,callback) {
    if (/^[A-Za-z\s]+$/.test(name)) {
        console.log('name vlidated sucessfully');
        callback(name);
    } else {
        console.log('name is invalid');
    }
}

function checkDb(name,callback) {
    let data = [
        {
            name : 'Arun',
            mob : '7482904758'
        },
        {
            name : 'Ajex',
            mob : '8547677320'
        }
    ];
    let flag = 0;
    let mob;
    for (let i of data) {
      if (i.name === name) {
        flag = 1;
        mob = i.mob;
        break;
      } 
    }
    if (flag === 1) {
        console.log('user found');
        callback(mob);
    } else {
        console.log('user not found');
    }
}

function sendOtp(mob,callback) {
    if (mob.length === 10) {
        console.log('otp send to ' + mob);
        callback(2345);
    } else {
        console.log('otp not send');
    }
}

function checkOtp(otp,callback) {
    if (otp === 2345) {
        console.log('otp verified successfully');
        callback('success');
    } else {
        console.log('otp is incorrect');
    }
}

function sendMail(status) {
    if (status === 'success') {
        console.log('welcome back to 11jersey.com');
    } else {
        console.log('could not login');
    }
}

nameValidity(nam,(name) => {
    checkDb(name,(mob) => {
        sendOtp(mob,(otp) => {
            checkOtp(otp,(status) => {
                sendMail(status);
            });
        });
    });
});
