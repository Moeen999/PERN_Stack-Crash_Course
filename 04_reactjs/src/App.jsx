import { useEffect, useState } from "react";
import Car from "./components/Car";

const App = () => {
  const [carsData, setCarsData] = useState([]);
  useEffect(() => {
    fetch("api/v1/cars")
      .then((res) => res.json())
      .then((data) => setCarsData(data))
      .catch((e) => console.log(e));
  }, []);
  console.log(carsData);
  return (
    <>
      <h1>Welcome to my Car App</h1>
      {
        carsData.map((car) => (
          <Car key={car.id} {...car} />
        ))
      }
    </>
  );
};

export default App;
