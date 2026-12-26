# Experiment 1: Node.js Event Loop

## Aim
To create custom events using EventEmitter and observe the order of callbacks in the Node.js event loop.

## Steps to Run
node event-demo.js

## Result
The event listeners ran when their events were emitted. Synchronous lines printed first, then nextTick, then the timer and immediate callbacks.