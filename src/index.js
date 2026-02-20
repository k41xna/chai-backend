const app = require("./app");


const PORT = 5000;



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/oo-daddy" , (req, res) =>
{
  res.send("fuck me daddy") ; 
}) ; 

app.get("/jokes" , (req , res) => 
{
const jokes = [
  {
    id: 1,
    title: "Too Many Bugs",
    content: "Why don’t programmers like nature? It has too many bugs."
  },
  {
    id: 2,
    title: "Java Glasses",
    content: "Why do Java developers wear glasses? Because they don’t C#."
  },
  {
    id: 3,
    title: "Broke Developer",
    content: "Why did the developer go broke? Because he used up all his cache."
  },
  {
    id: 4,
    title: "Computer Break",
    content: "I told my computer I needed a break… it said no problem and froze."
  },
  {
    id: 5,
    title: "Null Feelings",
    content: "Why was the JavaScript developer sad? Because he didn’t know how to null his feelings."
  },
  {
    id: 6,
    title: "Callback Date",
    content: "Why did the function return early? Because it had a date with a callback."
  },
  {
    id: 7,
    title: "Dark Mode",
    content: "Why do programmers prefer dark mode? Because light attracts bugs."
  },
  {
    id: 8,
    title: "Need Space",
    content: "Why did the array break up with the object? It needed space."
  },
  {
    id: 9,
    title: "Too Many Requests",
    content: "Why did the server go to therapy? Too many requests."
  },
  {
    id: 10,
    title: "Cold Code",
    content: "Why was the code cold? It left its cache open."
  }
];

res.send(jokes) ; 
}) ; 
