                                                 //ATTRIBUTE AND PROPERTIES
//-getAttribute 
//const h3= document.querySelector('#id1');

/*let getAttr= h3.getAttribute("class");
console.log(getAttr);

//-setAttribute
h3.setAttribute("width","100px"); //it creates a new attribute if it doesn't exist and if exists it will update the value of that attribute.
console.log(h3.getAttribute("width"));*/ //it will return the value of the attribute width.

//-removeAttibute
//h3.removeAttribute("width"); //it will remove the attribute width from the element.

//-hasAttribute
//console.log(h3.hasAttribute("class"));
                                                  
          
                                                  //CUSTOM ATTRIBUTE
/*const h4= document.querySelector("#custom");
console.log(h4.getAttribute("data-custom-id")); //it will return the value of the custom attribute data-custom.
h4.dataset.customId= "324";//Through dataset we can update the custom column and the name of the attribute should be in camel_Case.
console.log(h4.getAttribute("data-custom-id"));*/

     
                                                //input.value vs input.getAttribute('value')
/*let getInput= document.querySelector("input");
let getButton= document.querySelector("button");

getButton.addEventListener("click", () => {
 console.log("This is the actual value given by the user-> ",getInput.value);
 console.log("This is via getAttribute-> ",getInput.getAttribute("value"));
})*/

           
                                              //CREATING INSERTING AND REMOVING ELEMENTS
const main = document.querySelector("main");

let footer=document.createElement("footer");  
const span= document.createElement("span");
const p=document.createElement("p");

p.innerText= "I am a paragraph tag";
span.innerHTML= "Hey i am <i>span tag</i>";

main.append(footer,span);//insert krna multiple but appendchild() is the old API.
main.prepend(p);//sbse pehle insert krta hai. 
span.after(footer);//mtlb footer ayega after span ke vese hi before bhi used hoga.


//main.removeChild(span); it removes the tag.


//now  we will use the  inserBefore--
const bigbox= document.querySelector(".bigbox");

const box1=document.querySelector("#box1");
const box2=document.querySelector("#box2");
const box3=document.querySelector("#box3");

box2.style.backgroundColor="green";
box3.style.backgroundColor="blue";

bigbox.insertBefore(box2,box1);
 //box1.replaceWith(box2);
 //bigbox.replaceChild(box2,box3);