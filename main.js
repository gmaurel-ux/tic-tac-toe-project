const resetBtn = document.querySelector(".btn-reset");
const buttons = document.querySelectorAll("#pawn-btn");
const dialog = document.querySelector("#dialog-1");
const quit = document.querySelector(".btn-quit-game");

const search = new URLSearchParams(window.location.search);
console.log(search.get("select"));

let teamChose = localStorage.getItem("teamChose");
console.log("teamchose", teamChose);

const pawnGrid = ["", "", "", "", "", "", "", "", ""];

resetBtn.addEventListener("click", () => {
	pawnGrid.fill();
});

document.addEventListener("DOMContentLoaded", () => {
	for (let i = 0; i < buttons.length; i++) {
		buttons[i].addEventListener("click", () => {
			if (pawnGrid[i] === "") {
				const pawn = document.createElement("img");
				if (teamChose === "croix") {
					pawn.classList.add("piont-croix");
					teamChose = "rond";
					pawnGrid[i] = "croix";
				} else {
					pawn.classList.add("piont-rond");
					teamChose = "croix";
					pawnGrid[i] = "rond";
				}
				console.log(pawnGrid);
				buttons[i].appendChild(pawn);
			}
		});
	}
});

closeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.parentElement.close();
  });
});