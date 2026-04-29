// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 60,
                behavior: 'smooth'
            });
        }
    });
});

const projects = [
    { title: "PawsCity.pk", tech: "MERN STACK", desc: "Full-stack pet services platform built as a solo final year project." },
    { title: "E-Commerce Interface", tech: "JS / CSS", desc: "Interactive store with custom product galleries and smooth navigation." },
    { title: "Grand Residentia", tech: "UX / UI", desc: "Luxury hotel booking platform for Islamabad using CSS Glassmorphism." },
    { title: "Virus Detection System", tech: "CUDA / C++", desc: "Parallel computing project comparing GPU and CPU performance." },
    { title: "Jewelry Management", tech: "C# / SQL", desc: "System-linked database application for luxury inventory tracking." },
    { title: "Event Bidding System", tech: "REACT.JS", desc: "Frontend for a competitive bidding platform for event pricing." },
    { title: "Sketch-to-Image", tech: "FIGMA", desc: "AI-focused UI design for translating sketches into HD realistic images." },
    { title: "Livestock Dashboard", tech: "FIGMA", desc: "Real-time health tracking and location management interface." }
];

const grid = document.getElementById('project-grid');
if (grid) {
    projects.forEach(p => {
        grid.innerHTML += `
            <div class="project-card p-6 rounded-lg">
                <span class="text-[8px] text-amber-500 font-bold tracking-widest uppercase mb-2 block">${p.tech}</span>
                <h4 class="text-sm font-bold text-white mb-2">${p.title}</h4>
                <p class="text-slate-500 text-xs leading-relaxed">${p.desc}</p>
            </div>
        `;
    });
}