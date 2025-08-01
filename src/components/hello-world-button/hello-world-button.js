class HelloWorldButton {
  render() {
    const button = document.createElement("button");
    button.innerHTML = "Hello World";
    button.onclick = () => {
      console.log("Hello World Button Clicked!");
    };
    const body = document.querySelector("body");
    body.appendChild(button);
  }
}

export default HelloWorldButton;
