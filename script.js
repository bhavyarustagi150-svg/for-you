const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const displayImg = document.getElementById('display-image');
const mainQuestion = document.getElementById('main-question');

// 1. Logic to move the 'No' button
noBtn.addEventListener('mouseover', () => {
    // Calculate random coordinates within the screen width and height
    // We subtract the button size to keep it from going off-screen
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// 2. Logic for when they finally click 'Yes'
yesBtn.addEventListener('click', () => {
    // Change the text
    mainQuestion.innerHTML = "YAY! I knew you'd say yes! ❤️";
    
    // Change the image to a party GIF
    // Make sure you have a 'party.gif' in your folder!
    displayImg.src = "party.gif"; 

    // Hide the 'No' button
    noBtn.style.display = "none";
});