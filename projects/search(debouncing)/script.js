
            

function insertCard(src,title) {
    card = `<div class="card" style="width: 18rem;">
                <img src='${src}' class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">${title}</h5>
                    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                    <a href="#" class="btn btn-primary">Go somewhere</a>
                </div>
            </div>`
    document.getElementById('card-container').innerHTML = card;
}
//insertCard(src,title)

data = [
    {
        src : 'assets/pizzahut.avif',
        title : 'Pizza Hut',
        tags : ['pizza','Pizza']
    },
    {
        src : 'assets/biriyani.avif',
        title : 'Biriyani.com',
        tags : ['biriyani','Biriyani']
        
    },
    {
        src : 'assets/cake.avif',
        title : 'Cake World',
        tags : ['cake','Cake']
    },
    {
        src : 'assets/shake.avif',
        title : 'Shake palace',
        tags : ['shake','Shake']
    },
    
]

let findValue = debouceGetValue(getValue,400)
document.getElementById('search-box').addEventListener('keyup', (e) => {
    findValue()
})

function getValue() {
    let value = document.getElementById('search-box').value;
    return value
}

function displayCard(value) {
    for (let i of data ){
        for (let j of i.tags) {
            if (value.includes(j)) {
                insertCard(i.src, i.title);
                break;
            }
        }
    }
}

function debouceGetValue(cb,delay) {
    let timerId;
    return function () {
        clearTimeout(timerId);
        timerId = setTimeout(() => {
            let val = cb()
            displayCard(val)
            console.log(val)
        },delay);
    }
}





