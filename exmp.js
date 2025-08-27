car = {
    name : "BMW",
    cost : 750.50,
    mileage : 7.5,

    start : function()
    {
        console.log("Car has started");
        
    },

    stop : function(){
        console.log("Car has stopped");
    },

    accellerate : function(){
        console.log("Car is accellerating");
    }
}

console.log(car.name);
console.log(car.mileage);

car.start();
car.stop();
car.accellerate();