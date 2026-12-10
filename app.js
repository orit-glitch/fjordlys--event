import express from "express";
import { arrangementer } from "./data.js";

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.render("index", { tittel: "Fjordlys Event", arrangementer });
});

app.get("/arrangementer", (req, res) => {
  res.render("arrangementer", { tittel: "Arrangementer", arrangementer });
});

app.get("/arrangementer/:id", (req, res) => {
  const id = Number(req.params.id);
  const arrangement = arrangementer.find((a) => a.id === id);

  if (!arrangement) {
    return res.status(404).render("404", { tittel: "Fant ikke arrangementet" });
  }

  res.render("detalj", { tittel: arrangement.navn, arrangement });
});

app.use((req, res) => {
  res.status(404).render("404", { tittel: "Fant ikke siden" });
});

app.listen(3000, () => {
  console.log("Serveren kjører på http://localhost:3000");
});