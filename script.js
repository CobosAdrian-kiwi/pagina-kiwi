function openTab(tabId, element) {

    let contents = document.querySelectorAll(".tab-content");
    contents.forEach(tab => tab.classList.remove("active"));

    let buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach(btn => btn.classList.remove("active"));

    document.getElementById(tabId).classList.add("active");
    element.classList.add("active");
}

//Código para INICIO



//Código para RATER



//Código para GENERADOR



//Código para FORM