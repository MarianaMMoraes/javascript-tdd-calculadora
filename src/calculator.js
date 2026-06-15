function sum(a, b) {
    return a + b;
}
  
function sub(a, b) {
    return a - b;
}

function divide(a, b) {
    if(a == 0 || b == 0){
        throw new Error("Divisão por zero.")
    }

    return a / b;
}
  
module.exports = { sum, sub, divide};