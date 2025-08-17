import express from "express";

const app = express();

function checkTicket(req, res, next) {
  console.log("Checking Ticket...");
  req.hasTicket = true;
  console.log("Ticketholder may enter");
  next();
}

function checkAge(req, res, next) {
  console.log("Checking age for R-rated movie...");
  req.canWatchRRated = true;
  console.log("You may enter");
  next();
}

app.get("/movie", checkTicket, checkAge, (req, res) => {
  res.send("Enjoy the R-rated movie!");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
