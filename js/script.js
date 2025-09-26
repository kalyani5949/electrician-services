 const carouselWrapper = document.getElementById("carouselWrapper");
    const cards = Array.from(carouselWrapper.children);

    // Clone all cards for seamless looping
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      carouselWrapper.appendChild(clone);
    });

    // Auto-scroll logic
    let scrollSpeed = 3; // Adjust this for faster/slower scroll
    setInterval(() => {
      carouselWrapper.scrollLeft += scrollSpeed;

      // Reset scroll position seamlessly when halfway
      if (carouselWrapper.scrollLeft >= carouselWrapper.scrollWidth / 2) {
        carouselWrapper.scrollLeft = 0;
      }
    }, 15); // Lower = smoother scroll