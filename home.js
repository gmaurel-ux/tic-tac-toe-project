const $form = document.querySelector("form");

let teamChose = "round";
$form.addEventListener("submit", (e) => {
	e.preventDefault();
	let data = new FormData($form);
	let radios = data.get("radios");
	teamChose = radios;

    localStorage.clear();
    localStorage.setItem("teamChose", teamChose);

	if ($form.checkValidity()) {
		window.location.href = "page2.html?select=x";
	}
});
