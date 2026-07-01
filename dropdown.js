// var dropdown = document.getElementsByClassName('dropdown');
// var dropdownContent = document.getElementsByClassName('dropdown-content');

// dropdown.addEventListener ("click" , function( ){
//       dropdownContent.classList.toggle ('dropdown-content')
// });

var dropdown = document.querySelector(".dropdown");
var dropdownContent = document.querySelector(".dropdown-content");

dropdown.addEventListener("click", (e) => {
  e.stopPropagation(); // 🔑 THIS LINE
  dropdownContent.classList.toggle("dropdown-content-on");
});

document.addEventListener("click", () => {
  dropdownContent.classList.remove("dropdown-content-on");
});
