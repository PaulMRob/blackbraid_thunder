window.initializeLightning = () => {
    const pulses = document.querySelectorAll(".flash-grid .pulse");
    const thunder = document.getElementById("thunder-sound");

    function startAnimation() {
        // reset all pulses
        pulses.forEach(pulse => {
            pulse.classList.remove("animate-pulse");
            // force restarrt animation cleanly
            void pulse.offsetWidth;
        });

        // set random positions and delays for each pulse
        pulses.forEach((pulse, index) => {
            const dx = Math.floor(Math.random() * 200 - 100);
            const dy = Math.floor(Math.random() * 200 - 100);
            const delay = (Math.random() * 2).toFixed(2) + "s";

            pulse.style.setProperty("--dx", dx + "px");
            pulse.style.setProperty("--dy", dy + "px");
            pulse.style.setProperty("--delay", delay);

            pulse.classList.add("animate-pulse");

            if (index === 0) {
                pulse.addEventListener(
                    "animationstart",
                    () => {
                        thunder.currentTime = 0;
                        thunder.play();
                    },
                    { once: true }
                );
            }
        });
    }

    // start animation on click
    document.body.addEventListener("click", startAnimation);
};
