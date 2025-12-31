import Greeting from "./components/greeting";
import PersonalBio from "./components/personal";
import SimpleCounter from "./components/simplecounter";
import HobbiesList from "./components/hobbieslist";


function App() {
  return (
    <div>
     
      <PersonalBio
        name="mani"
        age={25}
        bio="webdeveloper"
      />

      <Greeting name="Mani" />

       <SimpleCounter />

       <HobbiesList
        hobbies={["Coding", "Music", "Reading", "Gaming"]}
      />

    </div>
  );
}

export default App;
