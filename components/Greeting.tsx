import React from "react";

type GreetingProps = {
  name: string;
};

const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <h2>Bonjour {name} 👋</h2>;
};

export default Greeting;
