const Car = ({ make, model, year, price }) => {
  return (
    <li
      style={{
        listStyleType: "none",
        border: "1px solid black",
        padding: "10px",
        margin: "10px",
      }}
    >
      <p>Make: {make}</p>
      <p>Model: {model}</p>
      <p>Year: {year}</p>
      <p>Price: {price}</p>
    </li>
  );
};

export default Car;
