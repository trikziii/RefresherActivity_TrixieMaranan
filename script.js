document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;

    // Move the image slightly
    document.querySelector('.subject-wrapper').style.transform = 
        `translate(${moveX}px, ${moveY}px)`;
    
    // Move the text in the opposite direction for depth
    document.querySelector('.text-wrapper').style.transform = 
        `translate(${-moveX * 2}px, ${-moveY * 2}px)`;
});