let grandParent = document.getElementById("grand");
let parent = document.getElementById("parent");
let clickme = document.getElementById("btn");
let clear = document.getElementById("clearBtn");
let text = document.getElementById("text");

grandParent.addEventListener("click", () => {
  console.log("Grand Parent Clicked");
  let para = document.createElement("p");
  para.innerText = "Grand Parent Clicked--Bubbling";
  text.appendChild(para);
});
grandParent.addEventListener("click", () => {
  console.log("Grand Parent Clicked");
  let para = document.createElement("p");
  para.innerText = "Grand Parent Clicked--catching";
  text.appendChild(para);
},true);

parent.addEventListener("click", () => {
  console.log("Parent Clicked");
  let para = document.createElement("p");
  para.innerText = "Parent Clicked--Bubbling";
  text.appendChild(para);
});
parent.addEventListener("click", () => {
  console.log("Parent Clicked");
  let para = document.createElement("p");
  para.innerText = "Parent Clicked--catching";
  text.appendChild(para);
},true);
clear.addEventListener("click", () => {
  text.innerHTML = "";
});
