import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

const reactELement = {
  type: "a",
  props: {
    href: "https://google.com",
    target: "_blank",
  },
  children: "Click me to visit google",
};

const areactElement = React.createElement(
  "a",
  { href: "https://google.com", target: "_blank" },
  "click to visit google"
);
function Myapp() {
  return (
    <div>
      <h1>Custom react app</h1>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(Myapp());
