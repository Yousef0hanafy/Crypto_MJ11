// DARK & LIGHT 
const themeToggle = document.getElementById("theme-toggle");
if(themeToggle){
    themeToggle.addEventListener("click", ()=>{
        document.body.classList.toggle("light-theme");
        themeToggle.src = document.body.classList.contains("light-theme") ? "Images/sun.png" : "Images/half-moon.png"
    })
}


// Bar Toggle 
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    // optional icon toggle
    menuBtn.textContent = navLinks.classList.contains("active") ? "✖" : "☰";
});
// Crypto Price Show
async function getCryptoPrices() {
    try {
        const response = await fetch(
            "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd"
        );
        if (!response.ok) {
            throw new Error("HTTP error " + response.status);
        }
        const data = await response.json();
        document.getElementById("btc").textContent = `$${data.bitcoin.usd}`;
        document.getElementById("eth").textContent = `$${data.ethereum.usd}`;
        document.getElementById("doge").textContent = `$${data.dogecoin.usd}`;

    } catch (error) {
        console.error("FETCH ERROR 👉", error.message);
    }
}
getCryptoPrices();