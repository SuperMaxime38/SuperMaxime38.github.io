var desc_child_clicked = false; // declare the variable that tracks the state
function desc_child_handler(){ // declare a function that updates the state
  desc_child_clicked = true;
}

var desc_children = document.getElementsByClassName('desc_child');
console.log( desc_children);
for(var i = 0; i < desc_children.length; i++) {
    desc_children[i].addEventListener('click', desc_child_handler);
}


// LOGIN POPUP
let isDescOpen = false;
opened = "";

function display(toDisplay) {
    document.getElementById(toDisplay).style.height = "100%";
    document.getElementById(toDisplay).style.display = "flex";
    isDescOpen = true;
    opened = toDisplay;

}


function hide() {
    if(!desc_child_clicked){
        // Set the height of the popup to 0 (invisible)
        document.getElementById(opened).style.height = "0";
        document.getElementById(opened).style.display = "none";
        isDescOpen = false;
        opened = "";
    } else {
        desc_child_clicked = false;
    }
  
}

// Escpace key close desc popup
window.addEventListener("keydown", function (evt) {

    if (isDescOpen && evt.keyCode == 27) hide(); // 27 is espace :)
}
);