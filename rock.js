let userscore=0;
let compscore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const user=document.querySelector("#user");
const comp=document.querySelector("#comp");



const gencomchoice=()=>{
    const option=["rock","paper","scissors"];
    const randid=Math.floor(Math.random()*3);
    return option[randid];
}


const gamedraw=()=>{
    console.log("game Draw");
    msg.innerText="Draw Game. Play Again..";
    msg.style.backgroundColor ="#03045e";
}



const showwinner=(userwin,userchoice,compchoice)=>{
    if(userwin){
        userscore++;
        user.innerText=userscore;
        console.log("you win!");
        msg.innerText=`You Win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor ="Green";
    }
    else{
        compscore++;
        comp.innerText=compscore;
        console.log("you lose");
        msg.innerText=`You Lose. ${compchoice} beats Your ${userchoice}`;
        msg.style.backgroundColor ="Red";

    }

}



const playgame=(userchoice)=>{
    console.log("user choice =",userchoice);
    const compchoice=gencomchoice(); 
    console.log("comp choice =",compchoice);
    if(userchoice===compchoice){
        gamedraw();
    }
    else{
        let userwin= true;
        if(userchoice==="rock"){
            // paper scissor
            userwin=compchoice==="paper" ? false : true;

        }
        else if(userchoice==="paper"){
            // rock scisssor
            userwin=compchoice==="scissors" ? false : true;

        }
        else{
            // rock paper
            userwin=compchoice==="rock" ? false : true;

        }
        showwinner(userwin,userchoice,compchoice);
    }

}

choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playgame(userchoice);

    })
    
});