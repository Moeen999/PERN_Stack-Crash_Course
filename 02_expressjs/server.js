import express from "express";

const app = express();
app.use(express.json());
const router = express.Router();

const PORT = 3000;

let cars = [
  { id: 1, make: "Toyota", model: "Camry", year: 2022, price: 28000 },
  { id: 2, make: "Tesla", model: "Model S", year: 2023, price: 25000 },
  { id: 3, make: "Ford", model: "F-150", year: 2021, price: 35000 },
];

router.get("/", (req, res) => {
  res.send("Welcome to cars store");
});

//! Testing Car API's
router.get("/cars", (req, res) => {
  res.json(cars);
});

router.post("/cars", (req, res) => {
  const { make, model, year, price } = req.body;

  if (!make || !model || !year || !price) {
    return res.status(400).send("All fields are required");
  }

  const newCar = {
    id: cars.length + 1,
    make,
    model,
    year: Number(year),
    price: Number(price),
  };
  cars.push(newCar);
  res.status(201).json(newCar);
});

router.put("/cars/:carId", (req, res) => {
  const id = Number(req.params.carId);
  const carIndex = cars.findIndex((car) => car.id === id);

  if (carIndex === -1) {
    return res.status(404).send("Car with this Id not found");
  }

  const { make, model, year, price } = req.body;

  if (!make || !model || !year || !price) {
    return res.status(400).send("All fields are required");
  }

  cars[carIndex] = {
    id,
    make,
    model,
    year: Number(year),
    price: Number(price),
  };

  res.json(cars[carIndex], { message: "Car updated successfully" });
});

router.delete("/cars/:carId", (req, res) => {
  const id = Number(req.params.carId);
  const carIndex = cars.findIndex((car) => car.id === id);

  if (carIndex === -1) {
    return res.status(404).send("Car with this Id not found");
  }

  cars.splice(carIndex, 1);
  res.json({ message: "Car deleted successfully" });
});

router.get("/cars/:carId", (req, res) => {
  const id = Number(req.params.carId);
  const car = cars.find((car) => car.id === id);
  if (!car) {
    return res.status(404).send("Car with this Id not found");
  }

  res.json(car);
});

// ! Router

app.use("/api/v1", router);

app.listen(PORT, () => {
  console.log("Server is running");
});
