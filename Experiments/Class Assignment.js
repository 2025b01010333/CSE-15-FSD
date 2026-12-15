//const { add, subtract } = require("./maths");

//let a = 10;
//let b = 5;

//console.log("Addition:", add(a, b));
//console.log("Subtraction:", subtract(a, b));

const EventEmitter = require("events");
const myEmitter = new EventEmitter();
//Event Listener
myEmitter.on("click", () => {
  console.log("Button Clicked");
});
//Trigger the Event
myEmitter.emit("click");
