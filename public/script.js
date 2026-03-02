function addContact(){

const name = document.getElementById("name").value;

const email = document.getElementById("email").value;

const phone = document.getElementById("phone").value;


fetch("/add", {

method: "POST",

headers: {

"Content-Type": "application/json"

},

body: JSON.stringify({

name,
email,
phone

})

})

.then(res=>res.text())

.then(data=>{

alert(data);

loadContacts();

});

}



function loadContacts(){

fetch("/contacts")

.then(res=>res.json())

.then(showContacts);

}



function showContacts(data){

const list = document.getElementById("list");

list.innerHTML="";


data.forEach(contact=>{

list.innerHTML += `

<li>

<input value="${contact.name}" id="name${contact.id}">

<input value="${contact.email}" id="email${contact.id}">

<input value="${contact.phone}" id="phone${contact.id}">

<button onclick="updateContact(${contact.id})">

Update

</button>

<button onclick="deleteContact(${contact.id})">

Delete

</button>

</li>

`;

});

}



function deleteContact(id){

fetch("/delete/"+id, {

method:"DELETE"

})

.then(()=>loadContacts());

}



function updateContact(id){

const name = document.getElementById("name"+id).value;

const email = document.getElementById("email"+id).value;

const phone = document.getElementById("phone"+id).value;


fetch("/update/"+id,{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body: JSON.stringify({

name,
email,
phone

})

})

.then(()=>{

alert("Updated");

loadContacts();

});

}



function searchContact(){

const value = document.getElementById("search").value.toLowerCase();

fetch("/contacts")

.then(res=>res.json())

.then(data=>{

const filtered = data.filter(contact =>

contact.name.toLowerCase().includes(value)

);

showContacts(filtered);

});

}


loadContacts();