function mysearch()
{
    var input,filter,container,textval;
    input = document.getElementById("searchInput");
    filter = input.value.toUpperCase()
    container = document.getElementById("container");
    textval = container.children.length;

    for (let i = 0; i < textval; i++)
    {
        text = container.children[i].textContent || container.children[i].innerText;
        if (text.toUpperCase().indexOf(filter) > -1)
        {
            container.children[i].style.display = "";
        }
        else
        {
            container.children[i].style.display = "None";
        }

    }
}