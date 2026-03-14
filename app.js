import express from "express";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "signup.html"));
});

app.post("/", async (req, res) => {

    let fname = req.body.Fname;
    let lname = req.body.Lname;
    let email = req.body.email;

    let data = {
        members: [
            {
                email_address: email,
                status: "subscribed",
                merge_fields: {
                    FNAME: fname,
                    LNAME: lname
                }
            }
        ]
    };

    const JSONdata = JSON.stringify(data);

    const url = "https://us2.api.mailchimp.com/3.0/lists/b75a8969f4";

    try {

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Authorization": "Basic " + Buffer.from("Obinna:44cd4a5afc7e6dacdd798a91ea1b4860-us2").toString("base64"),
                "Content-Type": "application/json"
            },
            body: JSONdata
        });

        const result = await response.json();
        console.log(result);

        if (response.status === 200) {
            res.sendFile(path.join(__dirname, "success.html"));
        } else {
            res.sendFile(path.join(__dirname, "failure.html"));
        }

    } catch (error) {
        console.log(error);
        res.send("Error connecting to Mailchimp.");
    }

});

app.post("/failure.html", (req, res)=>{
    res.redirect("/");
})

app.listen(4000, () => {
    console.log("Server started on Port 4000.");
});


//API KEY
// 44cd4a5afc7e6dacdd798a91ea1b4860-us2

//LIST ID
//b75a8969f4