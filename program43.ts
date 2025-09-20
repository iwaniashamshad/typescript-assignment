// 45. Cars: Write a function that stores information about a car in a Object.
// The function should always receive a manufacturer and a model name. It
// should then accept an arbitrary number of keyword arguments. Call the function


// with the required information and two other name-value pairs, such as a
// color or an optional feature. 
// Print the Object that’s returned to make sure all the information was
// stored correctly.

// Function to store car information
function make_car(manufacturer: string, model: string, ...options: [string, any][]): object {
    let car: { manufacturer: string; model: string; [key: string]: any } = {
        manufacturer: manufacturer,
        model: model,
    };

    options.forEach(([key, value]) => {
        car[key] = value;
    });

    return car;
}

let car1 = make_car("Toyota", "Corolla", ["color", "Black"], ["year", 2024]);
let car2 = make_car("Tesla", "Model S", ["color", "Red"], ["autopilot", true]);

console.log(car1);
console.log(car2);



//ALL PROGRAMS COMPLETED!!!