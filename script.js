function darkMode() {

    document.body.classList.toggle("dark");

}

document.querySelector("form").addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank You! Message Submitted Successfully.");

});

console.log("Portfolio Website Loaded Successfully");