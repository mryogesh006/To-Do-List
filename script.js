const input = document.getElementById("task")
const btn = document.getElementById("btn")
const ul = document.getElementById("ul")

btn.addEventListener("click", () => {
    if(input.value === ""){
        alert("you can not access without type here")
    }
    else{

        sessionStorage.setItem("Item", input.value);

    let li = document.createElement("li")
    li.innerText = input.value


      let editBtn = document.createElement("button")
    editBtn.innerText = "edit"

    editBtn.addEventListener("click", () => {
        input.value = li.firstChild.textContent
        ul.removeChild(li)
    })

    let delBtn = document.createElement("button")
        delBtn.innerText = "delete"

        delBtn.addEventListener("click", () => {
            ul.removeChild(li)
        });

        li.appendChild(editBtn)
        li.appendChild(delBtn);
        ul.prepend(li);

        input.value = "";

    }

    })

        input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        btn.click();
    }
});


    
