import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));

// OpenUV API requires Latitude and Longitude
// Using Mumbai coordinates as an example
const LAT = "19.0760"; 
const LON = "72.8777"; 

app.get("/", async (req, res) => {
    try {
        const response = await axios.get(`https://api.openuv.io/api/v1/uv?lat=${LAT}&lng=${LON}`, {
            headers: {
                'x-access-token': process.env.OPENUV_API_KEY
            }
        });

        const uvValue = response.data.result.uv;

        res.render("sunscreen", {
            name: "Kausheek",
            location: "Mumbai",
            uvIndex: uvValue,
            needsSunscreen: uvValue >= 3 // Standard health advice: apply at 3+
        });

    } catch (error) {
        console.error("Error fetching data from OpenUV:", error.message);
        res.status(500).send("Failed to fetch UV data. Make sure your API key is valid.");
    }
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});