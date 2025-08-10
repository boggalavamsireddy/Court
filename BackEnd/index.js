const express = require('express');
const app = express();
const  cors = require('cors')

const mysql = require('mysql2')
const bcrypt = require('bcrypt');

app.use(cors({origin:'*'}))
app.use(express.json({ limit: '10MB' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));



const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"VamsiBoggala@123",
    database:"userloginpage",

})
db.connect((err)=>{
    if(err){
        console.log("The database connection error",err)
        return;
    }
    console.log("The database connection Sussfully");
})

app.get('/', (req, res) => {
    res.send("Hey this is my first server");
});
app.post('/user/registration', async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: "Name, email, and password are required" });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log('After Assignment:', name, email, hashedPassword);

        db.query(
            "INSERT INTO Users (Name, Email, Password) VALUES (?, ?, ?)",
            [name, email, hashedPassword],
            (err, result) => {
                if (err) {
                    console.error("Database Error:", err.sqlMessage);
                    return res.status(500).json({ error: err.sqlMessage });
                }
                res.status(201).json({ message: "User inserted successfully", userId: result.insertId });
            }
        );
    } catch (err) {
        console.error("Error hashing password:", err);
        res.status(500).json({ error: "Server error" });
    }
});


app.post('/user/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
    }

db.query(
    "SELECT * FROM Users WHERE Email = ?",
    [email],
 // pass it twice

        async (err, results) => {
            if (err) {
                console.error("Database Error:", err.sqlMessage);
                return res.status(500).json({ error: err.sqlMessage });
            }

            if (results.length === 0) {
                return res.status(404).json({ error: "User not found" });
            }

            const user = results[0];

            // Compare entered password with stored hash
            const isMatch = await bcrypt.compare(password, user.Password);

            if (!isMatch) {
                return res.status(401).json({ error: "Invalid password" });
            }

            res.status(200).json({ message: "Login successful", userId: user.ID });
        }
    );
});



app.listen(3000, () => {
    console.log("Hey my name is Boggala Vamsi Reddy");
});
