const clock = document.getElementById("clock");

setInterval(() => {
  let timeNow = new Date();
  clock.innerHTML = timeNow.toLocaleTimeString();
}, 1000);
