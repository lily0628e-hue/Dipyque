const bestItems = document.querySelectorAll(".best-item");

const prevBtn = document.querySelector(".best-prev");
const nextBtn = document.querySelector(".best-next");

let currentIndex = 1;


/* 캐러셀 위치 업데이트 */
function updateBestCarousel() {

    bestItems.forEach((item) => {

        item.classList.remove(
            "left",
            "active",
            "right"
        );

    });


    const total = bestItems.length;


    // 현재 가운데 향수
    bestItems[currentIndex].classList.add("active");


    // 왼쪽 향수
    const prevIndex =
        (currentIndex - 1 + total) % total;

    bestItems[prevIndex].classList.add("left");


    // 오른쪽 향수
    const nextIndex =
        (currentIndex + 1) % total;

    bestItems[nextIndex].classList.add("right");
}


nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= bestItems.length) {

        currentIndex = 0;

    }

    updateBestCarousel();

});


prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = bestItems.length - 1;

    }

    updateBestCarousel();

});


updateBestCarousel();