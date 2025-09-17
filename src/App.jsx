import MyComponent from "./components/MyComponent";
import "./App.css";
import Counter from "./components/Counter";

function App() {

  return (
    <>
      <MyComponent
        title="Aprende React"
        description="Domina el desarrollo frontend moderno"
        active={false}
      />
      <Counter />
    </>
  );
}

export default App;
