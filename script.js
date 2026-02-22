var quotes=[
"I think, therefore I am.",
"An unexamined life is not worth living.",
"The ony true wisdom is in knowing you know nothing.",
"He who has a why to live can bear almost any how."
];
function newQuote() {
var randomNumber=Math.floor(Math.random()*quotes.length);
document.getElementById("quote").innerText=quotes[randomNumber];
}