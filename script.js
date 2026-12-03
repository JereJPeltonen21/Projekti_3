$(document).ready(function () {
    const $gameForm = $("#gameForm");
    const $gameInput = $("#game");
    const $gameTableBody = $("#GameTableBody");

    // Validator
    function validator() {

        const game = $gameInput.val().trim();

        if (game.length <= 0) {
            $gameInput[0].setCustomValidity("Kirjoita jotain");
        } else {
            $gameInput[0].setCustomValidity("");
        }

        $gameInput[0].reportValidity();
    }

    // Tarkistaa syötteen
    $gameInput.on("change", validator);

    // Lisätää pelin
    $gameForm.on("submit", function (event) {

        event.preventDefault();

        const game = $gameInput.val().trim();

        // Estää syötteen jossa ei ole mitään kirjoitettu
        if (game.length <= 0) {
            validator();
            return;
        }

        // Luo uuden rivin
        const $tr = $("<tr>");

        // Pelin nimi
        const $tdGame = $("<td>").text(game);

        const $checkbox = $("<input>", {
            type: "checkbox",
            class: "form-check-input"
        });

        const $tdCheckbox = $("<td>").addClass("text-center").append($checkbox);

        $checkbox.on("change", function () {

            if ($(this).is(":checked")) {
                $tdGame.addClass("crossed");
            } else {
                $tdGame.removeClass("crossed");
            }
        });

        const $deleteButton = $("<button>", {
            type: "button",
            text: "X",
            class: "btn btn-danger btn-sm"
        });


        // Poistaa rivin
        $deleteButton.on("click", function () {
            $tr.remove();
        });

        const $tdDelete = $("<td>").addClass("text-center").append($deleteButton);

        $deleteButton.on("click", function () {
            $tr.remove();
        });

        // Lisää elementit riville
        $tr.append($tdGame, $tdCheckbox, $tdDelete);

        // Lisää rivin taulukkoon
        $gameTableBody.append($tr);

        // Tyhjeentää input
        $gameInput.val("");

        // Nollaa validointi
        $gameInput[0].setCustomValidity("");

    });
});