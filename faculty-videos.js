(function () {
    const facultyVideos = {
        "faculty-of-artificial-intelligence.html": [
            { id: "SM69XPR6lFI", title: "فيديو تعريفي بكلية الذكاء الاصطناعي" }
        ],
        "faculty-of-nursing.html": [
            { id: "cyhnF1yn7VA", title: "فيديو تعريفي بكلية التمريض" },
            { id: "BD0Ek3Pff9s", title: "فيديو إضافي عن كلية التمريض" }
        ],
        "faculty-of-economics-and-political-science.html": [
            { id: "pD9Wm08LzWE", title: "فيديو تعريفي بكلية الاقتصاد والعلوم السياسية" }
        ],
        "faculty-of-medicine.html": [
            { id: "2h7MI9iHmlw", title: "فيديو تعريفي بكلية الطب" }
        ],
        "faculty-of-media.html": [
            { id: "kY9cndHPynI", title: "فيديو تعريفي بكلية الإعلام" }
        ],
        "faculty-of-engineering.html": [
            { id: "HtMTBG71IVg", title: "فيديو تعريفي بكلية الهندسة" }
        ],
        "faculty-of-petroleum-engineering.html": [
            { id: "FHFmk3RHwEw", title: "فيديو تعريفي بكلية هندسة البترول" }
        ],
        "faculty-of-arts.html": [
            { id: "ee5PfN6DC8U", title: "فيديو تعريفي بكلية الآداب" }
        ],
        "faculty-of-education.html": [
            { id: "B1x_34XHwbA", title: "فيديو تعريفي بكلية التربية" },
            { id: "QiNFU8iAS88", title: "فيديو إضافي عن كلية التربية" }
        ],
        "faculty-of-education .html": [
            { id: "B1x_34XHwbA", title: "فيديو تعريفي بكلية التربية" },
            { id: "QiNFU8iAS88", title: "فيديو إضافي عن كلية التربية" }
        ],
        "Faculty of Specific Education.html": [
            { id: "QiNFU8iAS88", title: "فيديو تعريفي بكلية التربية النوعية" }
        ],
        "faculty-of-early-childhood-education.html": [
            { id: "soG7zyPCHmQ", title: "فيديو تعريفي بكلية التربية للطفولة المبكرة" }
        ],
        "faculty-of-physical-education.html": [
            { id: "F8vJtvN7OVE", title: "فيديو تعريفي بكلية التربية الرياضية" }
        ],
        "faculty-of-veterinary-medicine.html": [
            { id: "n_0EgroXta0", title: "فيديو تعريفي بكلية الطب البيطري" }
        ],
        "faculty-of-science.html": [
            { id: "konlmSzdRh0", title: "فيديو تعريفي بكلية العلوم" }
        ],
        "faculty-of-law.html": [
            { id: "pbny6HLfHf4", title: "فيديو تعريفي بكلية الحقوق" }
        ],
        "faculty-of-agriculture.html": [
            { id: "Hbkr8xk6To8", title: "فيديو تعريفي بكلية الزراعة" }
        ],
        "faculty-of-tourism-and-hotels.html": [
            { id: "lUrBVfGKJzM", title: "فيديو تعريفي بكلية السياحة والفنادق" }
        ],
        "faculty-of-physical-therapy.html": [
            { id: "DX3OG5rrmVw", title: "فيديو تعريفي بكلية العلاج الطبيعي" }
        ],
        "faculty-of-fine-arts.html": [
            { id: "2Gj-uVZMbCU", title: "فيديو تعريفي بكلية الفنون الجميلة" }
        ],
        "faculty-of-pharmacy.html": [
            { id: "soG7zyPCHmQ", title: "فيديو تعريفي بكلية الصيدلة" }
        ],
        "faculty-of-computer-science-information-and-ai.html": [
            { id: "8U5RLop_zw4", title: "فيديو تعريفي بكلية الحاسبات والمعلومات" }
        ]
    };

    const fileName = decodeURIComponent(location.pathname.split("/").pop() || "");
    const videos = facultyVideos[fileName];
    if (!videos || !videos.length) return;

    const style = document.createElement("style");
    style.textContent = `
        .codex-video-section {
            margin: 34px 0;
            padding: clamp(20px, 4vw, 34px);
            border-radius: 24px;
            background:
                linear-gradient(135deg, rgba(15, 23, 42, 0.82), rgba(30, 41, 59, 0.72)),
                radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.18), transparent 34%);
            color: #f8fafc;
            box-shadow: 0 22px 55px rgba(2, 6, 23, 0.28);
            border: 1px solid rgba(148, 163, 184, 0.24);
            animation: codexVideoIn 0.75s ease both;
        }
        .codex-video-section h2 {
            display: flex;
            align-items: center;
            gap: 10px;
            margin: 0 0 18px;
            color: #f8fafc;
            font-size: clamp(1.3rem, 3vw, 2rem);
        }
        .codex-video-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
            gap: 18px;
        }
        .codex-video-card {
            overflow: hidden;
            border-radius: 18px;
            background: rgba(15, 23, 42, 0.72);
            border: 1px solid rgba(125, 211, 252, 0.22);
            box-shadow: 0 16px 34px rgba(0, 0, 0, 0.2);
        }
        .codex-video-card iframe {
            width: 100%;
            aspect-ratio: 16 / 9;
            min-height: 240px;
            border: 0;
            display: block;
        }
        .codex-video-title {
            padding: 12px 14px 14px;
            color: #dbeafe;
            font-weight: 700;
            line-height: 1.5;
        }
        @keyframes codexVideoIn {
            from { opacity: 0; transform: translateY(24px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @media (max-width: 560px) {
            .codex-video-card iframe { min-height: 190px; }
        }
    `;
    document.head.appendChild(style);

    function embedUrl(videoId) {
        return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
    }

    function createVideoSection(list) {
        const section = document.createElement("section");
        section.className = "codex-video-section";
        section.dataset.codexVideoSection = "true";
        section.innerHTML = `
            <h2>🎬 الفيديو التعريفي للكلية</h2>
            <div class="codex-video-grid">
                ${list.map(video => `
                    <article class="codex-video-card">
                        <iframe
                            src="${embedUrl(video.id)}"
                            title="${video.title}"
                            loading="lazy"
                            referrerpolicy="strict-origin-when-cross-origin"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowfullscreen></iframe>
                        <div class="codex-video-title">${video.title}</div>
                    </article>
                `).join("")}
            </div>
        `;
        return section;
    }

    function replaceExistingVideo() {
        const oldIframes = Array.from(document.querySelectorAll('iframe[src*="youtube.com/embed"], iframe[src*="youtube-nocookie.com/embed"]'));
        if (!oldIframes.length) return false;

        oldIframes[0].src = embedUrl(videos[0].id);
        oldIframes[0].title = videos[0].title;
        oldIframes[0].loading = "lazy";
        oldIframes[0].referrerPolicy = "strict-origin-when-cross-origin";
        oldIframes[0].allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

        const oldContainer = oldIframes[0].closest(".video-container") || oldIframes[0].parentElement;
        if (!oldContainer || videos.length < 2) return true;

        const extraSection = createVideoSection(videos.slice(1));
        extraSection.querySelector("h2").textContent = "🎬 فيديوهات إضافية للكلية";
        oldContainer.insertAdjacentElement("afterend", extraSection);
        return true;
    }

    document.addEventListener("DOMContentLoaded", function () {
        if (document.querySelector("[data-codex-video-section]")) return;
        if (replaceExistingVideo()) return;

        const section = createVideoSection(videos);
        const target =
            document.querySelector(".college-detail") ||
            document.querySelector(".container") ||
            document.querySelector("main") ||
            document.body;

        const backButton = target.querySelector(".back-button");
        if (backButton && backButton.nextElementSibling) {
            backButton.nextElementSibling.insertAdjacentElement("afterend", section);
            return;
        }

        target.insertAdjacentElement("afterbegin", section);
    });
})();
