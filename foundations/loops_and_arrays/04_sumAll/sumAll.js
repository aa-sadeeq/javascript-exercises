const sumAll = function(int1,int2) {
    if (!Number.isInteger(int1)|| !Number.isInteger(int2)||int1<0 || int2<0){
        return "ERROR";
    }
    let total=0;
    if (int1>int2){
        const change=int1;
        int1=int2;
        int2=change;

    }
    for(let i=int1;i<=int2;i++){
        total +=i;
    }
    return total
}
// Do not edit below this line
module.exports = sumAll;
