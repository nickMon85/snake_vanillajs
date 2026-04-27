document.addEventListener("DOMContentLoaded", () => {
  const squares = document.querySelectorAll(".grid div");
  const scoreDisplay = document.querySelector("span");
  const startbtn = document.querySelector(".start");
  const width = 10;
  let currentIndex = 0; //where we start, first div
  let appleIndex = 0; //so first div in grid
  let currentSnake = [2, 1, 0]; // we need to know head/tail 2is head; 1 is body; 0is tail
  let direction = 1;
  let score = 0;
  let speed = 0.9;
  let intervalTime = 0;
  let interval = 0;

  //to start, and restart the game
  function startGame() {
    currentSnake.forEach((index) => squares[index].classList.remove("snake"));
    squares[appleIndex].classList.remove("apple");
    //this resets everything
    clearInterval(interval);
    score = 0;
    //random generate Apple
    randomApple();
    //what we want to happen when we start the game
    direction = 1;
    scoreDisplay.innerText = score;
    intervalTime = 1000;
    currentSnake = [2, 1, 0];
    currentIndex = 0;
    currentSnake.forEach((index) => squares[index].classList.add("snake"));
    interval = setInterval(moveOutcomes, intervalTime);
  }

  //function that deal with all the outcomes of the snake
  function moveOutcomes() {
    //1. Snake hitting border
    //2. Snake hitting self
    if (
      (currentSnake[0] + width >= width * width && direction === width) || //if snake hits bottom
      (currentSnake[0] % width === width - 1 && direction === 1) || //if snake hits right wall
      (currentSnake[0] % width === 0 && direction === -1) || //if snake hits left wall
      (currentSnake[0] - width < 0 && direction === -width) || // if snake hits top
      squares[currentSnake[0] + direction].classList.contains("snake") //if snake runs into self
    ) {
      return clearInterval(interval); //this will clear the interval if any of this happens
    }
    const tail = currentSnake.pop(); //removes last item of array and shows it
    squares[tail].classList.remove("snake"); //removes class of snake from the TAIL
    currentSnake.unshift(currentSnake[0] + direction); //gives direction to the HEAD of the snake of the array
    //3. snake hitting apple
    if (squares[currentSnake[0]].classList.contains("apple")) {
      squares[currentSnake[0]].classList.remove("apple");
      squares[tail].classList.add("snake");
      currentSnake.push(tail);
      randomApple();
      score++;
      scoreDisplay.textContent = score;
      clearInterval(interval);
      intervalTime = intervalTime * speed;
      interval = setInterval(moveOutcomes, intervalTime);
    }

    squares[currentSnake[0]].classList.add("snake");
  }

  function randomApple() {
    do {
      appleIndex = Math.floor(Math.random() * squares.length);
    } while (squares[appleIndex].classList.contains("snake")); //randomly appears in any div that does not have the classname snake
    squares[appleIndex].classList.add("apple");
  }

  //assign functions to keycodes
  function control(e) {
    squares[currentIndex].classList.remove("snake"); //remove class of snake as we move up/down/left/right

    if (e.key === "ArrowRight") {
      direction = 1; //if we press right arrow on keybord, snake moves right
      console.log("ArrowRight pressed");
    } else if (e.key === "ArrowUp") {
      direction = -width; /// if we press up arrow, the snake appears to go up in array
      console.log("ArrowUp pressed");
    } else if (e.key === "ArrowLeft") {
      direction = -1; // if we press left, snake goes left one div
      console.log("ArrowLeft pressed");
    } else if (e.key === "ArrowDown") {
      direction = +width; // press down, the snake head will appear 10divs from where it is
      console.log("ArrowDown pressed");
    }
  }
  document.addEventListener("keydown", control);
  startbtn.addEventListener("click", startGame);
});
