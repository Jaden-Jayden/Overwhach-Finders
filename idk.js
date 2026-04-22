async function createshit() {
	const reponse = await fetch("http://10.69.4.8:3000/v1/cards", {
		method: "Post",
		headers: {
			"content-type": "application/json",
		},
		body: JSON.stringify({
			name: "Roseline",
			numbre: "007",
			rank: "SS-2",
			isLegendary: true,
			description:"you the know the true and so do I Never give you up Never Gone let you down Never gone run around you so be it",
			image:"http://localhost:3000/static/https://youtu.be/dQw4w9WgXcQ?si=oerpOAiQ42cKxDH4",
		}),
	});
}
