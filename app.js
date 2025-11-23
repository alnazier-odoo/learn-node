const express = require("express");
const app = express();
const port = process.env.PORT || 3001;
const mongoose = require("mongoose");
app.use(express.urlencoded({ extended: true }));
// Corrected import statement
app.set("view engine", "ejs");
app.use(express.static("public"));

var methodOverride = require("method-override");
app.use(methodOverride("_method"));
const allRoutes = require('./routes/allRoutes')
const addUserRoute = require('./routes/addUser')
// Auto refresh every 5 secondsd
const path = require("path");
const liveReload = require("livereload");
const livereloadServer = liveReload.createServer();
livereloadServer.watch(path.join(__dirname, "public"));

const connectLivereload = require("connect-livereload");
app.use(connectLivereload());

livereloadServer.server.once("connection", () => {
  setTimeout(() => {
    livereloadServer.refresh("/");
  }, 100);
});

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/testdb");
    console.log("Connected to MongoDB");
    app.listen(port, () => {
      console.log(`http://localhost:${port}/`);
    });
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}

connectDB();

// mongoose
//   .connect('mongodb+srv://devalnazier:Mg0apaCOfLU8paJh@cluster0.orjp7me.mongodb.net/all-data?appName=Cluster0')
//   .then(() => {
//     app.listen(port, () => {
//       console.log(`http://localhost:${port}/`);
//     })
//   })
//   .catch((err) => {
//     console.log(err);
//   });


app.use(allRoutes)
app.use("/user/add.html", addUserRoute)