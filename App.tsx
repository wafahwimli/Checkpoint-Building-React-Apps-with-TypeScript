import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import { Target } from "lucide-react";

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-gray-800">
      <h1 className="text-5xl font-extrabold text-center mb-6">
        Mon premier projet React + TypeScript{" "}
        <Target className="inline-block w-12 h-12 text-red-500 ml-2" />
      </h1>
      <Greeting name="Wafa" />
      <Counter />
    </div>
  );
}

export default App;
