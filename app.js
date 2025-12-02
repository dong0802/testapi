const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Trang chủ
app.get("/", (req, res) => {
    res.render("index");
});

// Trang xử lý search
app.post("/search", async (req, res) => {
    const keyword = req.body.keyword;

    try {
        const response = await axios.get("https://anime-db.p.rapidapi.com/anime", {
            headers: {
                "X-RapidAPI-Key": process.env.API_KEY,
                "X-RapidAPI-Host": process.env.API_HOST
            },
            params: {
                page: 1,
                size: 20,
                search: keyword
            }
        });

        res.render("result", {
            keyword,
            list: response.data.data
        });

    } catch (err) {
        console.log(err.response?.data || err);
        res.send("API ERROR");
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server running on " + port));

