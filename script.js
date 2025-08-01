let user1Choice = "";
let user2Choice = "";
let isUser1Turn = true;

function makeChoice(choice) {
  if (isUser1Turn) {
    user1Choice = choice;
    document.getElementById("user1-choice").innerText = "Chosen!";
    isUser1Turn = false;
  } 
  else {
    user2Choice = choice;
    document.getElementById("user2-choice").innerText = "Messi: " + user2Choice;

    // to determine the winner between two users...
    let result = "";
    if (user1Choice === user2Choice) {
      result = "It's a Draw!";
    } else if (
      (user1Choice === "Snake" && user2Choice === "Water") ||
      (user1Choice === "Water" && user2Choice === "Gun") ||
      (user1Choice === "Gun" && user2Choice === "Snake")
    ) {
      result = "Ronaldo Wins!";
    } else {
      result = "Messi Wins!";
    }

    // to store the choices and result
    localStorage.setItem("user1Choice", user1Choice);
    localStorage.setItem("user2Choice", user2Choice);
    localStorage.setItem("gameResult", result);

    setTimeout(() => {
      window.location.href = "result.html";
    }, 1000);
    // window.location.href = "result.html";
  }
}
