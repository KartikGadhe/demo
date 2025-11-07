const quotes = [
    { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { text: "Success is not the key to happiness. Happiness is the key to success.", author: "Albert Schweitzer" },
    { text: "Don’t let yesterday take up too much of today.", author: "Will Rogers" },
    { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" }
];

document.getElementById("new-quote").addEventListener("click", function() {
    const random = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[random].text;
    document.getElementById("author").innerText = `- ${quotes[random].author}`;
});