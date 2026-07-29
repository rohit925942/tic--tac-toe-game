let boxes = document.querySelectorAll(".box")
let resetbtn = document.querySelector("#reset-btn")
let newgamebtn =document.querySelector("#newgame-btn")
let msgcontainer =document.querySelector(".msg-container")
let msg =document.querySelector("#msg")

let turnO = true
let count = 0

const winpattern =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6]
]

const resetGame = () =>{
    turnO =true
    count = 0
    enableboxes()
    msgcontainer.classList.add("hide")
}
boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        console.log("box was clicked")
        if(turnO){
            box.innerText="O"
            turnO=false
        }else{
            box.innerText="X"
            turnO=true
        }
        box.disabled = true
        count++

        let iswinner = checkwinner()

        if(count === 9 && !iswinner){
            gameDraw()
        }
    })
})

const gameDraw=()=>{
    msg.innerText=`Game was Draw. `
    msgcontainer.classList.remove("hide")
    disableboxes()
}

const disableboxes = () =>{
    for(let box of boxes){
        box.disabled = true
    }
}

const enableboxes = () =>{
    for(let box of boxes){
        box.disabled = false
        box.innerText=""
    }
}

const showwinner = (winner) =>{
    msg.innerText=`Congratulation, winner is ${winner}`
    msgcontainer.classList.remove("hide")
}

const checkwinner = () =>{
    for(let pattern of winpattern){
        let pos1val=boxes[pattern[0]].innerText
        let pos2val=boxes[pattern[1]].innerText
        let pos3val=boxes[pattern[2]].innerText

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                console.log("winner",pos1val)
                showwinner(pos1val)
                disableboxes()
            }
        }
    }
}

newgamebtn.addEventListener("click", resetGame)
resetbtn.addEventListener("click", resetGame)