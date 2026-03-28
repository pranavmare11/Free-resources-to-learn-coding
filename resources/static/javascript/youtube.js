function mysearch() {
    var input, filter, container, cards, h2, i, txtValue;
    input = document.getElementById("searchinput");
    filter = input.value.toUpperCase();
    container = document.getElementById("container");
    cards = container.getElementsByTagName("div");

    for (i = 0; i < cards.length; i++) {
        h2 = cards[i].getElementsByTagName("h2")[0];
        if (h2) {
            txtValue = h2.textContent || h2.innerText;
            if (txtValue.toUpperCase().indexOf(filter) > -1) {
                cards[i].style.display = "";
            } else {
                cards[i].style.display = "none";
            }
        }
    }
}