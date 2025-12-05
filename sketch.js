// --- p5.js INSTANCE MODE SETUP ---
//-look up how to embedd external vectors to p5.js sketches
// look into L systems 
// animating procedural plant growth youtube video, figure how to bring in the good aspects of the other version of this

// revert back to hairlines, for the UI, stretch the canvases so that theyre full bleed or aka the very top of the browser, AND REMOVE BIG SCROLLING TITLE


// 1. SKETCH A: The Unrestricted/Majority Algorithm
const sketchA = function (p) {
    let growthFactor = 100; // Unrestricted Power

    p.setup = function () {
        // The canvas is created inside the specific HTML div: #canvas-a
        // We use p.select('#canvas-a').size to get the width/height
        const container = document.getElementById('canvas-a');
        p.createCanvas(container.clientWidth, container.clientHeight).parent('canvas-a');
        p.background(0);
    };

    p.draw = function () {
        // No auto-drawing, we'll only draw on user interaction (clicks)
    };

    p.windowResized = function () {
        const container = document.getElementById('canvas-a');
        p.resizeCanvas(container.clientWidth, container.clientHeight);
        p.background(0); // Clear and redraw on resize
    }

    p.mousePressed = function () {
        // Only run logic if the mouse is over THIS canvas
        if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height) {
            drawComplexShape(p, growthFactor);
        }
    };
};

// 2. SKETCH B: The Constrained/Minority Algorithm
const sketchB = function (p) {
    let growthFactor = 5; // Capped/Restricted Power

    p.setup = function () {
        const container = document.getElementById('canvas-b');
        p.createCanvas(container.clientWidth, container.clientHeight).parent('canvas-b');
        p.background(0);
    };

    p.draw = function () {
        // No auto-drawing
    };

    p.windowResized = function () {
        const container = document.getElementById('canvas-b');
        p.resizeCanvas(container.clientWidth, container.clientHeight);
        p.background(0);
    }

    p.mousePressed = function () {
        // Only run logic if the mouse is over THIS canvas
        if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height) {
            drawComplexShape(p, growthFactor);
        }
    };
};

// 3. CORE GENERATIVE FUNCTION (Will be detailed in the next step)
function drawComplexShape(p, factor) {
    // This is a placeholder, demonstrating that the 'factor' variable 
    // controls the visual complexity/scale for each sketch.

    p.fill(p.random(255), p.random(255), p.random(255), 150); // Random vibrant color
    p.noStroke();

    // Scale is directly controlled by the 'factor' (i.e., the funding level)
    let size = p.map(factor, 1, 100, 5, 50);

    // Density/Recursion is also controlled by 'factor'
    let numCircles = p.floor(p.map(factor, 1, 100, 1, 50));

    // Draw multiple elements (simulating the 'growth' of the business/network)
    for (let i = 0; i < numCircles; i++) {
        p.ellipse(p.mouseX + p.random(-factor / 2, factor / 2),
            p.mouseY + p.random(-factor / 2, factor / 2),
            size, size);
    }
}


// 4. Initialize the p5 instances
new p5(sketchA);
new p5(sketchB);

// --- END OF FILE ---