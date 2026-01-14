function greet(){
    let a =20;
    function meet(){
        console.log(a);
    }
    return meet;
}

const num = greet();
num();