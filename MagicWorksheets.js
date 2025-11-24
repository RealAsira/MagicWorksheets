
// start / entry point
document.addEventListener("DOMContentLoaded", function () {
  // add event listeners to buttons
  let gen_buttons = document.getElementsByClassName("btn-generate");
  for (let i = 0; i < gen_buttons.length; i++) {
    gen_buttons[i].addEventListener("click", function (event) {
      // get the mode (add, sub, mul, div), call generate function
      let mode = this.getAttribute("mode");;
      generateWorksheet(mode);
    });
  }
});



function generateWorksheet(mode="ADD") {
  mode = mode.toUpperCase();
  let problem_qty = document.getElementById("problem-count").value;
  let problems = document.getElementById("problems");
  problems.innerHTML = ""; // clear previous problems

  // generate the problem
  for (let i = 0; i < problem_qty; i++) {

    // generate numbers appropriate to the math mode
    let numbers = generateNumbers(mode);
    let num_1 = numbers[0];
    let num_2 = numbers[1];
    let problem_html = generateProblem(mode, num_1, num_2);
    problems.innerHTML += problem_html;
  }
}



function generateNumbers(mode="ADD") {
  
  /*
  NUMBER RULES
  Add: any two 2-digit numbers
  Sub: any two 1 or 2 -digit numbers, where the FIRST is larger than the SECOND
  Mul: any two 1 or 2 -digit numbers, between 1 and 12 OR a 1 digit number and any 2 digit number
  Div: a two digit number and a one digit number, where the two digit number is a multiple of the one digit number and is the first number
  */

  let num_1;
  let num_2;

  switch (mode) {
    case "ADD":
      num_1 = Math.floor(Math.random() * 100) + 1;
      num_2 = Math.floor(Math.random() * 100) + 1;
      break;
    case "SUB":
      // any two 1- or 2-digit numbers (1-99), where first > second
      num_1 = Math.floor(Math.random() * 99) + 1;
      num_2 = Math.floor(Math.random() * 99) + 1;
      if (num_1 <= num_2) {
        let a = Math.max(num_1, num_2);
        let b = Math.min(num_1, num_2);
        num_1 = a;
        num_2 = b;
        if (num_1 === num_2) {
          // ensure strict > by nudging within bounds
          if (num_1 < 99) num_1++;
          else num_2--;
        }
      }
      break;
    case "MUL":
      // Either: both between 1 and 12, OR one 1-digit (1-9) and one 2-digit (10-99)
      if (Math.random() < 0.5) {
        num_1 = Math.floor(Math.random() * 12) + 1;
        num_2 = Math.floor(Math.random() * 12) + 1;
      } else {
        if (Math.random() < 0.5) {
          num_1 = Math.floor(Math.random() * 90) + 10; // 10-99
          num_2 = Math.floor(Math.random() * 9) + 1; // 1-9
        } else {
          num_1 = Math.floor(Math.random() * 90) + 10; // 10-99
          num_2 = Math.floor(Math.random() * 9) + 1; // 1-9
        }
      }
      break;
    case "DIV":
      // two-digit number and one-digit number, where the two-digit number is a multiple of the one-digit number
      let divisor = Math.floor(Math.random() * 9) + 1; // 1-9
      let multiple = Math.floor(Math.random() * 10) + 1; // 1-10
      num_1 = divisor * multiple; // two-digit number
      num_2 = divisor; // one-digit number
      break;
    default:
      // default to two-digit numbers
      num_1 = Math.floor(Math.random() * 90) + 10;
      num_2 = Math.floor(Math.random() * 90) + 10;
  }

  return [num_1, num_2];
} 



function generateProblem(mode="ADD", num_1=1, num_2=2) {
  let problem = "";

  switch (mode) {
    case "ADD":
      problem = `
        <div class="problem">
          <span class="problem-num1">${num_1}</span>
          <span class="problem-num2">${num_2}</span>
          <span class="problem-answer">+______</span>
        </div>
      `; break;
    case "SUB":
      problem = `
        <div class="problem">
          <span class="problem-num1">${num_1}</span>
          <span class="problem-num2">${num_2}</span>
          <span class="problem-answer">-______</span>
        </div>
      `; break;
    case "MUL":
      problem = `
        <div class="problem">
          <span class="problem-num1">${num_1}</span>
          <span class="problem-num2">${num_2}</span>
          <span class="problem-answer">*______</span>
        </div>
      `; break;
    case "DIV":
      problem = `
        <div class="problem">
          <span class="problem-num1">${num_1}</span>
          <span class="problem-num2">${num_2}</span>
          <span class="problem-answer">/______</span>
        </div>
      `; break;
  }
  return problem;
}
