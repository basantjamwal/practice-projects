import { configDotenv } from 'dotenv';
import express from 'express';
const app = express();
configDotenv();

app.get('/', (req, res) => {
    res.send("new project");
})

app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
            id: 1,
            title: "Programmer Joke",
            content: "Why do programmers prefer dark mode? Because light attracts bugs!"
        },
        {
            id: 2,
            title: "Math Joke",
            content: "Why was the equal sign so humble? Because it knew it wasn’t less than or greater than anyone else."
        },
        {
            id: 3,
            title: "Computer Joke",
            content: "Why did the computer go to the doctor? Because it caught a virus!"
        },
        {
            id: 4,
            title: "Networking Joke",
            content: "Why don’t networks ever get lost? Because they always follow the protocol."
        },
        {
            id: 5,
            title: "AI Joke",
            content: "Why did the AI cross the road? To optimize the chicken’s path!"
        }
    ];

    res.send(jokes);
})

app.listen(process.env.PORT, () => {
    console.log(`app is listening on ${process.env.PORT} PORT`);
});