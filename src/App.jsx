import About from "./components/About";
import Heading from "./components/Heading";

function App() {
  return (
    <>
      <Heading />
      <About title="About React" text="React is a JavaScript library for building user interfaces." />
      <About title="Why learn React" text="React makes it painless to create interactive UIs." />
    </>
  );
}

export default App;
