// ===================================================================
// DO NOT MODIFY THE CODE BELOW - Call or reference them in your code as needed
// ===================================================================

// Takes in a number and updates the readonly display input
function setDisplay(value) {
  const display = document.getElementById("display");
  display.value = String(parseFloat(value));
}

// Gets the value from the readonly display input
// Returns a number
// Doesn't need to be used but can help you verify
// the current value on the display
function getDisplay() {
  const display = document.getElementById("display");
  //parseFloat changes the string into a number we can use
  return display.value;
}

//Set up display to show zero when starting
setDisplay(0);

console.log("Initial value of display: ", getDisplay());

// ===================================================================
// DO NOT MODIFY THE CODE Above - Call or reference them in your code as needed
// ===================================================================

/**
 * Main input handler called from HTML buttons
 * This function receives ALL button clicks and routes them to the appropriate handler
 * @param {string} input - The input value from button clicks
 *
 * HINT: This function should:
 * 1. Check if input is a number (0-9) and handle number input
 * 2. Check if input is an operator (+, -, *, /) and handle operator input
 * 3. Check if input is a decimal point (.) and handle decimal input( )
 * 4. Check if input is equals (=) and execute the operation
 * 5. Check if input is clear (C) and reset the calculator
 * 6. Don't forget to call setDisplay() at the end to refresh the screen!
 */
let a = '';//helper to chain numbers
let b = '';//first operand
let d = '';
let c = '';
let e = '';
let isEqualityClicked = false;
let isOperatorClicked = false;
let hasEqualitycliedBefore = false;
let hasoperatorClickedBefore = false;
function handleInput(input) {
 
  if(input=="0"||input=="1"||input=="2"||input=="3"||input=="4"||input=="5"||input=="6"||input=="7"||input=="8"||input=="9"){
    if(hasEqualitycliedBefore){
      setDisplay(0);
      //setDisplay(input);
      hasEqualitycliedBefore=false;
      console.log(`59 hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
      
      handleNumber(input);
    }else{
      handleNumber(input);
    }
    
    
  }else if(input=="+"||input=="-"||input=="*"||input=="/"){
   
   b = getDisplay();
   if(hasoperatorClickedBefore){
    handleOperator(input);
   }else{
    isOperatorClicked = true;
   handleOperator(input);
   }
   
    
    
  }else if(input=="="){
    isEqualityClicked = true;
    executeOperation();
  }else if(input=="C"){
    resetCalculator();
  } else if (input == 'CE') {
  clearEntry();
}

  
  
 
}



/**
 * Handles number input (0-9)
 * @param {string} number - The number that was clicked
 */
function handleNumber(number) {
  
  if (isEqualityClicked){
     console.log(`96 hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
      
      setDisplay(0);
    
    a= getDisplay();
    setDisplay(a+ number);
    isEqualityClicked = false;
  }else if(isOperatorClicked ){
    console.log(`104 hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
    setDisplay(0);
    a= getDisplay();     
    setDisplay(a+ number);
    isOperatorClicked = false;
    console.log(`109 hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
      
    }else{
      a= getDisplay();
    setDisplay(a+ number);
    console.log(`114 hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
      
    }
    
  }
    


/**
 * Handles decimal point input - This is an Optional Stretch
 */
function handleDecimal() {
 
}

/**
 * Handles operator input (+, -, *, /)
 * @param {string} nextOperator - The operator that was clicked
 */

function handleOperator(nextOperator) {
  
  
  if(!isOperatorClicked && hasoperatorClickedBefore){ 
   console.log(`138 hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
      e=c;
      c = nextOperator;
      b= getDisplay();
      isOperatorClicked = true;
      executeOperation();
     //first starting operator click after number input
   }else {
    console.log(`144 first start hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
      
  c = nextOperator;
  a = ''; 
  d=b;
  b='';
  hasoperatorClickedBefore = true;
  console.log(`151 hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
      
}
}


function executeOperation() {
if (isOperatorClicked && !isEqualityClicked){
 console.log(`159 hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
      
  d= parseFloat(d);
  b = parseFloat(b);
  
if (e == "+") {
    setDisplay(d + b );
  } else if (e == "-") {
    setDisplay(d - b );
  } else if (e == "*") {
    setDisplay(d* b );
  } else if (e == "/") {
    if (b === 0) {
      console.warn("Error");
    } else {
      setDisplay(d / b );
    }
  } 
   console.log(`177 hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
      
  isOperatorClicked = true;
  hasoperatorClickedBefore = true;
  a = '';
  b = '';
  d = getDisplay();
  e = '';
    console.log(`184 hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
      
}else if( isEqualityClicked){
   b= parseFloat(d);
   d = parseFloat(getDisplay());
  


  console.log(`d = ${d} and d in excution '=' type is ${typeof(d)}`);
  console.log(`b = ${b} and b in excution '=' type is ${typeof(b)}`);
  console.log(`c = ${c} and c in excution '=' type is ${typeof(c)}`);
  
  if (c == "+") {
    setDisplay(b + d );
  } else if (c == "-") {
    setDisplay(b - d );
  } else if (c == "*") {
    setDisplay(b* d );
  } else if (c == "/") {
    if (b === 0) {
      console.log('Division by zero error');
      setDisplay("Error");
      
    } else {
      setDisplay(b / d );
    }
  }
  // Reset state for next calculation
  a = '';
  b = '';
  c = '';
  d = '';
  e = '';
  isEqualityClicked = false;
  isOperatorClicked = false;
  hasoperatorClickedBefore = false;
  hasEqualitycliedBefore = true;
  console.log(`217 hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
      
}

 
}

/**
 
 */
function clearEntry() {
  // Clear only the current entry (a or the display)
  setDisplay(0);
  a = '';          // forget the current buffer
  isOperatorClicked = false;
  isEqualityClicked = false;
}

function resetCalculator() {
  // Your code here
  // Reset all state variables and display
  a = '';
  b = '';
  isEqualityClicked = false;
  isOperatorClicked = false;
  hasEqualitycliedBefore = false;
  setDisplay(0);
  c = '';
  d = '';
  e = '';
 console.log(`240 hasEqualitycliedBefore=${hasEqualitycliedBefore} isEqualityClicked = ${isEqualityClicked} isOperatorClicked = ${isOperatorClicked} hasoperatorClickedBefore = ${hasoperatorClickedBefore} a: ${a}, b: ${b}, c: ${c}, d: ${d} e : ${e} display: ${getDisplay()}`);
      
} 