function fibonacci(n) {
    if ((n<0)||(n===0)){
        return 0
    }
    if (n===1){
        return 1
    }
    for (let i=0; i<=n; i++){
        return fibonacci(n-1)+fibonacci(n-2)
    }
}