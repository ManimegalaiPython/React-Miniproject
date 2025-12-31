function Greeting({ name }) {
  return (
    <div
      style={{
        backgroundColor: "#4CAF50",
        color: "white",
        padding: "20px",
        textAlign: "center",
        borderRadius: "8px"
      }}
    >
      <h2>Hello, {name}!</h2>
    </div>
  );
}

export default Greeting;
