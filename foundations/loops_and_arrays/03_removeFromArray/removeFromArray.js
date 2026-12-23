const removeFromArray = function(array,...num) {
    
    function remove(list){
        return !num.includes(list);
        
    }
    return array.filter(list);


};


// Do not edit below this line
module.exports = removeFromArray;

let storeOrders = [
  { id: 101, item: "Keyboard", amount: 15000, status: "paid" },
  { id: 102, item: "USB Cable", amount: 2000, status: "cancelled" },
  { id: 103, item: "Mouse", amount: 4500, status: "paid" },
  { id: 104, item: "Monitor", amount: 85000, status: "cancelled" },
  { id: 105, item: "Headset", amount: 22000, status: "paid" }
];

function processOrders(order){
    for(let i=order.length-1;i>=0;i--){
        if (order[i].status==="cancelled"){
            order.splice(i,1);
        }
    }
    function filtering(nOrder){
        if(nOrder.amount>=5000){
            return nOrder;
    }
    }
    let modifiedOrder=order.filter(filtering);

    function mappedOrder(items){
        return "Order #"+items.id+":"+items.item+ (items.amount) ;
    }
    return modifiedOrder.map(mappedOrder);
    

}
let myCart = [
  { name: "Bread", price: 1200, quantity: 2 },   // 2400
  { name: "Milk", price: 1500, quantity: 3 },    // 4500
  { name: "Eggs", price: 3000, quantity: 1 }     // 3000
];
function calculateCartTotal(order){
    function customerTotal(accumulator,current){
         let calc=accumulator+(current.price * current.quantity);
         return calc;
    }

    return order.reduce(customerTotal,0);
}
let classList = [
  { name: "Yau", score: 75 },
  { name: "Bola", score: 40 },
  { name: "Amina", score: 88 }
];

(student)=> (student.score>=50);(student.name.toUpperCase())

function honorStudent(student){
    function filtering(items){
        if(items.score>=50){
            items;
        }
    }
    function mapping(nitems){
        nitems.name.toUpperCase()
    }
    let checker=student.filter(filtering);
    let honored=checker.map(mapping);
    return honored;
}
let checker=student.filter(items=>items.score>=50);
let honored=checker.map(nitems=>nitems.name.toUppercase());