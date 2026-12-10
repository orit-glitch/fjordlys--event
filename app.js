import express from "express";
import { arrangementer } from "./data.js";

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.render("index", { tittel: "Fjordlys Event", arrangementer });
});

app.listen(3000, () => {
  console.log("Serveren kjører på http://localhost:3000");
});

app.get("/arrangementer", (req, res) => {
  res.render("arrangementer", { tittel: "Arrangementer", arrangementer });
});
