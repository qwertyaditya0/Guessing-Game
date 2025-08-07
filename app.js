let max = prompt("enter the max number");


const random = Math.floor(Math.random() * max)+1;


let guess = prompt("guess the number");

while (true) {
    if(guess=="quite"){
        console.log("user quite");
        break;
    }

    if (guess == random){
        console,log("you are right! congrats!! random number was", random);
        break;

    }else if(guess <random){
        prompt("your guess was too small. please try again");
        
    } else {
        guess= prompt ("hint: your guess was too large. please try again");
    }

}