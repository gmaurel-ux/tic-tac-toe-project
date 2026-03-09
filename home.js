const $form = document.querySelector("form");

$form.addEventListener("submit", (e) => {
	e.preventDefault();
	let data = new FormData($form);
	let radios = data.get("radios");

	localStorage.setItem("teamChose", radios);

	window.location.href = "page2.html?select=x";
});
