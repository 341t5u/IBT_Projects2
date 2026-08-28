import { transaction } from "./transaction.js";
import { totalByType, formatReceipts } from "./report.js";

const totalCredits = totalByType(transaction, "credit");
const totalDebits = totalByType(transaction, "debit");

const receipts = formatReceipts(transaction);

const report = document.getElementById("report"); //get the element with the id of "report" from the HTML document and use it to display the transaction summary and receipts in the HTML page.

report.innerHTML = `
  <h2>Transaction Summary</h2>

  <p><strong>Total Credits:</strong> ${totalCredits} ETB</p>
  <p><strong>Total Debits:</strong> ${totalDebits} ETB</p>

  <h2>Receipts</h2>

  <ul>
    ${receipts.map((receipt) => `<li>${receipt}</li>`).join("")}  <!--join used to combine the array of receipt strings into a single string, with each receipt wrapped in <li> </li>-->
  </ul>
`;

const correctedTransaction = {
  ...transaction[0], //spread operator used to copy the properties of the original transaction object and change it in array[0] 250 to 300
  amount: 300,
};

console.log("Original transaction:", transaction[0]); //this output display on inspect console
console.log("Corrected transaction:", correctedTransaction);
