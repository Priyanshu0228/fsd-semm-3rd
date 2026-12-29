
const EventEmitter = require('events');

const event = new EventEmitter();

// Custom greet event
event.on('greet', (name) => {
    console.log("Hello " + name);
});

// Custom exit event
event.on('exit', () => {
    console.log("Exit event triggered");
});

event.emit('greet', 'Priyanshu');
event.emit('exit');

// DOM-like event handling
event.on('click', () => {
    console.log("Button clicked");
});

event.emit('click');

// Event loop demonstration
console.log("Start");

setTimeout(() => {
    console.log("setTimeout executed");
}, 0);

setImmediate(() => {
    console.log("setImmediate executed");
});

process.nextTick(() => {
    console.log("nextTick executed");
});

console.log("End");
