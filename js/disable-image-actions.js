document.addEventListener("contextmenu", event => {
    if (event.target instanceof HTMLImageElement) {
        event.preventDefault();
    }
});

document.addEventListener("dragstart", event => {
    if (event.target instanceof HTMLImageElement) {
        event.preventDefault();
    }
});
