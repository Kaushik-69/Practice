// class phone{
//     constructor(Brand,Model, price){
//         this.Brand = Brand;
//         this.Model = Model;
//         this.price = price;
//        
//     }
//     display(){
//         document.write(`Brand: ${this.Brand}<br> Model: ${this.Model}<br> Price: ${this.price}<br><hr>`)
//     }
// }
// let p1 = new phone("Iphone","14 Pro","1.2L");
//
// p1.display();
//
// document.write("Brand: "+p1.Brand+"<br>");
// document.write("Model: "+p1.Model+"<br>");
// document.write("Price: "+p1.price+"<br><hr>");
//
//
// class smartphone extends phone{
//     constructor(Brand,Model,price,Demand){
//         super(Brand,Model,price);
//         this.Demand =Demand
//     }
//     // print(){
//     //     document.write("Brand: "+this.Brand+"<br>");
//     // }
// }
//
// let p2 = new smartphone("Nothing","2A","33000","high")
//
//
// document.write("Brand: "+p2.Brand+"<br>");
// document.write("Model: "+p2.Model+"<br>");
// document.write("Price: "+p2.price+"<br>");
// document.write("Brand: "+p2.Demand+"<br><hr>");
//
//
//
// class array{
//     constructor(arr) {
//         this.arr= arr
//         for (let i of arr){
//             document.write(`Elements: ${i}<br>`)
//         }
//     }
//     // display(arr){
//     //     this.arr=arr;
//     //
//     // }
// }
//
// // let arr1=[1,2,3,4,5,6]
//
// let a = new array(["Kaushik",1,"Kamesh",2,"Karan",3])
//



// function changeText(){
//     document.getElementById("info1").innerText = "Welcome";
// }
//
// function changeText2(){
//     document.getElementById("info1").style.color="blue"
// }
//
// // function changeNullVsUndefined(){
// //     document.getElementsByName("info2")[0].style.color= "red"
// // }
//
// function changeNullVsUndefined2(){
//     let element = document.getElementsByName("info2")
//     let color = ["red", "green", "blue"]
//     for (let i = 0; i < element.length;i++){
//         element[i].style.color= color[i]
//     }
// }
//
//
// function changeFunctionOverloading(){
//     document.getElementsByTagName("h1")[4].style.color="green"
// }




// document.addEventListener('DOMContentLoaded', function() {
//     document.getElementById('userForm').addEventListener('submit', function(event) {
//         event.preventDefault(); // Prevent the form from submitting the traditional way
//
//         // Get the input values
//         const name = document.getElementById('name').value;
//         const email = document.getElementById('email').value;
//
//         // Create a new row and cells
//         const table = document.getElementById('userTable').getElementsByTagName('tbody')[0];
//         const newRow = table.insertRow();
//         const nameCell = newRow.insertCell(0);
//         const emailCell = newRow.insertCell(1);
//
//         // Set the cell values
//         nameCell.textContent = name;
//         emailCell.textContent = email;
//
//         // Clear the form inputs
//         document.getElementById('userForm').reset();
//     });
// });





function submitForm() {
    event.preventDefault();
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill out all fields.");
        return;
    }

    var table = document.getElementById("dataTable");
    var newRow = table.insertRow();
    var cell1 = newRow.insertCell(0);
    var cell2 = newRow.insertCell(1);

    cell1.textContent = name;
    cell2.textContent = email;

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
}