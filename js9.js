
const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");

const countryCard = document.getElementById("countryCard");
const message = document.getElementById("message");

searchBtn.addEventListener("click", searchCountry);

countryInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchCountry();
    }
});

async function searchCountry() {

    const country = countryInput.value.trim();

    if (!country) {
        showMessage("Please enter a country name!");
        return;
    }

    message.classList.remove("hidden");
    message.innerHTML = "<h2>🔍 Searching...</h2>";
    countryCard.classList.add("hidden");

    try {

        const url = `https://restcountries.conventus.de/v3.1/name/${encodeURIComponent(country)}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Country not found!");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            throw new Error("Country not found!");
        }

        displayCountry(data[0]);

    } catch (error) {

        console.error("API Error:", error);

        showMessage(
            "Country not found! Please check your internet connection or country name."
        );
    }
}

function displayCountry(country) {

    document.getElementById("countryName").textContent =
        country.name.common;

    document.getElementById("officialName").textContent =
        country.name.official;

    document.getElementById("flag").src =
        country.flags.png || country.flags.svg;

    document.getElementById("flag").alt =
        country.name.common + " flag";

    document.getElementById("capital").textContent =
        country.capital?.join(", ") || "Not available";

    document.getElementById("population").textContent =
        country.population?.toLocaleString("en-IN") || "Not available";

    document.getElementById("region").textContent =
        country.region || "Not available";

    document.getElementById("subregion").textContent =
        country.subregion || "Not available";

    const currencies = country.currencies
        ? Object.values(country.currencies)
        : [];

    document.getElementById("currency").textContent =
        currencies.length
        ? currencies.map(c => `${c.name} (${c.symbol || ""})`).join(", ")
        : "Not available";

    const languages = country.languages
        ? Object.values(country.languages)
        : [];

    document.getElementById("languages").textContent =
        languages.length
        ? languages.join(", ")
        : "Not available";

    document.getElementById("mapLink").href =
        country.maps?.googleMaps || "#";

    message.classList.add("hidden");
    countryCard.classList.remove("hidden");
}

function showMessage(text) {

    countryCard.classList.add("hidden");
    message.classList.remove("hidden");

    message.innerHTML = `
        <div class="globe">🌍</div>
        <h2>${text}</h2>
        <p>Please try again.</p>
    `;
}
