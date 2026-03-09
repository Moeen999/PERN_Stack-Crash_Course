import express from "express";

const app = express();
const router = express.Router();

const PORT = 3000;

router.get("/", (req, res) => {
  res.send("Welcome to cars store");
});

//! Testing Car API's
router.get("/cars", (req, res) => {
  res.send("All Cars Page");
});

router.post("/cars", (req, res) => {
  res.send("New Car");
});

router.put("/cars/:carId", (req, res) => {
  res.send("Car Updated");
});

router.delete("/cars/:carId", (req, res) => {
  res.send("Car Deleted");
});

router.get("/cars/:carId", (req, res) => {
  res.send("Get Car");
});

// ! Router

app.use("/api/v1", router);

app.listen(PORT, () => {
  console.log("Server is runnning");
});
