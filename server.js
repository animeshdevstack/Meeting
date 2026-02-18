const Express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./src/libs/connection");

dotenv.config();

const app = new Express();

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
    res.send("server is working, properly!");
});

app.use(cors());

connectDB();

app.use(Express.json());
app.use(Express.urlencoded({ extended: true }));
const { errorhandler } = require("./src/helper/errorhandler.helper");
app.use(process.env.BASE_URL, require("./src/routes"));

app.use(errorhandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});