const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

let storedName = "";

const style = `
<style>
    body {
        background-color: #1a1c2c;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        margin: 0;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
    .card {
        background-color: #24273d;
        padding: 40px;
        border-radius: 30px;
        width: 400px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }
    h1, h2 { color: #a388ee; margin-bottom: 10px; font-size: 3rem; }
    p { color: #94a3b8; margin-bottom: 30px; font-size: 1.1rem; }
    input {
        width: 100%;
        padding: 15px;
        margin-bottom: 25px;
        border-radius: 12px;
        border: 1px solid #334155;
        background-color: #1e293b;
        color: white;
        box-sizing: border-box;
    }
    button, .back-btn {
        width: 100%;
        padding: 15px;
        border-radius: 12px;
        border: none;
        background-color: #6366f1;
        color: white;
        font-weight: bold;
        font-size: 1.1rem;
        cursor: pointer;
        transition: 0.3s;
        text-decoration: none;
        display: inline-block;
    }
    button:hover { background-color: #4f46e5; }
    .back-btn { background: transparent; color: #94a3b8; margin-top: 20px;}
</style>
`;

//(GET)
app.get('/', (req, res) => {
    res.send(`
        ${style}
        <div class="card">
            <h2>Welcome</h2>
            <p>Please enter your name to receive a greeting.</p>
            <form action="/submit" method="POST">
                <input type="text" name="userName" placeholder="Enter your name" required>
                <button type="submit">Get Greeting</button>
            </form>
        </div>
    `);
});

//(POST)
app.post('/submit', (req, res) => {
    storedName = req.body.userName;
    res.redirect('/greet');
});

// (GET)
app.get('/greet', (req, res) => {
    res.send(`
        ${style}
        <div class="card">
            <h1>Hello, ${storedName}!</h1>
            <a href="/" class="back-btn">Go Back</a>
        </div>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});