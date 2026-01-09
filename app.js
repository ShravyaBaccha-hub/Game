let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newbtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");


let turnX = true; // playerX, playerO
let count = 0;
const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8]
];
 
const resetGame = () =>{
    turnX = true;
    count = 0;
    enableBoxes();
    msgcontainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        
        if(turnX === true){
            box.innerText = "X";
            box.style.color = "#7e7387";
            turnX = false;
        }else{
            box.innerText = "O";
            box.style.color = "#2279BC";
            turnX = true;
        }
        box.disabled = true;
        count++;
        
      let isWinner =  checkWinner();

      if (count === 9 && !isWinner){
        gameDraw();
      }
    });
});

const gameDraw = () => {
    msg.innerText =`Game was a Draw` ;
    msgcontainer.classList.remove("hide");
    disableBoxes();
};

const disableBoxes = () => {
    for(box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for(box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (Winner) =>{
    msg.innerText = `\u{1F389} Congratulations, Winner is ${Winner} \u{1F389}`;
    msg.style.color = "#EFBF04";
    msgcontainer.classList.remove("hide");
    disableBoxes();

};

const checkWinner = () =>{
    for(pattern of winPattern){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val !="" )
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                
                showWinner(pos1Val);
            }
    }
};
newbtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);