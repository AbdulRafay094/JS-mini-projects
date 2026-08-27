const buttons = document.querySelectorAll(".button");
const body = document.querySelector("body");

buttons.forEach(function (btn) {
  // console.log(btn);
  btn.addEventListener("click", (event) => {
    // console.log(event)
    // console.log(event.target.id)
    const id = event.target.id;
    switch (id) {
      case "grey":
        body.style.backgroundColor = id;
        break;
      case "yellow":
        body.style.backgroundColor = id;
        break;
      case "green":
        body.style.backgroundColor = id;
        break;
      case "blue":
        body.style.backgroundColor = id;
        break;
      case "purple":
        body.style.backgroundColor = id;
        break;
      default:
        break;
    }
  });
});
