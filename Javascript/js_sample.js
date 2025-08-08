    for (let i = 1; i <= 5; i++) {
      let spaces = " ".repeat((5 - i) * 2);
      let numbers = "";
      for (let j = i; j >= 1; j--) {
        numbers += j + " ";
      }
      document.write(spaces + numbers);
    }



        for (let i = 1; i <= 5; i++) {
          let spaces = "&nbsp;".repeat((5 - i) * 2); // Use &nbsp; for HTML spaces
          let numbers = "";
          for (let j = i; j >= 1; j--) {
            numbers += j + " "; // Create the descending numbers
          }
          document.write(spaces + numbers.trim() + "<br>"); // Write to the webpage
        }


    const person ={
      name: "John Doe",
      age: 30,
      city: "New York"
    };

    for(let i in person) {
      document.write(i+":"+person[i]+"<br>" );
      document.write(`${i}: ${person[i]}<br>` );
    }
    let a = parseInt(prompt("enter number for a"))
    let b = parseInt(prompt("enter number for b"))

function funname(x,y){
  document.write(`sum: ${x+y}<br>` )
}

funname(a,b);


(function (){
  document.write(`multi: ${5*5}<br>` )
})()





    function sumAll(...arr){
    let sum = 0
        for(let a of arr) sum+=a
        return sum;
    }
    alert(sumAll(1));
    alert(sumAll(1,2));
    alert(sumAll(1,2,3));


    let Person = {
        firstName: 'John',
        lastName: 'Doe',
        fullName: function (){
            return this.firstName+' '+this.lastName;
        },
        email: 'john@doe.com',
        password: 'password',
        std:'10th',
        marks:'97',
        details: function(){
            return this.firstName+' '+this.lastName+'<br>'+this.std+" - "+this.marks+'<br><hr>';

        }
    }
    document.write(Person.details());


    function fun(...arg) {
        this.name = arg[0]
        this.age = arg[1]
        this,branch = arg[2]

    }
    let o = new fun('kaushi',20)
    document.write("Name: " +o.name+"<br>"+"Age: "+o.age+"<br><hr>");

    x = parseInt(prompt("enter a value"))
    y = parseInt(prompt("enter b value"))

    let sum = (a,b) => (document.write(a+b+"<br>"))
    sum(x,y)


document.write("Ceil: "+Math.ceil(10.1)+"<br>")
    document.write("Max: "+Math.max(10.1,10.01)+"<br>")
    document.write("Floor: "+Math.floor(10.1)+"<br>")
    let q = Math.random()*10;
    num = q.toFixed(0);
    document.write(num+"<br><hr>")



    //Object to JSON and JSON to Object(stringiy)
    const man ={
      name: "John Doe",
       age: 30,
       city: "New York"
     };

    document.write(JSON.stringify(man)+"<br>")

    let json = '{"name":"John Doe","age":30,"city":"New York"}';
    let obj = JSON.parse(json)
    document.write(obj.name+"<br>");
    document.write(obj.age+"<br>");
    document.write(obj.city+"<br><hr>");


    let person1 = {
        name: "Sam",
        Age: 21,
        dept: "IT",
        address: {
            place:"Chennai",
            zip:"600116",
        },
        display:function(){
            document.write(`Name: ${this.name}<br>`);
            return this.name+"<br>"+this.Age+"<br>"+this.address.place+"<br>"+this.address.zip+"<br><hr>"
        }
    }
    document.write(person1.display())

//constructor as a function
    //constructor as a function
function person2 (name,age,rollno){
  this.name=name;
  this.age=age;
  this.rollno=rollno;
}

let person2Instance = new person2("kaushik",20,60);
document.write(person2Instance.name+"<br>")
document.write(person2Instance.age+"<br>")
document.write(person2Instance.rollno+"<br>")



//Spread Operator

let objA = {a:1,b:0,c:3}
let objB = {a:1,d:4,g:6,b:8}
let objC = {...objA,...objB}
document.write(JSON.stringify(objA)+"<br>")
document.write(JSON.stringify(objB)+"<br>")
document.write(JSON.stringify(objC)+"<br><hr>")
// ... existing code

// Deconstructing object
let personDetails = {Name:"Kaushik",
  Age:20,
  City: "New York"};
let {Name, Age, City} = personDetails;
alert("Hello " + Name);
document.write("Age: " + Age + "<br>");
document.write("Location: " + City + "<br><hr>");

// Deconstructing object rename
let personInfo = {Name:"Kalam",
  Age:20,
  City: "London",
  Details:{
      Sal:"10.3lpa",
      Location: "delhi"
  }
};
let {Name: name1, Age: age1, Details: {Sal}} = personInfo;
alert("Hello " + name1);
document.write("Name: " + name1 + "<br>");
document.write("Age: " + age1 + "<br>");
document.write("Location: " + personInfo.City + "<br>");
document.write("Salary: " + Sal + "<br>");
document.write("Location: " + personInfo.Details.Location + "<br>");
document.write(JSON.stringify(personInfo) + "<br><hr>");

// ... existing code



//Arrays

let arr =["a","b","c",1,2,3,4,5]
document.write(arr+"<br>")
for (i in arr){
    if(arr[i]==="c"){
        arr[i]=0
    }
}
document.write(arr+"<br>")
arr.push(6,7)
document.write(arr+"<br>")
arr.pop()
document.write(arr+"<br>")
arr.shift()
document.write(arr+"<br>")
arr.unshift("a")
document.write(arr+"<br>")

document.write(arr.slice(1,4)+"<br>")
arr.splice(2,0,"c","d")
document.write(arr+"<br>")









