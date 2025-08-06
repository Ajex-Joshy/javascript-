let col = 1, row = 1
let player = 1
const container = document.getElementById("game-board")
const pawn = 'fa-solid fa-chess-pawn elements'
const rook = 'elements fa-solid fa-chess-rook'
const knight = 'fa-solid fa-chess-knight elements'
const bishop = 'fa-solid fa-chess-bishop elements'
const queen = 'fa-solid fa-chess-queen elements'
const king = 'fa-solid fa-chess-king elements'
let pieceClass = null
for (let i = 8; i >= 1; i--) {
    for (let j = 97; j <= 104; j++) {
        const div = document.createElement("div")
        div.id = i + String.fromCharCode(j)
        //div.textContent = i + String.fromCharCode(j)
        if (i % 2 != 0) {
            if (j % 2 != 0) {
                div.className = "box-black"
            } else {
                div.className = "box-white"
            }
        } else {
            if (j % 2 != 0) {
                div.className = "box-white"
            } else {
                div.className = "box-black"
            }
        }
        if (i === 2 || i == 7) {
            pieceClass = pawn
        } else if ((i == 1 || i == 8) && (j == 97 || j == 104)) {
            pieceClass = rook
        } else if ((i == 1 || i == 8) && (j == 98 || j == 103)) {
            pieceClass = knight
        } else if ((i == 1 || i == 8) && (j == 99 || j == 102)) {
            pieceClass = bishop
        } else if ((i == 1 || i == 8) && (j == 100)) {
            pieceClass = queen
        } else if ((i == 1 || i == 8) && (j == 101)) {
            pieceClass = king
        } else {
            pieceClass = null
        }
        
        if (pieceClass) {
            let icon = document.createElement("i")
            icon.className = pieceClass
            icon.classList.add(i <= 2 ? "color-red" : "color-blue");
            div.appendChild(icon)
        }
        container.appendChild(div)
    }
}


function moves(playerNo,row) {
    let selectedBox = null
    let validMoves = []
    let nextId1
    let nextId2

    document.getElementById('game-board').addEventListener('click', (e) => {
        let boxId = e.target.id
        console.log(boxId)

        if (!boxId) return

        // First click: select and show moves
         if (playerNo % 2 != 0) {
            nextId1 = String(Number(boxId[0]) + 1) + boxId[1]
            nextId2 = String(Number(boxId[0]) + 2) + boxId[1]
         } else {
            nextId1 = String(Number(boxId[0]) - 1) + boxId[1]
            nextId2 = String(Number(boxId[0]) - 2) + boxId[1]
         }

        if (boxId[0] === row) {
            selectedBox = boxId
            validMoves = [nextId1, nextId2]
            validMoves.forEach(id => {
                document.getElementById(id)?.classList.add("indicator")
            })
        }

        // Second click: move to valid box
        if (validMoves.includes(boxId)) {
            let originalIcon = document.getElementById(selectedBox).querySelector("i")
            if (originalIcon) {
                let icon = document.createElement("i")
                icon.className = originalIcon.className
                document.getElementById(boxId).appendChild(icon)
                originalIcon.remove() // remove from original spot
                validMoves.forEach(id => {
                    document.getElementById(id)?.classList.remove("indicator")
                })
            }

        }

        
    })

}

moves(1,'2')
moves(2,'7')