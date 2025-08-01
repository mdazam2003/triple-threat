window.onload = function () {
  const result = localStorage.getItem("gameResult");
  const user1Choice = localStorage.getItem("user1Choice");
  const user2Choice = localStorage.getItem("user2Choice");

  document.getElementById("result-heading").innerText = result;
  document.getElementById("choices").innerText =
      `Ronaldo Chose: ${user1Choice} \nMessi Chose: ${user2Choice}`;
};

function goBack() {
  window.location.href = "index.html";
}
