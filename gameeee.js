function play(userChoice)
{
    const choices=["snake","water","gun"];
    const botChoice= choices[Math.floor(Math.random()*3)];
     let win="";
    if(userChoice === botChoice)
    {
        win= `🤝 Draw! Both chose ${userChoice}`;
    }

  else  if((userChoice === "snake" && botChoice === "water") ||
    (userChoice === "water" && botChoice === "gun") ||
    (userChoice === "gun" && botChoice === "snake")
     )
     {
        win= `🎉 You Win! ${userChoice} beats ${botChoice}`;
     }
     else{
       win= `😢 You Lose! ${botChoice} beats ${userChoice}`;
     }
     document.getElementById("result").innerText= win;

}

