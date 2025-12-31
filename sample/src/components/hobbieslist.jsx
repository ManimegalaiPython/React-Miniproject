import "./hobbieslist";

function HobbiesList({ hobbies }) {
  return (
    <div className="hobbies-box">
      <h2>My Hobbies</h2>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
}

export default HobbiesList;
