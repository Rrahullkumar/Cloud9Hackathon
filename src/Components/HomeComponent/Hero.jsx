import { useEffect, useRef, useState } from 'react';

const Hero = () => {
    const containerRef = useRef(null);
    const speedIndicatorRef = useRef(null);
    const [currentEffect, setCurrentEffect] = useState('flame');

    useEffect(() => {
        // GSAP text animations
        const animateTextColumns = () => {
            const textItems = document.querySelectorAll('.text-item');
            const rotatedItems = document.querySelectorAll('.rotated-item');

            textItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                    item.style.filter = 'blur(0px)';
                }, index * 80);
            });

            rotatedItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.filter = 'blur(0px)';
                }, 2000 + index * 200);
            });
        };

        setTimeout(animateTextColumns, 200);

        const container = containerRef.current;
        const speedIndicator = speedIndicatorRef.current;

        if (!container || !speedIndicator) return;

        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 768;

        const config = {
            imageCount: 14,
            imageLifespan: 600,
            removalDelay: 16,
            mouseThreshold: isMobile ? 20 : 40,
            scrollThreshold: 50,
            inDuration: 600,
            outDuration: 800,
            inEasing: "cubic-bezier(.07,.5,.5,1)",
            outEasing: "cubic-bezier(.87, 0, .13, 1)",
            touchImageInterval: 40,
            minMovementForImage: isMobile ? 3 : 5,
            baseImageSize: isMobile ? 180 : 240,
            minImageSize: isMobile ? 120 : 160,
            maxImageSize: isMobile ? 260 : 340,
            baseRotation: 30,
            maxRotationFactor: 3,
            speedSmoothingFactor: 0.25,
            showSpeedIndicator: true,
            staggerRange: 50,
        };

        const images = [
            "https://assets.codepen.io/7558/cr-blurry-orange-small-001.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-002.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-003.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-004.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-005.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-006.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-007.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-008.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-009.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-010.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-011.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-012.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-013.jpg",
            "https://assets.codepen.io/7558/cr-blurry-orange-small-014.jpg"
        ];

        const trail = [];
        let mouseX = 0, mouseY = 0, lastMouseX = 0, lastMouseY = 0, prevMouseX = 0, prevMouseY = 0;
        let isMoving = false, isCursorInContainer = false, isTouching = false;
        let lastRemovalTime = 0, lastMoveTime = Date.now();
        let smoothedSpeed = 0, maxSpeed = 0;
        let imageIndex = 0;

        const isInContainer = (x, y) => {
            const rect = container.getBoundingClientRect();
            return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
        };

        const hasMovedEnough = () => {
            const dx = mouseX - lastMouseX, dy = mouseY - lastMouseY;
            return Math.hypot(dx, dy) > config.mouseThreshold;
        };

        const hasMovedAtAll = () => {
            const dx = mouseX - prevMouseX, dy = mouseY - prevMouseY;
            return Math.hypot(dx, dy) > config.minMovementForImage;
        };

        const calculateSpeed = () => {
            const now = Date.now(), dt = now - lastMoveTime;
            if (dt <= 0) return 0;
            const dist = Math.hypot(mouseX - prevMouseX, mouseY - prevMouseY);
            const raw = dist / dt;
            if (raw > maxSpeed) maxSpeed = raw;
            const norm = Math.min(raw / (maxSpeed || 0.5), 1);
            smoothedSpeed = smoothedSpeed * (1 - config.speedSmoothingFactor) + norm * config.speedSmoothingFactor;
            lastMoveTime = now;

            if (config.showSpeedIndicator && speedIndicator) {
                speedIndicator.textContent = `Flame Intensity: ${(smoothedSpeed * 100).toFixed(0)}%`;
                speedIndicator.style.opacity = "1";
                clearTimeout(window.speedTimeout);
                window.speedTimeout = setTimeout(() => (speedIndicator.style.opacity = "0"), 1500);
            }
            return smoothedSpeed;
        };

        const createImage = (speed = 0.5) => {
            const imageSrc = images[imageIndex];
            imageIndex = (imageIndex + 1) % images.length;
            const size = config.minImageSize + (config.maxImageSize - config.minImageSize) * speed;

            const img = document.createElement("img");
            img.className = "trail-img";
            const rotFactor = 1 + speed * (config.maxRotationFactor - 1);
            const rot = (Math.random() - 0.5) * config.baseRotation * rotFactor;
            img.src = imageSrc;
            img.width = img.height = size;

            const rect = container.getBoundingClientRect();
            const x = mouseX - rect.left, y = mouseY - rect.top;
            img.style.left = `${x}px`;
            img.style.top = `${y}px`;
            img.style.transform = `translate(-50%, -50%) rotate(${rot}deg) scale(0)`;
            img.style.transition = `transform ${config.inDuration}ms ${config.inEasing}`;

            container.appendChild(img);
            setTimeout(() => {
                img.style.transform = `translate(-50%, -50%) rotate(${rot}deg) scale(1)`;
            }, 10);

            trail.push({
                element: img,
                rotation: rot,
                removeTime: Date.now() + config.imageLifespan,
                isFlame: true
            });
        };

        const createTrailImage = () => {
            if (!isCursorInContainer) return;
            if ((isMoving || isTouching) && hasMovedEnough() && hasMovedAtAll()) {
                lastMouseX = mouseX;
                lastMouseY = mouseY;
                const speed = calculateSpeed();
                createImage(speed);
                prevMouseX = mouseX;
                prevMouseY = mouseY;
            }
        };

        const removeOldImages = () => {
            const now = Date.now();
            if (now - lastRemovalTime < config.removalDelay || !trail.length) return;
            if (now >= trail[0].removeTime) {
                const imgObj = trail.shift();
                imgObj.element.style.transition = `transform ${config.outDuration}ms ${config.outEasing}`;
                imgObj.element.style.transform = `translate(-50%, -50%) rotate(${imgObj.rotation + 360}deg) scale(0)`;
                setTimeout(() => imgObj.element.remove(), config.outDuration);
                lastRemovalTime = now;
            }
        };

        const handleMouseMove = (e) => {
            prevMouseX = mouseX;
            prevMouseY = mouseY;
            mouseX = e.clientX;
            mouseY = e.clientY;
            isCursorInContainer = isInContainer(mouseX, mouseY);
            if (isCursorInContainer && hasMovedAtAll()) {
                isMoving = true;
                clearTimeout(window.moveTimeout);
                window.moveTimeout = setTimeout(() => (isMoving = false), 100);
            }
        };

        const handleTouchStart = (e) => {
            const touch = e.touches[0];
            prevMouseX = mouseX;
            prevMouseY = mouseY;
            mouseX = touch.clientX;
            mouseY = touch.clientY;
            lastMouseX = mouseX;
            lastMouseY = mouseY;
            isCursorInContainer = true;
            isTouching = true;
            lastMoveTime = Date.now();
        };

        const handleTouchMove = (e) => {
            const touch = e.touches[0];
            prevMouseX = mouseX;
            prevMouseY = mouseY;
            mouseX = touch.clientX;
            mouseY = touch.clientY;
            isCursorInContainer = true;
            if (hasMovedAtAll()) createTrailImage();
        };

        const handleTouchEnd = () => {
            isTouching = false;
        };

        document.addEventListener("mousemove", handleMouseMove);
        container.addEventListener("touchstart", handleTouchStart);
        container.addEventListener("touchmove", handleTouchMove);
        container.addEventListener("touchend", handleTouchEnd);

        const animate = () => {
            if (isMoving || isTouching) createTrailImage();
            removeOldImages();
            requestAnimationFrame(animate);
        };

        const animationId = requestAnimationFrame(animate);

        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
            container.removeEventListener("touchstart", handleTouchStart);
            container.removeEventListener("touchmove", handleTouchMove);
            container.removeEventListener("touchend", handleTouchEnd);
            cancelAnimationFrame(animationId);
            trail.forEach(item => item.element.remove());
        };
    }, []);

    return (
        <div className="relative w-screen h-screen overflow-hidden">
            {/* Header */}
            <header className="fixed top-0 left-0 w-full z-100 bg-transparent p-8">
                <div className="flex justify-between items-start w-full">
                    <div className="group block w-12 h-6 relative cursor-pointer">
                        <div className="relative w-full h-full">
                            <div className="absolute rounded-full transition-transform duration-300 w-[1.4rem] h-[1.4rem] bg-white top-1/2 left-0 -translate-y-1/2 group-hover:-translate-x-2" />
                            <div className="absolute rounded-full transition-transform duration-300 w-[1.4rem] h-[1.4rem] bg-white top-1/2 left-[0.8rem] -translate-y-1/2 mix-blend-exclusion group-hover:translate-x-2" />
                        </div>
                    </div>

                

                    <div className="text-right">
                        <ul className="list-none">
                            <li><a href="https://instagram.com/filipz__" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                            <li><a href="https://x.com/filipz" target="_blank" rel="noopener noreferrer">X / Twitter</a></li>
                            <li><a href="https://linkedin.com/in/filipzrnzevic" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                        </ul>
                        
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section ref={containerRef} className="relative w-screen h-screen flex justify-center items-center bg-linear-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] overflow-hidden m-0 p-0">
                {/* Text Columns */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-5 grid grid-cols-12 gap-4 w-screen px-8">
                    <div className="col-span-4 flex flex-col gap-5">
                        {['Silence', 'Intuition', 'Source', 'Awareness', 'Presence', 'Breath', 'Flow', 'Surrender', 'Process', 'Emergence', 'Channel', 'Receptivity', 'Simplicity', 'Clarity', 'Vulnerability'].map((word, i) => (
                            <span key={i} className="text-item text-lg font-bold tracking-tight opacity-0 translate-y-5 blur-sm transition-all duration-800" style={{ color: `hsl(0, 0%, ${23 + i * 3}%)` }}>{word}</span>
                        ))}
                    </div>
                    <div className="col-span-4 flex flex-col gap-5">
                        {['Listening', 'Frequency', 'Vibration', 'Resonance', 'Energy', 'Field', 'Dimension', 'Consciousness', 'Unity', 'Form', 'Function', 'Beauty', 'Harmony', 'Balance', 'Proportion'].map((word, i) => (
                            <span key={i} className="text-item text-lg font-bold tracking-tight opacity-0 translate-y-5 blur-sm transition-all duration-800" style={{ color: `hsl(0, 0%, ${23 + i * 3}%)` }}>{word}</span>
                        ))}
                    </div>
                    <div className="col-span-4 flex flex-col gap-5">
                        {['Rhythm', 'Texture', 'Beyond', 'Possibility', 'Potential', 'Transcendence', 'Evolution', 'Transformation', 'Awakening', 'Creation', 'Truth', 'Nature', 'Wonder', 'Mystery', 'Cosmos'].map((word, i) => (
                            <span key={i} className="text-item text-lg font-bold tracking-tight opacity-0 translate-y-5 blur-sm transition-all duration-800" style={{ color: `hsl(0, 0%, ${23 + i * 3}%)` }}>{word}</span>
                        ))}
                    </div>
                </div>

                {/* Rotated Text */}
                <div className="absolute right-12.5 top-0 h-screen z-5 flex flex-col justify-evenly items-center">
                    {['Inspiration', 'Discovery', 'Expression', 'Liberation', 'Manifestation'].map((word, i) => (
                        <span key={i} className="rotated-item text-[#888] text-xl font-bold tracking-tight rotate-90 whitespace-nowrap opacity-0 blur-sm transition-all duration-800">{word}</span>
                    ))}
                </div>

                {/* SVG Letters - FLAME */}
                <svg fill="none" height="9" viewBox="0 0 34 9" width="34" className="absolute w-screen h-auto pointer-events-none select-none z-13">
                    <g fill="#fff"><path d="m.585938.410156h5.595702v1.341794h-3.41016c-.18359 0-.33007.04688-.43945.14063-.10547.08984-.1582.21484-.1582.375 0 .16797.05273.30078.1582.39844.10938.09375.25586.14062.43945.14062h3.41016v1.34766h-3.35156c-.20313 0-.36328.05859-.48047.17578s-.17578.27734-.17578.48047v4.18945h-1.587892z" /></g>
                </svg>
                <svg fill="none" height="9" viewBox="0 0 34 9" width="34" className="absolute w-screen h-auto pointer-events-none select-none z-11">
                    <g fill="#fff"><path d="m6.96094.410156h1.58789v6.585934c0 .21094.05664.375.16992.49219.11719.11328.2793.16992.48633.16992h3.35152v1.3418h-5.59566z" /></g>
                </svg>
                <svg fill="none" height="9" viewBox="0 0 34 9" width="34" className="absolute w-screen h-auto pointer-events-none select-none z-13">
                    <g fill="#fff"><path d="m14.9941.410156h2.543l2.2793 8.589844h-1.6816l-.17-.65039c-.0117-.05078-.041-.11914-.0878-.20508-.043-.08594-.1192-.16601-.2286-.24023-.1093-.07813-.2519-.11719-.4277-.11719h-1.9922c-.25 0-.4277.06445-.5332.19336-.1055.125-.1758.24805-.2109.36914l-.1641.65039h-1.6113zm.1993 5.302734c-.0118.07031-.0176.13281-.0176.1875 0 .14844.043.27734.1289.38672.0859.10547.2422.1582.4687.1582h.9082c.2266 0 .3829-.05273.4688-.1582.0859-.10938.1289-.23828.1289-.38672 0-.05469-.0059-.11719-.0176-.1875l-.8789-3.82617c-.0078-.04297-.0254-.08008-.0527-.11133-.0235-.03125-.0586-.04687-.1055-.04687-.0859 0-.1367.05273-.1523.1582z" /></g>
                </svg>
                <svg fill="none" height="9" viewBox="0 0 34 9" width="34" className="absolute w-screen h-auto pointer-events-none select-none z-11">
                    <g fill="#fff"><path d="m20.4141.410156h1.5879l1.1367 1.271484c.0703.07813.1465.13867.2285.18164.082.03906.1621.0586.2402.0586.1602 0 .3164-.08008.4688-.24024l1.1426-1.271484h1.6054v8.589844h-1.582v-5.53125c0-.14453-.0371-.25781-.1113-.33984-.0704-.08594-.1621-.12891-.2754-.12891-.125 0-.252.07227-.3809.2168l-.8555.99609h-.0117l-.8496-.96094c-.1133-.13672-.2422-.20507-.3867-.20507-.1055 0-.1934.04101-.2637.12304-.0703.07813-.1054.18946-.1054.33399v5.49609h-1.5879z" /></g>
                </svg>
                <svg fill="none" height="9" viewBox="0 0 34 9" width="34" className="absolute w-screen h-auto pointer-events-none select-none z-13">
                    <g fill="#fff"><path d="m27.9961.410156h5.5957v1.341794h-3.4102c-.1836 0-.33.04688-.4394.14063-.1055.08984-.1582.21484-.1582.375 0 .16797.0527.30078.1582.39844.1094.09375.2558.14062.4394.14062h3.4102v1.34766h-3.3516c-.2031 0-.3632.05859-.4804.17578s-.1758.27734-.1758.48047v2.18554c0 .20313.0586.36524.1758.48633.1172.11719.2773.17578.4804.17578h3.3516v1.3418h-5.5957z" /></g>
                </svg>

                <div className="md:hidden absolute bottom-7.5 left-0 right-0 text-center text-white font-mono text-[10px] uppercase opacity-60 z-20">
                    Swipe your finger to see the magic unfold
                </div>
                <div className="hidden md:block absolute bottom-7.5 left-0 right-0 text-center text-white font-mono text-[10px] uppercase opacity-60 z-20">
                    Move your cursor to create dynamic trails | Click the nav to switch trail effects
                </div>
                <div ref={speedIndicatorRef} className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white font-mono text-[10px] uppercase opacity-0 transition-opacity duration-300 z-20" />
            </section>

            <style jsx>{`
        header a {
          position: relative;
          cursor: pointer;
          color: white;
          padding: 0;
          display: inline-block;
          z-index: 1;
          text-decoration: none;
          font-family: 'Courier New', monospace;
          font-size: 10px;
          text-transform: uppercase;
          opacity: 0.7;
          transition: color 0.3s ease;
        }
        header a::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 100%;
          background-color: white;
          z-index: -1;
          transition: width 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        header a:hover::after, header a.active::after {
          width: 100%;
        }
        header a:hover, header a.active {
          color: #222220;
          mix-blend-mode: difference;
          opacity: 1;
        }
        .trail-img {
          position: absolute;
          object-fit: cover;
          transform-origin: center;
          pointer-events: none;
          will-change: transform;
          z-index: 12;
        }
      `}</style>
        </div>
    );
};

export default Hero;
