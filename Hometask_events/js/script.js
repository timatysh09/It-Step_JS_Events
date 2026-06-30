function init(){

    // дерево
    const list = document.querySelectorAll("#tree li");

    for(let i=0;i<list.length;i++){
        list[i].addEventListener("click", hideFolder);
    }


    document.addEventListener("keydown", keyDown);
}

function hideFolder(event){

    event.stopPropagation();

    const ul = this.querySelector("ul");

    if(ul){

        if(ul.style.display == "none"){
            ul.style.display = "block";
        }
        else{
            ul.style.display = "none";
        }

    }

}

function keyDown(event){

    if(event.ctrlKey && event.key == "q"){

        event.preventDefault();

        const text = document.getElementById("text");
        const editor = document.getElementById("editor");

        editor.value = text.innerText;

        text.style.display = "none";
        editor.style.display = "block";

        editor.focus();
    }

    if(event.ctrlKey && event.key == "s"){

        event.preventDefault();

        const text = document.getElementById("text");
        const editor = document.getElementById("editor");

        text.innerText = editor.value;

        editor.style.display = "none";
        text.style.display = "block";
    }

}