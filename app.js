const express = require("express");
const path = require("path");
const { arrangementer, paameldinger } = require("./data");
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false, limit: "10kb" }));

function finnArrangement(id) {
    return arrangementer.find(a => String(a.id) === id);
}

app.get("/", (req, res) => {
    res.render("index");
});
app.get("/arrangementer", (req, res) => {
    res.render("arrangementer", { arrangementer });
});
app.get("/arrangementer/:id", (req, res) => {
    const arrangement = finnArrangement(req.params.id);
    if (!arrangement) return res.status(404).render("404");
    res.render("detalj", { arrangement, feil: "", navn: "" });
});
app.post("/pamelding", (req, res) => {
    const arrangement = finnArrangement(req.body.arrangementId);
    const navn = typeof req.body.navn === "string" ? req.body.navn.trim() : "";
    if (!arrangement) {
        return res.status(400).render("feil", { feil: "Ugyldig arrangement." });
    }
    if (!navn || navn.length > 80) {
        return res.status(400).render("detalj", { arrangement, feil: "Skriv et navn med 1–80 tegn.", navn });
    }
    paameldinger.push({ id: paameldinger.length + 1, arrangementId: arrangement.id, navn });
    res.redirect("/paameldte");
});
app.get("/paameldte", (req, res) => {
    res.render("paameldte", { arrangementer, paameldinger });
});
app.use((req, res) => {
    res.status(404).render("404");
});
app.use((err, req, res, next) => {
    const status = err.status === 413 ? 413 : err.status === 400 ? 400 : 500;
    res.status(status).render("feil", { feil: status === 500 ? "En serverfeil oppstod." : "Ugyldig eller for stor forespørsel." });
});
app.listen(3000, "127.0.0.1", () => console.log("Fjordlys Event: http://localhost:3000"));
