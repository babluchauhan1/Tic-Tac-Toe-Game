let boxes = document.querySelectorAll(".box");
let winnerposion = document.querySelector(".winnerposion");
let newGameBtn = document.querySelector(".new-game");
let resetBtn = document.querySelector(".reset-game");
let uppercontent = document.querySelector(".uppercontent");
let turno = true;

const winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
]

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turno) {
      box.innerText = "o"
      turno = false;
    } else {
      box.innerText = "x"
      turno = true;
    }
    box.disabled = true;
    checkWinner();
  })
})

boxdisabled = () => {
  boxes.forEach((box) => {
    box.disabled = true
  })
} 

boxEnabled = () => { 
    boxes.forEach((box) => {
      box.innerText = "";
      box.disabled = false;
    }) 
    uppercontent.classList.add("hide")
    turno = false; 
    winnerposion.innerText = "";
} 

showWinner = (posion1) => { 
   winnerposion.innerText = `congratulations winner is ${posion1}`
   uppercontent.classList.remove("hide")
}

const checkWinner = () => {
    for(let pattern of winPatterns) {
        let posion1 = boxes[pattern[0]].innerText;
        let posion2 = boxes[pattern[1]].innerText;
        let posion3 = boxes[pattern[2]].innerText;

        if (posion1 != "" && posion2 != "" && posion3 != "") {
           if (posion1 === posion2 && posion2 === posion3) {
             boxdisabled();
             showWinner(posion1);
           }
        }
    }
} 
 

resetBtn.addEventListener("click", boxEnabled)
newGameBtn.addEventListener("click", boxEnabled) 