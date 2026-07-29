console.log("Start");

let count = 1;

let interval = setInterval(function () {

    console.log(count);

    if (count === 20) {

        clearInterval(interval);

        console.log("Interval Stopped");

    }

    count++;

}, 800);

setTimeout(function () {

    console.log("All done");

}, 200);