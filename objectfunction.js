const Car = {
    Model: "XUV700",
    Brand: "Mahindra",
    
    
    //function
    start: function(){
        console.log("Start XUV 700 "+this.Brand);
    },
    accel: function(){
        console.log("Speed XUV 700 "+this.Model);
    },
    stop: function(){
        console.log("Stop XUV 700 "+this.Brand);
    }
    
    
    };
    console.log(Car.start());
    console.log(Car.accel());
    console.log(Car.stop());
    