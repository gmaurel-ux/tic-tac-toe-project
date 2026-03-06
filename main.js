const search = new URLSearchParams(window.location.search);
console.log(search.get("select"));
const resetBtn = document.querySelector(".btn-reset");
resetBtn.addEventListener("click", () => {
	pawnGrid.fill("");
});

const buttons = document.querySelectorAll("#pawn-btn");
let teamChose = localStorage.getItem("teamChose");
console.log(teamChose);

const pawnGrid = ["", "", "", "", "", "", "", "", ""];

document.addEventListener("DOMContentLoaded", () => {
    
})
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

		// 		if (teamChoose === "croix") {
		// 			buttons[i].innerHTML = `
		//         <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg">
		//         <path fill-rule="evenodd" clip-rule="evenodd" d="M26.9254 0.878679C25.7538 -0.292894 23.8543 -0.292892 22.6827 0.878681L15.2444 8.31702L7.80605 0.87868C6.63447 -0.292893 4.73498 -0.292892 3.5634 0.878681L0.878756 3.56333C-0.292817 4.7349 -0.292815 6.6344 0.878758 7.80597L8.31709 15.2443L0.878756 22.6826C-0.292817 23.8542 -0.292815 25.7537 0.878757 26.9253L3.56341 29.6099C4.73498 30.7815 6.63447 30.7815 7.80605 29.6099L15.2444 22.1716L22.6827 29.6099C23.8543 30.7815 25.7538 30.7815 26.9254 29.6099L29.61 26.9253C30.7816 25.7537 30.7816 23.8542 29.61 22.6826L22.1717 15.2443L29.61 7.80597C30.7816 6.6344 30.7816 4.7349 29.61 3.56333L26.9254 0.878679Z" fill="#31C3BD"/>
		//         </svg>`;
		// 		} else {
		// 			buttons[i].innerHTML =
		// 				`<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
		// <path fill-rule="evenodd" clip-rule="evenodd" d="M31.7412 15.8706C31.7412 7.10551 24.6357 0 15.8706 0C7.10551 0 0 7.10551 0 15.8706C0 24.6357 7.10551 31.7412 15.8706 31.7412C24.6357 31.7412 31.7412 24.6357 31.7412 15.8706ZM9.4048 15.8706C9.4048 12.2996 12.2996 9.4048 15.8706 9.4048C19.4416 9.4048 22.3364 12.2996 22.3364 15.8706C22.3364 19.4416 19.4416 22.3364 15.8706 22.3364C12.2996 22.3364 9.4048 19.4416 9.4048 15.8706Z" fill="#F2B137"/>
		// </svg>
		// `;
		// 		}
	});
}
