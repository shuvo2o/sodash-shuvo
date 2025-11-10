const {add, multiply} = require("../src/utils/math.js");

test("The sum of 2 numbers", () => {
    expect(add(5, 10)).toEqual(15);
}); 

test("The product of 2 numbers", () => {
    expect(multiply(5, 10)).toEqual(50);
});