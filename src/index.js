import { initialPageLoad } from "./initialPageLoad";
import { showHome } from "./home";
import { showMenu } from "./menu";
import { showContact } from "./contact";
import './style.css';

showHome()
showMenu()
showContact()
initialPageLoad()
console.log("JavaScript is running!");

const homeButton=document.querySelector("#homeTab")
const menuButton=document.querySelector("#menuTab")
const contactButton=document.querySelector("#contactTab")

homeButton.addEventListener("click",showHome)
menuButton.addEventListener("click",showMenu)
contactButton.addEventListener("click",showContact)

