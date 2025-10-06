// Video hover effect
const video1 = document.getElementById('projectVideo1');
const video2 = document.getElementById('projectVideo2');
const video3 = document.getElementById('projectVideo3');

const hoverSign = document.querySelector('.hover-sign');

const videoList = [video1, video2, video3];

videoList.forEach(function(video){
    if(video){
        video.addEventListener("mouseover", function(){
            video.play();
            if(hoverSign) hoverSign.classList.add("active");
        });
        video.addEventListener("mouseout", function(){
            video.pause();
            if(hoverSign) hoverSign.classList.remove("active");
        });
    }
});

// Sidebar open/close
const sideBar = document.querySelector('.sidebar');
const menu = document.querySelector('.menu-icon');
const closeIcon = document.querySelector('.close-icon');

menu.addEventListener("click", function(){
    sideBar.classList.remove("close-sidebar");
    sideBar.classList.add("open-sidebar");
});

closeIcon.addEventListener("click", function(){
    sideBar.classList.remove("open-sidebar");
    sideBar.classList.add("close-sidebar");
});

// Smooth scroll for Navbar links
document.querySelectorAll('header ul li a, .sidebar ul li a').forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if(targetSection){
            window.scrollTo({
                top: targetSection.offsetTop - 70, // 70px for header height
                behavior: 'smooth'
            });
        }
        // Close sidebar after clicking
        if(sideBar.classList.contains('open-sidebar')){
            sideBar.classList.remove("open-sidebar");
            sideBar.classList.add("close-sidebar");
        }
    });
});
