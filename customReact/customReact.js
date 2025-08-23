function customRender(reactELement, conatiner) {
  /* domElement = document.createElement(reactELement.type);
  domElement.innerHTML = reactELement.children;
  domElement.setAttribute("href", reactELement.props.target);
  domElement.setAttribute("target", reactELement.props.target);
  conatiner.appendChild(domElement);
  */
  domElement = document.createElement(reactELement.type);
  domElement.innerHTML = reactELement.children;
  for (const props in reactELement.props) {
    domElement.setAttribute(props, reactELement.props[props]);
  }
  conatiner.appendChild(domElement);
}
const reactELement = {
  type: "a",
  props: {
    href: "https://google.com",
    target: "_blank",
  },
  children: "Click me to visit google",
};

const mainConatiner = document.querySelector("#root");
customRender(reactELement, mainConatiner);
