    function openReservation() {
        document
            .getElementById("reservationModal")
            .classList.add("active");

        document.body.style.overflow = "hidden";
    }


    function closeReservation() {
        document
            .getElementById("reservationModal")
            .classList.remove("active");

        document.body.style.overflow = "";
    }


    /* CLOSE WHEN CLICKING OUTSIDE THE BOX */

    document
        .getElementById("reservationModal")
        .addEventListener("click", function(event) {

            if (event.target === this) {
                closeReservation();
            }

        });


    /* CLOSE WITH ESC KEY */

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {
            closeReservation();
        }

    });