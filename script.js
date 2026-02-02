function goToPage(number) {
  const pages = document.querySelectorAll(".page");
  pages.forEach(page => page.classList.remove("visible"));

  document.getElementById(`page-${number}`).classList.add("visible");
}

function nope() {
  alert("Wrong answer 😌 Try again.");
}

function yes() {
  goToPage(4);

  const song = document.getElementById("song");
  song.volume = 0.7;
  song.play();
}