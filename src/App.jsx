import './App.css'  //importing style from app.css file
import { useState } from "react";  //invoke usestate and importing react

function App() {  //overall function that I was given to start with--will end after all js and jsx code listed
  const [balance, setBalance] = useState('');  //set state for balance
  const [rate, setRate] = useState('');        // set state for rate
  const [term, setTerm] = useState(15); // default to 15 years
  const [monthlyPayment, setMonthlyPayment] = useState(null);  //set state for monthlyPayment (output)

  function validateInputs(rate, term, balance) {   //error handling, require positive input numbers
  if (rate <= 0) throw new Error("Rate must be a positive number.");
  if (term <= 0) throw new Error("Term must be a positive number.");
  if (balance <= 0) throw new Error("Balance must be a positive number.");
  console.log("All inputs are valid!");
}

   const handleBalanceChange = (event) => {      //handle change for balance user input
    setBalance(Number(event.target.value)); // Update state with user input value
  };

  const handleRateChange = (event) => {      //handle change for rate user input
    setRate(Number(event.target.value));  // Update state with user input value
  }

  const handleTermChange = (event) => {     //handle change for term user select item
  setTerm(Number(event.target.value));     // Update state with user selected value
  }

  function calculate(balance, rate, term) {//this function calculates monthly payment
      if (rate === 0) {   // for interest free loan (edge case)
      return balance / (term * 12);
}
    let monthlyRate = rate / 12 / 100; // rate is the argument that the user passes in for annual rate; divide by 12 to turn into monthly;
    let base = 1 + monthlyRate;
    let exponent = term * 12; // turns term years from user input into number of months paying on the loan
    let result = base ** exponent;
    let resultOne = monthlyRate * result;
    let resultTwo = result - 1;
    let monthlyPayment = balance * (resultOne / resultTwo);
    return monthlyPayment;
  }

  function handleClick() {  //this function handles error inputs for rate, balance, term & displays monthly payment onClick
         if (!rate || !balance || !term) {
    alert('Please fill out all fields');
    return;
  }
  const payment = calculate(balance, rate, term); 
  setMonthlyPayment(payment.toFixed(2));  // Updates the state to display calculated monthly payment
}

// function formatCurrency(value) {
  //  return new Intl.NumberFormat("en-US", {
   //   style: "currency",
   //   currency: "USD",
   // }).format(value);
  //  }

  // const price = monthlyPayment;
  // commented the above logic because this is how I would format currency, but it broke my integration tests
  
  return (
    <>
    <h1>Mortgage Calculator</h1>
    <label htmlFor="balance">Loan Balance</label>
    <input data-testid="balance" type="number" value={balance}  onChange={handleBalanceChange} /> 
    <br />
    <label htmlFor="rate">Annual Interest Rate (%)</label>
    <input data-testid="rate" type="number" step="0.01" value={rate} onChange={handleRateChange} />  
    <br />
    <label htmlFor="term">Loan Term (years)</label>
    <select data-testid="term" value={term} onChange={handleTermChange}>
        <option value={15}>15</option>
        <option value={30}>30</option>
    </select>
    <br />
    <button id="calculate" onClick={handleClick} data-testid="submit">Calculate</button> 
    {monthlyPayment && (
    <div style={{ fontSize: "20px" }} data-testid="output" id="output"><strong>${monthlyPayment} is your payment</strong></div>
)}   
{/*{formatCurrency...} function would replace {monthlyPayment} to get the numbers into currency formatting, but this breaks the integration tests */}

   <div> {/* link to Dream Home Image online*/}
        <a href="https://istockphoto.com">
          <img
            src="https://media.istockphoto.com/id/1208206114/photo/beautiful-luxury-home-exterior-at-sunset-featuring-large-covered-patio-with-outdoor-kitchen.jpg?s=612x612&w=0&k=20&c=khBqQyp7qMBAjcO_XIORxmUQz0GYayj1vBcb2q3m3nA="
            alt="Dream Home"
            style={{ padding: "55px" }}
          />
        </a>
      </div>
    </>
  )
}


export default App


