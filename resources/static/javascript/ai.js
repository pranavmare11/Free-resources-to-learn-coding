function mysearch() {
    let container = document.getElementById("container");
    let input = document.getElementById("searchinput");
    let filter = input.value.toUpperCase();
    let textval = container.children.length;

    for (let i = 0; i < textval; i++)
    {
        let text = container.children[i].textContent || container.children[i].innerText;
        if (text.toUpperCase().indexOf(filter) > -1)
        {
            container.children[i].style.display = "";
        }
        else
        {
            container.children[i].style.display = "none";
        }
    }
}