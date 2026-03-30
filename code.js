function copyScript() {
    const scriptText = 'loadstring(game:HttpGet("https://renzhub.vercel.app/Loader1.txt"))()';
    
    navigator.clipboard.writeText(scriptText).then(() => {
        const hint = document.querySelector('.copy-hint');
        const box = document.querySelector('.script-box');
        
        // Ganti teks sementara
        hint.innerText = "COPIED TO CLIPBOARD!";
        hint.style.color = "#22d3ee";
        box.style.borderColor = "#22d3ee";

        setTimeout(() => {
            hint.innerText = "Tap to copy script!";
            hint.style.color = "#666";
            box.style.borderColor = "rgba(168, 85, 247, 1)";
        }, 2000);
    });
}

// Simple Scroll Reveal Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-scroll').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "0.6s ease-out";
    observer.observe(el);
});
