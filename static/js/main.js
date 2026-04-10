console.log("JS cargado correctamente");


function toggleMenu() {
    document.getElementById("menu").classList.toggle("hidden");
}


document.addEventListener("DOMContentLoaded", function () {

    const track = document.getElementById("carouselTrack");

    if (!track) {
        console.log("❌ ERROR: no existe carouselTrack");
        return;
    }

    let index = 0;
    const total = track.children.length;

    function update() {
        track.style.transform = "translateX(-" + (index * 100) + "%)";
    }

    function nextSlide() {
        index = (index + 1) % total;
        update();
    }

    function prevSlide() {
        index = (index - 1 + total) % total;
        update();
    }

   
    window.next = nextSlide;
    window.prev = prevSlide;

    
    setInterval(nextSlide, 3000);

});