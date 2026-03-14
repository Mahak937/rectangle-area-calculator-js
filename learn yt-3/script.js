const { error } = require("console");

function calculateAreaOfRectangle (length , width){

    // validtaion 
    //  give error
//     if(length <= 0){
//         throw new Error ("Length should be positive value");
//     }

//     if(width <= 0){
//         throw new Error ("Width should be positive value");
//     }

//     const area = length * width;
//     console.log(" Area of rectangle is : ", area);
// };

if(length <= 0){
    throw new RangeError ("Length should be positive value");
}

if(width <= 0){
    throw new RangeError  ("Width should be positive value");
}

const area = length * width;
console.log(" Area of rectangle is : ", area);
};


calculateAreaOfRectangle (5 , 5);
calculateAreaOfRectangle (-5 , 5);
// calculateAreaOfRectangle (-5 , -5);
// calculateAreaOfRectangle (-5 , 0);
// calculateAreaOfRectangle (0 , 0);
// calculateAreaOfRectangle (0 , -5);