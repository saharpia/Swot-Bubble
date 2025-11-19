
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { Creation } from './CreationHistory';

export const DEFAULT_CREATION: Creation = {
  id: "11dd93ab-6c3f-4970-8354-4fe432b7f75a",
  name: "Black Minimalist Swot Analysis Graph.png",
  timestamp: new Date("2025-11-19T17:27:58.421Z"),
  originalImage: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABAAAAAMACAIAAAA12IJaAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAE4WlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSfvu78nIGlkPSdXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQnPz4KPHg6eG1wbWV0YSB4bWxuczp4PSdhZG9iZTpuczptZXRhLyc+CjxyZGY6UkRGIHhtbG5zOnJkZj0naHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyc+CgogPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9JycKICB4bWxuczpBdHRyaWI9J2h0dHA6Ly9ucy5hdHRyaWJ1dGlvbi5jb20vYWRzLzEuMC8nPgogIDxBdHRyaWI6QWRzPgogICA8cmRmOlNlcT4KICAgIDxyZGY6bGkgcmRmOnBhcnNlVHlwZT0nUmVzb3VyY2UnPgogICAgIDxBdHRyaWI6Q3JlYXRlZD4yMDI1LTExLTE5PC9BdHRyaWI6Q3JlYXRlZD4KICAgICA8QXR0cmliOkV4dElkPjM4NWEwNzk1LWM0MjgtNDM2NS05YzA2LTk3ZDY5YWU4YzFlODwvQXR0cmliOkV4dElkPgogICAgIDxBdHRyaWI6RmJJZD41MjUyNjU5MTQxNzk1ODA8L0F0dHJpYjpGYklkPgogICAgIDxBdHRyaWI6VG91Y2hUeXBlPjI8L0F0dHJpYjpUb3VjaFR5cGU+CiAgICA8L3JkZjpsaT4KICAgPC9yZGY6U2VxPgogIDwvQXR0cmliOkFkcz4KIDwvcmRmOkRlc2NyaXB0aW9uPgoKIDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PScnCiAgeG1sbnM6ZGM9J2h0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvJz4KICA8ZGM6dGl0bGU+CiAgIDxyZGY6QWx0PgogICAgPHJkZjpsaSB4bWw6bGFuZz0neC1kZWZhdWx0Jz5CbGFjayBNaW5pbWFsaXN0IFN3b3QgQW5hbHlzaXMgR3JhcGggLSAxPC9yZGY6bGk+CiAgIDwvcmRmOkFsdD4KICA8L2RjOnRpdGxlPgogPC9yZGY6RGVzY3JpcHRpb24+CgogPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9JycKICB4bWxuczpwZGY9J2h0dHA6Ly9ucy5hZG9iZS5jb20vcGRmLzEuMy8nPgogIDxwZGY6QXV0aG9yPnNhaGFycGlhMTwvcGRmOkF1dGhvcj4KIDwvcmRmOkRlc2NyaXB0aW9uPgoKIDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PScnCiAgeG1sbnM6eG1wPSdodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvJz4KICA8eG1wOkNyZWF0b3JUb29sPkNhbnZhIGRvYz1EQUc1S0pzcm5jNCB1c2VyPVVBRWxESFFUellFIGJyYW5kPU11bm5heSB0ZW1wbGF0ZT1CbGFjayBNaW5pbWFsaXN0IFN3b3QgQW5hbHlzaXMgR3JhcGg8L3htcDpDcmVhdG9yVG9vbD4KIDwvcmRmOkRlc2NyaXB0aW9uPgo8L3JkZjpSREY+CjwveDp4bXBtZXRhPgo8P3hwYWNrZXQgZW5kPSdyJz8+WWtMTwAAIABJREFU",
  html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Interactive SWOT: Edible Water Packaging</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;700&family=Rubik:wght@400;700&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Rubik', 'Heebo', sans-serif;
            background-color: #1a1a1a;
            color: #ffffff;
            overflow-x: hidden;
            margin: 0;
            height: 100vh;
            display: flex;
            flex-direction: column;
        }

        /* Background Bubbles Animation */
        .bg-bubble {
            position: absolute;
            bottom: -100px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            z-index: 0;
            animation: rise 15s infinite ease-in;
            pointer-events: none;
        }
        @keyframes rise {
            0% { bottom: -100px; transform: translateX(0); opacity: 0; }
            50% { opacity: 0.5; }
            100% { bottom: 120vh; transform: translateX(-50px); opacity: 0; }
        }

        /* Central Water Drop CSS */
        .water-drop {
            width: 280px;
            height: 280px;
            background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9) 0%, rgba(64, 164, 255, 0.4) 20%, rgba(0, 100, 255, 0.8) 100%);
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
            box-shadow: inset 10px 10px 30px rgba(255, 255, 255, 0.5), 
                        10px 20px 20px rgba(0, 0, 0, 0.3),
                        0 0 15px rgba(64, 164, 255, 0.5);
            position: relative;
            animation: wobble 6s ease-in-out infinite;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 10;
        }
        .water-drop:hover {
            transform: scale(1.05);
            box-shadow: inset 10px 10px 40px rgba(255, 255, 255, 0.6), 
                        10px 20px 30px rgba(0, 0, 0, 0.4),
                        0 0 25px rgba(64, 164, 255, 0.8);
        }
        .water-drop:active {
            transform: scale(0.95);
        }

        @keyframes wobble {
            0%, 100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
            33% { border-radius: 60% 40% 30% 70% / 60% 40% 60% 40%; }
            66% { border-radius: 50% 50% 20% 80% / 50% 50% 70% 30%; }
        }

        /* Quadrant Cards */
        .card {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            padding: 20px;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            opacity: 0.6;
            transform: scale(0.95);
            cursor: pointer;
            position: relative;
            overflow: hidden;
        }
        .card:hover, .card.active {
            opacity: 1;
            transform: scale(1);
            background: rgba(255, 255, 255, 0.1);
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
            z-index: 20;
        }
        .card.active {
            border-color: currentColor;
        }
        
        /* Specific Colors */
        .strength { color: #3b82f6; }
        .weakness { color: #f97316; }
        .opportunity { color: #22c55e; }
        .threat { color: #ef4444; }

        .card-icon {
            font-size: 2rem;
            margin-bottom: 0.5rem;
        }

        /* RTL Text Handling */
        .rtl-text {
            direction: rtl;
            text-align: right;
        }

        /* Layout Grid */
        .swot-grid {
            display: grid;
            grid-template-columns: 1fr 300px 1fr;
            grid-template-rows: 1fr 1fr;
            gap: 20px;
            max-width: 1200px;
            width: 100%;
            margin: auto;
            padding: 20px;
            flex-grow: 1;
            align-items: center;
        }

        /* Mobile Responsiveness */
        @media (max-width: 1024px) {
            .swot-grid {
                grid-template-columns: 1fr 1fr;
                grid-template-rows: auto auto auto;
            }
            .center-cell {
                grid-column: span 2;
                order: -1;
                display: flex;
                justify-content: center;
                margin-bottom: 20px;
            }
        }
        @media (max-width: 640px) {
            .swot-grid {
                grid-template-columns: 1fr;
                display: flex;
                flex-direction: column;
            }
            .water-drop {
                width: 200px;
                height: 200px;
            }
        }

        /* Letters inside the drop */
        .swot-letters {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            width: 60%;
            height: 60%;
        }
        .letter {
            font-size: 3rem;
            font-weight: 800;
            display: flex;
            justify-content: center;
            align-items: center;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
            transition: transform 0.2s;
            user-select: none;
        }
        .letter:hover {
            transform: scale(1.2);
        }

        /* Simulation Bar */
        .sim-bar-container {
            width: 100%;
            background: rgba(255,255,255,0.1);
            height: 8px;
            border-radius: 4px;
            margin-top: 10px;
            overflow: hidden;
        }
        .sim-bar {
            height: 100%;
            width: 0%;
            transition: width 1s ease-out;
        }
    </style>
</head>
<body>

    <!-- Background Animation -->
    <div id="bubbles-container"></div>

    <!-- Header -->
    <header class="p-6 flex justify-between items-center z-10 bg-black/20 backdrop-blur-sm">
        <div>
            <h1 class="text-2xl font-bold text-blue-300">HydroSWOT <span class="text-xs text-gray-400 font-normal ml-2">Interactive Analysis</span></h1>
            <p class="text-sm text-gray-400">Subject: Edible Water Packaging</p>
        </div>
        <button onclick="runSimulation()" class="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transition-transform active:scale-95">
            🧪 Run Viability Test
        </button>
    </header>

    <!-- Main Grid -->
    <main class="swot-grid z-10">
        
        <!-- STRENGTH (Top Left) -->
        <div class="card strength border-l-4 border-blue-500" id="card-s" onclick="highlight('s')">
            <div class="flex justify-between items-start">
                <h2 class="text-xl font-bold mb-2">STRENGTH</h2>
                <span class="card-icon">💪</span>
            </div>
            <div class="rtl-text text-gray-200 text-sm leading-relaxed">
                אריזה מהפכנית טבעית, אכילה ומתכלה ב-100% המטפלת במשבר הפלסטיק.
            </div>
            <div class="mt-4 text-xs text-blue-400 uppercase tracking-wider font-semibold">Impact: High</div>
            <div class="sim-bar-container"><div class="sim-bar bg-blue-500" style="width: 90%"></div></div>
        </div>

        <!-- WEAKNESS (Top Right) -->
        <div class="card weakness border-l-4 border-orange-500 lg:col-start-3" id="card-w" onclick="highlight('w')">
            <div class="flex justify-between items-start">
                <h2 class="text-xl font-bold mb-2">WEAKNESS</h2>
                <span class="card-icon">⚠️</span>
            </div>
            <div class="rtl-text text-gray-200 text-sm leading-relaxed">
                חיי מדף קצרים, קיבולת קטנה וחששות היגיינה הדורשים אריזה ראשונית/משנית להפצה המונית.
            </div>
            <div class="mt-4 text-xs text-orange-400 uppercase tracking-wider font-semibold">Risk: Moderate</div>
            <div class="sim-bar-container"><div class="sim-bar bg-orange-500" style="width: 65%"></div></div>
        </div>

        <!-- CENTER VISUAL -->
        <div class="center-cell flex flex-col items-center justify-center lg:row-span-2 lg:col-start-2 lg:row-start-1">
            <div class="water-drop" id="mainBubble" onclick="popBubble()">
                <div class="swot-letters">
                    <div class="letter text-blue-500" onmouseover="highlight('s')">S</div>
                    <div class="letter text-orange-500" onmouseover="highlight('w')">W</div>
                    <div class="letter text-green-500" onmouseover="highlight('o')">O</div>
                    <div class="letter text-red-500" onmouseover="highlight('t')">T</div>
                </div>
            </div>
            <div class="mt-6 text-center">
                <h3 class="text-lg font-semibold text-blue-200">Edible Water Pod</h3>
                <p class="text-xs text-gray-500">Click quadrants to analyze</p>
            </div>
            
            <!-- Simulation Result Area -->
            <div id="sim-result" class="mt-4 opacity-0 transition-opacity duration-500 bg-black/40 p-4 rounded-lg border border-blue-500/30 text-center w-full max-w-xs backdrop-blur-md">
                <div class="text-xs text-gray-400 uppercase">Market Viability Score</div>
                <div class="text-3xl font-bold text-white my-1" id="score-val">0%</div>
                <div class="text-xs text-blue-300" id="score-text">Analyzing...</div>
            </div>
        </div>

        <!-- OPPORTUNITY (Bottom Left) -->
        <div class="card opportunity border-l-4 border-green-500 lg:row-start-2" id="card-o" onclick="highlight('o')">
            <div class="flex justify-between items-start">
                <h2 class="text-xl font-bold mb-2">OPPORTUNITY</h2>
                <span class="card-icon">🌱</span>
            </div>
            <div class="rtl-text text-gray-200 text-sm leading-relaxed">
                ביקוש גלובלי גובר לחלופות בנות קיימא לפלסטיק חד-פעמי, במיוחד באירועים גדולים (מרתונים, פסטיבלים).
            </div>
            <div class="mt-4 text-xs text-green-400 uppercase tracking-wider font-semibold">Potential: Very High</div>
            <div class="sim-bar-container"><div class="sim-bar bg-green-500" style="width: 85%"></div></div>
        </div>

        <!-- THREAT (Bottom Right) -->
        <div class="card threat border-l-4 border-red-500 lg:col-start-3 lg:row-start-2" id="card-t" onclick="highlight('t')">
            <div class="flex justify-between items-start">
                <h2 class="text-xl font-bold mb-2">THREAT</h2>
                <span class="card-icon">🛡️</span>
            </div>
            <div class="rtl-text text-gray-200 text-sm leading-relaxed">
                תחרות חזקה מצד מותגי מים בבקבוקים מבוססים והמגמה העולה של בקבוקי מים רב-פעמיים.
            </div>
            <div class="mt-4 text-xs text-red-400 uppercase tracking-wider font-semibold">External Pressure: High</div>
            <div class="sim-bar-container"><div class="sim-bar bg-red-500" style="width: 75%"></div></div>
        </div>

    </main>

    <footer class="p-4 text-center text-xs text-gray-600 z-10">
        Analysis based on document by Sahar Piamenta • Generated by AI
    </footer>

    <script>
        // Generate Background Bubbles
        const bubbleContainer = document.getElementById('bubbles-container');
        for(let i=0; i<15; i++) {
            const b = document.createElement('div');
            b.classList.add('bg-bubble');
            const size = Math.random() * 60 + 20;
            b.style.width = \`\${size}px\`;
            b.style.height = \`\${size}px\`;
            b.style.left = \`\${Math.random() * 100}vw\`;
            b.style.animationDuration = \`\${Math.random() * 10 + 10}s\`;
            b.style.animationDelay = \`\${Math.random() * 5}s\`;
            bubbleContainer.appendChild(b);
        }

        // Highlight Functionality
        function highlight(type) {
            // Reset all
            document.querySelectorAll('.card').forEach(c => c.classList.remove('active', 'scale-105'));
            
            // Activate specific
            const card = document.getElementById(\`card-\${type}\`);
            if(card) {
                card.classList.add('active');
                // Small shake animation
                card.animate([
                    { transform: 'translateX(0)' },
                    { transform: 'translateX(-5px)' },
                    { transform: 'translateX(5px)' },
                    { transform: 'translateX(0)' }
                ], { duration: 300 });
            }
        }

        // Bubble Pop Interaction
        function popBubble() {
            const bubble = document.getElementById('mainBubble');
            
            // Pop animation
            bubble.style.transform = "scale(1.2)";
            bubble.style.opacity = "0";
            
            setTimeout(() => {
                bubble.style.transition = "none";
                bubble.style.transform = "scale(0)";
                
                setTimeout(() => {
                    bubble.style.transition = "all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
                    bubble.style.opacity = "1";
                    bubble.style.transform = "scale(1)";
                }, 100);
            }, 200);

            // Create splash particles (visual logic simplified)
            createSplash(bubble.getBoundingClientRect());
        }

        function createSplash(rect) {
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            for(let i=0; i<8; i++) {
                const p = document.createElement('div');
                p.style.position = 'fixed';
                p.style.width = '10px';
                p.style.height = '10px';
                p.style.background = 'rgba(64, 164, 255, 0.8)';
                p.style.borderRadius = '50%';
                p.style.left = centerX + 'px';
                p.style.top = centerY + 'px';
                p.style.pointerEvents = 'none';
                p.style.zIndex = '100';
                document.body.appendChild(p);

                const angle = (i / 8) * Math.PI * 2;
                const velocity = 100;
                
                const anim = p.animate([
                    { transform: \`translate(0,0) scale(1)\`, opacity: 1 },
                    { transform: \`translate(\${Math.cos(angle)*velocity}px, \${Math.sin(angle)*velocity}px) scale(0)\`, opacity: 0 }
                ], { duration: 500, easing: 'ease-out' });

                anim.onfinish = () => p.remove();
            }
        }

        // Simulation Logic
        function runSimulation() {
            const resultBox = document.getElementById('sim-result');
            const scoreVal = document.getElementById('score-val');
            const scoreText = document.getElementById('score-text');
            
            resultBox.classList.remove('opacity-0');
            scoreVal.innerText = "0%";
            scoreText.innerText = "Calculating Environmental Impact...";
            
            let score = 0;
            const targetScore = 78; // Arbitrary calculated score based on SWOT

            const interval = setInterval(() => {
                score += Math.floor(Math.random() * 5) + 1;
                if(score >= targetScore) {
                    score = targetScore;
                    clearInterval(interval);
                    scoreText.innerText = "High Potential / Niche Market";
                    scoreText.className = "text-xs text-green-400 font-bold";
                    
                    // Trigger confetti-like effect with bubbles
                    for(let i=0; i<5; i++) setTimeout(popBubble, i*200);
                }
                scoreVal.innerText = score + "%";
            }, 30);
        }
    </script>
</body>
</html>`
};
