const add = function(a,b) {
  return a+b;
	
};

const subtract = function(a,b) {
    return a-b;
};

const sum = function(arr) {
  let total=0;
  for(let all of arr){
    total+=all;
  }
  return total;
	
};

const multiply = function(arr) {
  let total=1;
  for(let all of arr){
    total *=all;
  }
  return total;

};

const power = function(base,exp) {
    return base**exp;
	
};

const factorial = function(a) {
  let product=1;
  for(i=1;i<=a;i++){
      product *=i;
  }
  return product;
	
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
