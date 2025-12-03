 let showbtn = document.getElementById("show");
 let box = document.getElementById("display");

  function calculateTotals() {
    let totalExpenses = 0;
    let totalAmount = 0;
    let totalCredit = 0;

    document.querySelectorAll(".myexpenses").forEach(input => {
        totalExpenses += Number(input.value) || 0;
    });
    document.querySelectorAll(".myamount").forEach(input => {
        totalAmount += Number(input.value) || 0;
    });
    document.querySelectorAll(".mycredit").forEach(input => {
        totalCredit += Number(input.value) || 0;
    });

    document.getElementById("Expenses").value = totalExpenses;
    document.getElementById("Amount").value = totalAmount;
    document.getElementById("Credit").value = totalCredit;

    // Grand total of all the three
    document.getElementById("grandTotal").textContent = totalExpenses + totalAmount + totalCredit;
  }

//   Auto-update of typing
document.addEventListener("input", function (e) {
    if(e.target.classList.contains("myexpenses") ||  e.target.classList.contains("myamount") ||
 e.target.classList.contains("mycredit")) {
    calculateTotals();
 }
});

let objects = [];
function  formSubmit(){
     const sno = document.getElementById("sno").value;
     const date = document.getElementById("date").value;
     const phone =  document.getElementById("phone").value;
     const customer = document.getElementById("customer").value;
     const invoice = document.getElementById("invoice").value;
     const folio = document.getElementById("folio").value;
     const iterms = document.getElementById("iterms").value;
     const expenses = document.getElementById("expenses").value;
    const amount = document.getElementById("amount").value;
    const credit = document.getElementById("credit").value;

    // const object = {
    //     expenses: expenses,
    //     amount: amount,
    //     credit: credit 
    // };
    const object = {sno, date, phone, customer, invoice, folio, iterms, expenses, amount, credit};

    objects.push(object);
    getSavedData();

     document.getElementById("sno").value = "";
     document.getElementById("date").value = "";
     document.getElementById("phone").value = "";
     document.getElementById("customer").value = "";
     document.getElementById("invoice").value = "";
     document.getElementById("folio").value = "";
     document.getElementById("iterms").value = "";
     document.getElementById("expenses").value = "";
     document.getElementById("amount").value = "";
     document.getElementById("credit").value = "";

}
function  getSavedData(){

     let tableHTML =  `
         <table>
            <tr>
                <th>S/NO</th>
                <th>Date</th>
                <th>Phone No</th>
                <th>Customer <br>Name/Address</th>
                <th>Invoice <br>Number</th>
                <th>Folio/LF</th>
                <th>iterms</th>
                <th>Expenses</th>                   
                <th>Amount(UGX)</th>                   
                <th>Credit Sales</th>  
                <th>Action</th>

            </tr>
         `;

          objects.forEach( object =>  {
            tableHTML +=`

             <tr class="num1" id="num1">
                <td><input type="number" class="s-no" value = "${object.sno}"></td>
                <td><input type="date" class="date1" value = "${object.date}"></td>
                <td><input type="text" class="phone-no1" value = "${object.phone}"></td>
                <td><input type="text" class="customer1" value = "${object.customer}"></td>
                <td><input type="text" class="invoice-no1" value = "${object.invoice}"></td>
                <td><input type="text" class="folio1" value = "${object.folio}"></td>
                <td><input type="text" class="iterms" value = "${object.iterms}"></td>
                <td><input type="text" class="myexpenses" value = "${object.expenses}"></td>
                <td><input type="text" class="myamount" value = "${object.amount}"></td>
                <td><input type="text" class="mycredit" value = "${object.credit}"></td>

                    <td><button class="btn-row" onclick="delRow(this)">delete</button></td>
             </tr>                
            `;

});

       tableHTML +=  "</table>";
        document.getElementById("savedDataList").innerHTML = tableHTML; 
        
}

function  delRow(button){
    let row = button.parentNode.parentNode;
    row.remove();
}
function printTable(){
    print(document.getElementById("savedDataList"));
}
function delTable(){
    savedDataList.remove();
}

   // calculator code for javascript

document.getElementById("show").addEventListener("click", function() {
    document.getElementById("display").innerHTML = `
    <div class="container-calc">
        <div class="text">
            <div class="calculator">
                <input type="text" placeholder="0" name="hisoltech" id="output-screen">
                <button onclick="Clear()">CL</button>
                <button onclick="del()">DEL</button>
                <button onclick="display('%')">%</button>
                <button onclick="display('/')">/</button>
                <button onclick="display('7')">7</button>
                <button onclick="display('8')">8</button>
                <button onclick="display('9')">9</button>
                <button onclick="display('*')">*</button>
                <button onclick="display('4')">4</button>
                <button onclick="display('5')">5</button>
                <button onclick="display('6')">6</button>
                <button onclick="display('-')">-</button>
                <button onclick="display('1')">1</button>
                <button onclick="display('2')">2</button>
                <button onclick="display('3')">3</button>
                <button onclick="display('+')">+</button>
                <button onclick="display('.')">.</button>
                <button onclick="display('0')">0</button>
                <button onclick="calculate()" class="equall">=</button>
            </div>
        </div>
    </div>
    `;
});

showbtn.addEventListener("click", () => {
    if(box.style.display === "none"){
        box.style.display = ("block");
    }else{
        box.style.display = "none";
    }
});

        // var outputscreen = document.getElementById('output-screen');
function  display(num){
    var outputscreen = document.getElementById('output-screen');

    outputscreen.value += num;
} 

function calculate(){
    var outputscreen = document.getElementById('output-screen');
    try{
        outputscreen.value = eval (outputscreen.value);
    }
    catch(err){
        alert("You Have Commited Error");
    }
}
function Clear(){
    var outputscreen = document.getElementById('output-screen');
    outputscreen.value = "";
}
function del(){
    var outputscreen = document.getElementById('output-screen');
    outputscreen.value = outputscreen.value.slice(0,-1);
}
