function greet() {
    console.log("Hello Aymaan");
}

function execute(callback) {
    callback();
}

execute(greet);