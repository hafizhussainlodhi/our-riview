

// // 🔶 Our Reviews

// Buttons aur elements ko select karna
let next = document.getElementById("greaterThan");
let back = document.getElementById("lessThan");
let img = document.getElementById("imgOne");
let h1 = document.querySelector("h1");
let h4 = document.querySelector("h4");
let p = document.querySelector("p");
let btn = document.querySelector("button");

// ✅ Images array (sab profile pictures isme store hain)
let images = [
    "https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001877.png",
    "https://static.vecteezy.com/system/resources/previews/052/755/981/non_2x/a-man-profile-avatar-icon-with-a-white-background-free-vector.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROdxGHGI80UZ-3LIu6sHyLk1TYPl2hvoIGfw&s",
    "https://img.freepik.com/free-vector/smiling-young-man-with-glasses_1308-174435.jpg?semt=ais_hybrid&w=740&q=80",
    "https://t4.ftcdn.net/jpg/11/66/06/77/360_F_1166067709_2SooAuPWXp20XkGev7oOT7nuK1VThCsN.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlOLBRK-3wEFFeCojWlHou4nooggl5iI2PJQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_nZ1bL9Vcq6_iyx6xBOSL2oaaTepkAAFPaw&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLIxTYgibfhcwKEVE-338-So42mntax4azUOWQArTpV2xJCqvLyirYrzvGj_pyzy-ZBJE&usqp=CAU",
];

// ✅ Names ka array (h1 me show hoga)
let h1Text = [
        "Inno Sufiyan",
    "Theodore",
    "Sophia",
    "Oliver",
    "Isabella",
    "Lucas",
    "William",
    "Amelia"
];

// ✅ Professions (h4 me show hongi)
let h4Text = [
    "Web Developer",
    "AI Engineer",
    "UI/UX Designer",
    "Cybersecurity Specialist",
    "Content Writer",
    "Software Engineer",
    "Mobile App Developer",
    "Data Analyst",
    "Graphic Designer",
];

// ✅ Description paragraphs (p me show honge)
let pText = [
    "Passionate about clean UI design and seamless user experience. I focus on building interactive, mobile-friendly web interfaces with attention to performance, code quality, and cross-browser consistency.",
    "I work on developing and training machine learning models to solve real-world problems. My goal is to make AI solutions practical, interpretable, and accessible to product teams.",
    "I blend creativity with usability to design interfaces that not only look good but are intuitive. I prototype user flows and test them to improve conversion and satisfaction.",
    "Dedicated to ensuring systems remain secure and resilient against cyber threats. I regularly test vulnerabilities and help teams strengthen their defenses and security practices.",
    "Words are my tools. I create engaging and informative content that connects with audiences while maintaining clarity and authenticity. I also research deeply to ensure accuracy.",
    "A problem solver by nature, I enjoy building efficient and scalable software systems. I like working with both backend APIs and system architecture to deliver stable products.",
    "I specialize in developing Android and iOS apps that deliver smooth user experiences. My interest lies in Flutter and native development, and I like optimizing app performance and UX flows.",
    "I analyze complex datasets to discover trends and insights that help improve decision-making. My work includes cleaning data, building dashboards, and presenting findings in a story-driven way.",
    "Design is my language. I love turning creative ideas into visual stories through typography, color, and layout — working on brand identity projects and illustrations that communicate clearly."
];

// ✅ Starting point (sab arrays ka first element show hoga)
let currentIndex = 0;

// ✅ Function jo sab text/image ko update karegi (DRY principle)
function updateContent() {
    img.setAttribute("src", images[currentIndex]);
    h1.textContent = h1Text[currentIndex];
    h4.textContent = h4Text[currentIndex];
    p.textContent = pText[currentIndex];
}

// ✅ Next button click (aage jane ke liye)
next.addEventListener('click', () => {
    currentIndex++; // index aage badhao
    if (currentIndex >= images.length) { // agar last se aage gaya to first pe wapas lao
        currentIndex = 0;
    }
    updateContent(); // new data lagao
});

// ✅ Random button (button par bhi same next wala kaam)
btn.addEventListener('click', () => {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    updateContent();
});

// ✅ Back button click (peeche jane ke liye)
back.addEventListener('click', () => {
    currentIndex--; // index peeche karo
    if (currentIndex < 0) { // agar 0 se bhi peeche gaya to last pe wapas lao
        currentIndex = images.length - 1;
    }
    updateContent();
});