let input = document.getElementById("input");
let btn = document.getElementById("btn");
let timer = document.getElementById("timer");

btn.addEventListener("click", function () {
    let count = 10;

    const intervalId = setInterval(() => {
        let input1 = input.value;
        let input2 = parseInt(input1)
        count--;
        timer.innerHTML = count;
        console.log(`${timer}, ${count}`);
        if (count === 0) {
            clearInterval(intervalId); // Stops the interval
        }
    }, 1000);
}
)