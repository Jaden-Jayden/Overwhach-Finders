const $form = document.querySelector("form");

$form.addEventListener("submit", async (e) => {
	e.preventDefault();

	const formData = new FormData($form);
	const map = formData.get("map");

	console.log(map);

	const reponse = await fetch("https://overfast-api.tekrop.fr/maps");
	const data = await reponse.json();
    
    console.log(data.location)

    const done = data.location + map

    console.log(done)

	for (let i = 0; i < data.length; i++) {
        console.log(maplength);
         console.log(data.location + map);
    }
});
