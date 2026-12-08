function factorial(n) {
    if (n<0){
        return 0
    }
    if (n===0){
        return 1
    }
    for (let i=0; i<=n; i++){
        return n*factorial(n-1)
    }
}

console.log(factorial(5));
console.log(factorial(0));