// Background videos: play silently while on screen, unless the visitor prefers reduced motion.
(function () {
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    Array.prototype.forEach.call(document.querySelectorAll(".photo-band video"), function (video) {
        var button = video.parentNode.querySelector(".video-toggle");
        if (!button) return;
        var stopped = still;

        function show() {
            var paused = video.paused;
            button.textContent = paused ? "\u25B6" : "\u275A\u275A";
            button.setAttribute("aria-label", paused ? "Play background video" : "Pause background video");
        }

        function play() {
            var started = video.play();
            if (started) started.catch(show);
        }

        video.muted = true;
        video.addEventListener("play", show);
        video.addEventListener("pause", show);
        button.addEventListener("click", function () {
            stopped = !video.paused;
            if (video.paused) play();
            else video.pause();
        });

        if (!("IntersectionObserver" in window)) {
            if (!stopped) play();
            return;
        }
        new IntersectionObserver(function (entries) {
            if (!entries[entries.length - 1].isIntersecting) video.pause();
            else if (!stopped) play();
        }).observe(video.parentNode);
    });
})();
