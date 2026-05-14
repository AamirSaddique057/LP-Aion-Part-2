// what client say about us section js
    const slides = [
        {
            images: [
                "./images/clien-say-2.png",
                "./images/clien-say-3.png",
                "../images/clien-say-1.png"
            ],
            title: "Marcus B.",
            quote: "“I think about what Aion means and its purpose is to get people moving and feeling better...”"
        },
        {
            images: [
                "./images/clien-say-3.png",
                "./images/clien-say-2.png",
                "./images/clien-say-1.png"
            ],
            title: "Sophia R.",
            quote: "“Fitness ne meri life change ki. Aion ka mission mujhe motivate karta hai...”"
        },
        {
            images: [
                "./images/clien-say-1.png",
                "./images/clien-say-2.png",
                "./images/clien-say-3.png"
            ],
            title: "John W.",
            quote: "“Discipline, progress, and consistency — this is what I believe in...”"
        },
        {
            images: [
                "./images/clien-say-2.png",
                "./images/clien-say-3.png",
                "./images/clien-say-1.png"
            ],
            title: "Emily S.",
            quote: "“Hard work always wins. Aion keeps me on that path every day...”"
        }
    ];

    let index = 0;

    function updateSlide() {
        document.getElementById("title").innerText = slides[index].title;
        document.getElementById("quote").innerText = slides[index].quote;

        const imgBox = document.getElementById("imageGroup");
        imgBox.innerHTML = "";
        slides[index].images.forEach(src => {
            imgBox.innerHTML += `<img src="${src}" />`;
        });

        document.getElementById("counter").innerText =
            `${String(index + 1).padStart(2, '0')} — ${String(slides.length).padStart(2, '0')}`;
    }

    function nextSlide() {
        index = (index + 1) % slides.length;
        updateSlide();
    }

    function prevSlide() {
        index = (index - 1 + slides.length) % slides.length;
        updateSlide();
    }

   // Header and Footer Dynamic Load ============
    function loadComponent(id, file) {
    fetch(file)
        .then(res => res.text())
        .then(data => {
        document.getElementById(id).innerHTML = data;
        });
    }

    loadComponent("header", "header.html");
    loadComponent("footer", "footer.html");