

/**
 * EventHandler des éléments mobiles
 * @param {Element} elt : L'élément mobile
 * 
 * Cette fonction permet de déplacer les éléments par dragging
 */
const makeDraggable = (elt) => {
        const THRESHOLD = 4; // px of movement before it counts as a drag
        let pressed = false;
        let dragging = false;
        let startX, startY, offsetX, offsetY;

        elt.addEventListener("mousedown", (e) => { // quand souris pressée, récupère pos souris et offset par rapport à l'élément
            e.stopPropagation();
            pressed = true;
            dragging = false;
            startX = e.clientX;
            startY = e.clientY;

            // Where inside the element the user grabbed it
            const rect = elt.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
        });

        document.addEventListener("mousemove", (e) => {
            if (!pressed) return;

            if (!dragging) {
                const moved = Math.hypot(e.clientX - startX, e.clientY - startY);
                if (moved < THRESHOLD) return; // still just a click
                dragging = true;
            }

            elt.style.left = `${e.clientX - offsetX}px`;
            elt.style.top = `${e.clientY - offsetY}px`;
        });

        document.addEventListener("mouseup", () => { pressed = false; });

        // A drag ends with a "click" event on the element: ignore it
        elt.addEventListener("click", (e) => {
            if (dragging) {
                e.stopImmediatePropagation();
                e.preventDefault();
            }
        }, true);
    };

document.addEventListener("DOMContentLoaded", function () {
    let draggables = document.getElementsByClassName("draggable");
    for(let i = 0; i < draggables.length; i++) {
        let draggable = draggables.item(i);
        draggable.style.position ='absolute';
        draggable.style.margin ='0';
        makeDraggable(draggable);
    }
});