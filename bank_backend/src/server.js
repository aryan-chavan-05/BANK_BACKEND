const app = require("src/app.js");
const connectDB = require("src/config/db.config.js")

connectDB();

app.listen(5000, () => {
    console.log("Server is running on poart 5000");
});