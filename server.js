//port config
const port = 3001;
//express config
const exp = require('express');
//config the server application
const app = exp();

app.use(exp.json());
app.use(exp.urlencoded({ extended: true }));

//pinks coz ai always picking blue feels anti-feminist lmao
//uhhh also idk how to do that gradient thing in the "welcome"
app.get('/', (req, res) => {
    res.send(`
        <div style="background-color: #3e0235; color: white; padding: 100px; text-align: center; font-family: sans-serif;">
            <div style="background: #1904156c; padding: 40px; border-radius: 20px; display: inline-block; border: 1px solid #333;">
                <h1 style="color: #f6a8e6; font-size: 2.5rem;">Welcome</h1>
                <p style="color: #ccc;">Please enter your name to receive a greeting.</p>
                <form action="/greet" method="POST">
                    <input type="text" name="username" placeholder="Enter your name" 
                           style="padding: 15px; width: 80%; border-radius: 10px; border: 1px solid #490101; background: #2e1a2b; color: white; margin-bottom: 20px;">
                    <br>
                    <button type="submit" 
                            style="background-color: #e75c8d; color: white; padding: 15px 40px; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; width: 85%;">
                        Get Greeting
                    </button>
                </form>
            </div>
        </div>
    `);
});

// POST request and taking their name 
app.post('/greet', (req, res) => {
    const userName = req.body.username; 
    
    // Redirecting to the hello page with a GET request
    res.redirect(`/welcome?name=${userName}`);
});

// GET request
app.get('/welcome', (req, res) => {
    const displayName = req.query.name || "Guest";
    
    
    res.send(`
        <div style="background-color: #62043c; color: #f6a7ed; padding: 100px; text-align: center; font-family: sans-serif;">
            <div style="background: rgba(17, 0, 0, 0.17); padding: 40px; border-radius: 20px; display: inline-block;">
                <h1 style="font-size: 3rem;">Hello, ${displayName}!</h1>
                <p><a href="/" style="color: #888; text-decoration: none;">Go Back</a></p>
            </div>
        </div>
    `);
});



app.listen(port, () => {
    console.log(`Server started at port: ${port}. \n Enter ctrl +C to stop.`);
});