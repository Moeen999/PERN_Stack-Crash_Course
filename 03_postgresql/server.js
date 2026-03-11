import express from "express";
import { cars } from "./schema.js";
import { db } from "./db.js";
import { eq } from "drizzle-orm";

const app = express();
const PORT = 3000;

const router = express.Router();

app.use(express.json());

// let cars = [
  // { id: 1, make: "Toyota", model: "Camry", year: 2022, price: 28000 },
//   { id: 2, make: "Tesla", model: "Model S", year: 2023, price: 25000 },
//   { id: 3, make: "Ford", model: "F-150", year: 2021, price: 35000 },
// ];

// todo : Middleware below
// app.use((req, res, next) => {
//   const timestamp = new Date().toISOString();
//   console.log(`[${timestamp}] ${req.method} ${req.url}`);
//   next();
// });

app.get("/", (req, res) => {
  res.send("Hello from Car API!");
});

router.get("/cars", async (req, res) => {
  const allCars = await db.select().from(cars);
  res.json(allCars);
});

router.post("/cars", async (req, res) => {
  const { make, model, year, price } = req.body;

  if (!make || !model || !year || !price) {
    return res.status(400).json({
      error: "Please provide make, model, year, and price",
    });
  }

  // const nextId = cars.length + 1;

  // const carData = {
  //   id: nextId,
  //   make,
  //   model,
  //   year: parseInt(year),
  //   price: parseFloat(price),
  // };

  // cars.push(newCar);
  const [newCar] = await db
    .insert(cars)
    .values({ make, model, year, price })
    .returning();

  res.status(201).json(newCar);
});

router.put("/cars/:id", async (req, res) => {
  const carId = parseInt(req.params.id);
  const { make, model, year, price } = req.body;

  const [updatedCar] = await db
    .update(cars)
    .set({ make, model, year, price })
    .where(eq(cars.id, carId))
    .returning();

  if (!updatedCar) {
    return res.status(404).json({ error: "Car not found" });
  }

  res.json(updatedCar);
});

router.delete("/cars/:id", async (req, res) => {
  const carId = parseInt(req.params.id);
  const [updatedCarData] = await db
    .delete(cars)
    .where(eq(cars.id, carId))
    .returning();
  if (!updatedCarData) res.status(404).json({ error: "Car not found!" });
  res.json({
    message: "Car deleted succesfully",
    updatedCarData,
  });
});

router.get("/cars/:id", async (req, res) => {
  const carId = parseInt(req.params.id);
  const [singleCar] = await db.select().from(cars).where(eq(cars.id,carId));
  res.json(singleCar);
});

app.use("/api/v1", router);

app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({
    error: "Something went wrong!",
    message: err.message,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
