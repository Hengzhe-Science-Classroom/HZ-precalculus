// === Chapter 7: Angles & the Unit Circle ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch07',
    number: 7,
    title: 'Angles & the Unit Circle',
    subtitle: 'Angles in standard position, radian measure, the unit circle, and reference angles',
    sections: [
        // ═══════════════════════════════════════════════════════════════
        // SECTION 1: Angles in Standard Position
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch07-sec01',
            title: 'Angles in Standard Position',
            content: `
<h2>7.1 Angles in Standard Position</h2>

<p class="section-roadmap"><em>In this section you will learn how angles are measured in the coordinate plane, what "standard position" means, and how to classify angles by quadrant.</em></p>

<div class="env-block definition">
<div class="env-title">Standard Position</div>
<div class="env-body">
<p>An angle is in <strong>standard position</strong> if:</p>
<ul>
<li>Its <strong>vertex</strong> is at the origin.</li>
<li>Its <strong>initial side</strong> lies along the positive \\(x\\)-axis.</li>
<li>Its <strong>terminal side</strong> is obtained by rotating from the initial side.</li>
</ul>
<p>Counterclockwise rotation gives <strong>positive</strong> angles; clockwise rotation gives <strong>negative</strong> angles.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 7.1.1</div>
<div class="env-body">
<p>An angle of \\(135^\\circ\\) in standard position has its terminal side in Quadrant II (between \\(90^\\circ\\) and \\(180^\\circ\\)).</p>
<p>An angle of \\(-45^\\circ\\) has its terminal side in Quadrant IV (clockwise rotation of \\(45^\\circ\\)).</p>
</div>
</div>

<h3>Coterminal Angles</h3>

<div class="env-block definition">
<div class="env-title">Coterminal Angles</div>
<div class="env-body">
<p>Two angles are <strong>coterminal</strong> if they share the same terminal side. Coterminal angles differ by multiples of \\(360^\\circ\\):</p>
\\[
\\theta \\text{ and } \\theta + 360^\\circ k \\quad (k \\text{ any integer}).
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 7.1.2</div>
<div class="env-body">
<p>Find a positive angle coterminal with \\(-210^\\circ\\).</p>
<p>\\(-210^\\circ + 360^\\circ = 150^\\circ\\). So \\(150^\\circ\\) is coterminal with \\(-210^\\circ\\).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-standard-pos"></div>
`,
            exercises: [
                {
                    question: 'In which quadrant does the terminal side of \\(250^\\circ\\) lie?',
                    hint: 'Quadrant III is between \\(180^\\circ\\) and \\(270^\\circ\\).',
                    solution: '\\(180^\\circ < 250^\\circ < 270^\\circ\\), so the terminal side is in <strong>Quadrant III</strong>.'
                },
                {
                    question: 'Find a positive angle coterminal with \\(-150^\\circ\\).',
                    hint: 'Add \\(360^\\circ\\) to a negative angle.',
                    solution: '\\(-150^\\circ + 360^\\circ = 210^\\circ\\).'
                },
                {
                    question: 'Find a negative angle coterminal with \\(400^\\circ\\).',
                    hint: 'Subtract \\(360^\\circ\\) until you get a negative angle.',
                    solution: '\\(400^\\circ - 360^\\circ = 40^\\circ\\) (still positive). \\(40^\\circ - 360^\\circ = -320^\\circ\\).'
                },
                {
                    question: 'Name three angles (one negative, two positive) coterminal with \\(60^\\circ\\).',
                    hint: 'Add or subtract multiples of \\(360^\\circ\\).',
                    solution: '\\(60^\\circ - 360^\\circ = -300^\\circ\\), \\(60^\\circ + 360^\\circ = 420^\\circ\\), \\(60^\\circ + 720^\\circ = 780^\\circ\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-standard-pos',
                    title: 'Angles in Standard Position',
                    description: 'Drag the slider to change the angle and see it drawn in standard position. The quadrant and coterminal angle are shown.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 80, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var angle = 45;

                        VizEngine.createSlider(controls, 'angle (degrees)', -360, 720, angle, 5, function(v) { angle = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var rad = angle * Math.PI / 180;
                            var r = 2.5;

                            // Draw arc for the angle
                            var cx = viz.width / 2, cy = viz.height / 2;
                            var arcR = 40;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            if (angle >= 0) {
                                ctx.arc(cx, cy, arcR, 0, -rad, true);
                            } else {
                                ctx.arc(cx, cy, arcR, 0, -rad, false);
                            }
                            ctx.stroke();

                            // Arrow on arc
                            var arrowAngle = -rad;
                            var ax = cx + arcR * Math.cos(arrowAngle);
                            var ay = cy + arcR * Math.sin(arrowAngle);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(ax, ay, 4, 0, Math.PI * 2); ctx.fill();

                            // Terminal side
                            var tx = r * Math.cos(rad), ty = r * Math.sin(rad);
                            viz.drawSegment(0, 0, tx, ty, viz.colors.blue, 2.5);

                            // Initial side
                            viz.drawSegment(0, 0, r, 0, viz.colors.text + '88', 1.5);

                            // Point on terminal side
                            viz.drawPoint(tx, ty, viz.colors.blue, '', 5);

                            // Labels
                            viz.drawText(angle + '\u00b0', 0.5, -0.3, viz.colors.orange, 14);

                            // Quadrant
                            var normAngle = ((angle % 360) + 360) % 360;
                            var quad = 'Quadrant I';
                            if (normAngle > 90 && normAngle <= 180) quad = 'Quadrant II';
                            else if (normAngle > 180 && normAngle <= 270) quad = 'Quadrant III';
                            else if (normAngle > 270 && normAngle < 360) quad = 'Quadrant IV';
                            if (normAngle === 0 || normAngle === 90 || normAngle === 180 || normAngle === 270) quad = 'On an axis';

                            var coterminal = normAngle;
                            if (angle !== normAngle) {
                                viz.screenText('Coterminal: ' + normAngle + '\u00b0', viz.width / 2, viz.height - 30, viz.colors.green, 13);
                            }
                            viz.screenText(quad, viz.width / 2, viz.height - 12, viz.colors.white, 13);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 2: Radian Measure
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch07-sec02',
            title: 'Radian Measure',
            content: `
<h2>7.2 Radian Measure</h2>

<p class="section-roadmap"><em>In this section you will learn an alternative way to measure angles using radians, and how to convert between degrees and radians.</em></p>

<div class="env-block definition">
<div class="env-title">Radian</div>
<div class="env-body">
<p>One <strong>radian</strong> is the measure of a central angle that subtends an arc equal in length to the radius of the circle.</p>
<p>Since the circumference of a unit circle is \\(2\\pi\\), a full revolution is \\(2\\pi\\) radians:</p>
\\[
360^\\circ = 2\\pi \\text{ rad}, \\qquad 180^\\circ = \\pi \\text{ rad}.
\\]
</div>
</div>

<h3>Conversion Formulas</h3>

<div class="env-block theorem">
<div class="env-title">Degrees to Radians and Back</div>
<div class="env-body">
\\[
\\text{radians} = \\text{degrees} \\times \\frac{\\pi}{180}, \\qquad \\text{degrees} = \\text{radians} \\times \\frac{180}{\\pi}.
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 7.2.1</div>
<div class="env-body">
<p>Convert \\(150^\\circ\\) to radians: \\(150 \\times \\frac{\\pi}{180} = \\frac{5\\pi}{6}\\).</p>
<p>Convert \\(\\frac{3\\pi}{4}\\) to degrees: \\(\\frac{3\\pi}{4} \\times \\frac{180}{\\pi} = 135^\\circ\\).</p>
</div>
</div>

<h3>Common Angles</h3>

<table class="env-table" style="margin:1em auto;">
<tr><th>Degrees</th><th>Radians</th></tr>
<tr><td>\\(0^\\circ\\)</td><td>\\(0\\)</td></tr>
<tr><td>\\(30^\\circ\\)</td><td>\\(\\pi/6\\)</td></tr>
<tr><td>\\(45^\\circ\\)</td><td>\\(\\pi/4\\)</td></tr>
<tr><td>\\(60^\\circ\\)</td><td>\\(\\pi/3\\)</td></tr>
<tr><td>\\(90^\\circ\\)</td><td>\\(\\pi/2\\)</td></tr>
<tr><td>\\(180^\\circ\\)</td><td>\\(\\pi\\)</td></tr>
<tr><td>\\(270^\\circ\\)</td><td>\\(3\\pi/2\\)</td></tr>
<tr><td>\\(360^\\circ\\)</td><td>\\(2\\pi\\)</td></tr>
</table>

<h3>Arc Length and Sector Area</h3>

<div class="env-block theorem">
<div class="env-title">Arc Length and Sector Area</div>
<div class="env-body">
<p>For a circle of radius \\(r\\) and central angle \\(\\theta\\) (in radians):</p>
\\[
s = r\\theta \\quad \\text{(arc length)}, \\qquad A = \\frac{1}{2}r^2\\theta \\quad \\text{(sector area)}.
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 7.2.2</div>
<div class="env-body">
<p>A circle has radius 10 cm. Find the arc length and sector area for a central angle of \\(\\pi/3\\).</p>
\\[
s = 10 \\cdot \\frac{\\pi}{3} = \\frac{10\\pi}{3} \\approx 10.47 \\text{ cm}, \\qquad A = \\frac{1}{2}(10)^2 \\cdot \\frac{\\pi}{3} = \\frac{50\\pi}{3} \\approx 52.36 \\text{ cm}^2.
\\]
</div>
</div>

<div class="viz-placeholder" data-viz="viz-radian-arc"></div>
`,
            exercises: [
                {
                    question: 'Convert \\(225^\\circ\\) to radians.',
                    hint: 'Multiply by \\(\\pi/180\\).',
                    solution: '\\(225 \\times \\frac{\\pi}{180} = \\frac{225\\pi}{180} = \\frac{5\\pi}{4}\\).'
                },
                {
                    question: 'Convert \\(\\frac{7\\pi}{6}\\) to degrees.',
                    hint: 'Multiply by \\(180/\\pi\\).',
                    solution: '\\(\\frac{7\\pi}{6} \\times \\frac{180}{\\pi} = \\frac{7 \\times 180}{6} = 210^\\circ\\).'
                },
                {
                    question: 'A circle has radius 8 m and a central angle of \\(2\\pi/3\\). Find the arc length.',
                    hint: 'Use \\(s = r\\theta\\).',
                    solution: '\\(s = 8 \\cdot \\frac{2\\pi}{3} = \\frac{16\\pi}{3} \\approx 16.76\\) m.'
                },
                {
                    question: 'Find the area of a sector with radius 5 inches and central angle \\(\\pi/4\\).',
                    hint: 'Use \\(A = \\frac{1}{2}r^2\\theta\\).',
                    solution: '\\(A = \\frac{1}{2}(5)^2 \\cdot \\frac{\\pi}{4} = \\frac{25\\pi}{8} \\approx 9.82\\) square inches.'
                }
            ],
            visualizations: [
                {
                    id: 'viz-radian-arc',
                    title: 'Radian Measure and Arc Length',
                    description: 'Drag the slider to change the central angle. The highlighted arc has length \\(s = r\\theta\\). When \\(\\theta = 1\\) rad, the arc length equals the radius.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 60, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var theta = 1.0, radius = 2;

                        VizEngine.createSlider(controls, '\u03b8 (radians)', 0.1, 6.28, theta, 0.05, function(v) { theta = v; draw(); });
                        VizEngine.createSlider(controls, 'radius r', 0.5, 3, radius, 0.25, function(v) { radius = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var cx = viz.width / 2, cy = viz.height / 2;
                            var scale = viz.scale;

                            // Circle
                            ctx.strokeStyle = viz.colors.text + '44';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.arc(cx, cy, radius * scale, 0, 2 * Math.PI);
                            ctx.stroke();

                            // Sector fill
                            ctx.fillStyle = viz.colors.blue + '22';
                            ctx.beginPath();
                            ctx.moveTo(cx, cy);
                            ctx.arc(cx, cy, radius * scale, 0, -theta, true);
                            ctx.closePath();
                            ctx.fill();

                            // Arc highlight
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 4;
                            ctx.beginPath();
                            ctx.arc(cx, cy, radius * scale, 0, -theta, true);
                            ctx.stroke();

                            // Radii
                            var ex = cx + radius * scale * Math.cos(-theta);
                            var ey = cy + radius * scale * Math.sin(-theta);
                            viz.drawSegment(0, 0, radius, 0, viz.colors.text + '88', 1.5);
                            viz.drawSegment(0, 0, radius * Math.cos(theta), radius * Math.sin(theta), viz.colors.blue, 2);

                            // Angle arc
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(cx, cy, 25, 0, -theta, true);
                            ctx.stroke();

                            // Labels
                            var arcLen = radius * theta;
                            var sectorArea = 0.5 * radius * radius * theta;
                            var deg = (theta * 180 / Math.PI).toFixed(1);

                            viz.screenText('\u03b8 = ' + theta.toFixed(2) + ' rad = ' + deg + '\u00b0', viz.width / 2, 20, viz.colors.green, 14);
                            viz.screenText('Arc length s = r\u03b8 = ' + radius.toFixed(2) + ' \u00d7 ' + theta.toFixed(2) + ' = ' + arcLen.toFixed(2), viz.width / 2, 40, viz.colors.orange, 13);
                            viz.screenText('Sector area A = \u00bdr\u00b2\u03b8 = ' + sectorArea.toFixed(2), viz.width / 2, 58, viz.colors.blue, 13);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 3: The Unit Circle
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch07-sec03',
            title: 'The Unit Circle',
            content: `
<h2>7.3 The Unit Circle</h2>

<p class="section-roadmap"><em>In this section you will discover the unit circle, see how every point on it defines sine and cosine, and learn the key coordinates.</em></p>

<div class="env-block definition">
<div class="env-title">The Unit Circle</div>
<div class="env-body">
<p>The <strong>unit circle</strong> is the circle of radius 1 centered at the origin:</p>
\\[
x^2 + y^2 = 1.
\\]
<p>For any angle \\(\\theta\\) in standard position, the terminal side intersects the unit circle at the point</p>
\\[
(\\cos\\theta,\\; \\sin\\theta).
\\]
<p>This is the <em>definition</em> of sine and cosine for all real numbers \\(\\theta\\).</p>
</div>
</div>

<h3>Key Coordinates</h3>

<p>From geometry (30-60-90 and 45-45-90 triangles), we know the coordinates at special angles:</p>

<table class="env-table" style="margin:1em auto;">
<tr><th>\\(\\theta\\)</th><th>\\(\\cos\\theta\\)</th><th>\\(\\sin\\theta\\)</th></tr>
<tr><td>\\(0\\)</td><td>\\(1\\)</td><td>\\(0\\)</td></tr>
<tr><td>\\(\\pi/6\\)</td><td>\\(\\sqrt{3}/2\\)</td><td>\\(1/2\\)</td></tr>
<tr><td>\\(\\pi/4\\)</td><td>\\(\\sqrt{2}/2\\)</td><td>\\(\\sqrt{2}/2\\)</td></tr>
<tr><td>\\(\\pi/3\\)</td><td>\\(1/2\\)</td><td>\\(\\sqrt{3}/2\\)</td></tr>
<tr><td>\\(\\pi/2\\)</td><td>\\(0\\)</td><td>\\(1\\)</td></tr>
</table>

<p>Using symmetry, these extend to all four quadrants. Remember: in Quadrant I both coordinates are positive; in QII \\(x < 0, y > 0\\); in QIII both negative; in QIV \\(x > 0, y < 0\\).</p>

<div class="env-block example">
<div class="env-title">Example 7.3.1</div>
<div class="env-body">
<p>Find \\(\\cos(5\\pi/6)\\) and \\(\\sin(5\\pi/6)\\).</p>
<p>\\(5\\pi/6\\) is in QII with reference angle \\(\\pi/6\\). So \\(\\cos(5\\pi/6) = -\\frac{\\sqrt{3}}{2}\\) and \\(\\sin(5\\pi/6) = \\frac{1}{2}\\).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-unit-circle-static"></div>

<div class="viz-placeholder" data-viz="viz-unit-circle-animated"></div>
`,
            exercises: [
                {
                    question: 'Find the exact values of \\(\\cos(2\\pi/3)\\) and \\(\\sin(2\\pi/3)\\).',
                    hint: '\\(2\\pi/3\\) is in QII. The reference angle is \\(\\pi/3\\).',
                    solution: '\\(\\cos(2\\pi/3) = -\\frac{1}{2}\\), \\(\\sin(2\\pi/3) = \\frac{\\sqrt{3}}{2}\\).'
                },
                {
                    question: 'Find \\(\\cos(7\\pi/4)\\) and \\(\\sin(7\\pi/4)\\).',
                    hint: '\\(7\\pi/4\\) is in QIV. The reference angle is \\(\\pi/4\\).',
                    solution: '\\(\\cos(7\\pi/4) = \\frac{\\sqrt{2}}{2}\\), \\(\\sin(7\\pi/4) = -\\frac{\\sqrt{2}}{2}\\).'
                },
                {
                    question: 'If \\(\\cos\\theta = -\\frac{1}{2}\\) and \\(\\sin\\theta > 0\\), find \\(\\theta\\) in \\([0, 2\\pi)\\).',
                    hint: 'Cosine is negative and sine is positive in QII.',
                    solution: 'Reference angle: \\(\\pi/3\\). In QII: \\(\\theta = \\pi - \\pi/3 = \\frac{2\\pi}{3}\\).'
                },
                {
                    question: 'Verify that \\(\\cos^2(\\pi/4) + \\sin^2(\\pi/4) = 1\\).',
                    hint: 'Both \\(\\cos(\\pi/4)\\) and \\(\\sin(\\pi/4)\\) equal \\(\\sqrt{2}/2\\).',
                    solution: '\\((\\sqrt{2}/2)^2 + (\\sqrt{2}/2)^2 = \\frac{1}{2} + \\frac{1}{2} = 1\\). \\(\\checkmark\\)'
                }
            ],
            visualizations: [
                {
                    id: 'viz-unit-circle-static',
                    title: 'The Unit Circle with Special Angles',
                    description: 'Drag the slider to pick an angle. The point on the unit circle shows the coordinates \\((\\cos\\theta, \\sin\\theta)\\). Dashed lines project to the axes.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 120, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var angleDeg = 45;

                        VizEngine.createSlider(controls, 'angle (degrees)', 0, 360, angleDeg, 5, function(v) { angleDeg = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Unit circle
                            viz.drawCircle(0, 0, 1, viz.colors.text + '44', 1.5);

                            var rad = angleDeg * Math.PI / 180;
                            var cosV = Math.cos(rad), sinV = Math.sin(rad);

                            // Projections
                            viz.drawSegment(cosV, 0, cosV, sinV, viz.colors.red + '88', 1.5, true);
                            viz.drawSegment(0, sinV, cosV, sinV, viz.colors.blue + '88', 1.5, true);

                            // Radius
                            viz.drawSegment(0, 0, cosV, sinV, viz.colors.orange, 2);

                            // Point
                            viz.drawPoint(cosV, sinV, viz.colors.green, '', 6);

                            // Axis projections as points
                            viz.drawPoint(cosV, 0, viz.colors.red, '', 4);
                            viz.drawPoint(0, sinV, viz.colors.blue, '', 4);

                            // Labels
                            viz.drawText('cos = ' + cosV.toFixed(3), cosV, -0.12, viz.colors.red, 11);
                            viz.drawText('sin = ' + sinV.toFixed(3), -0.05, sinV + 0.08, viz.colors.blue, 11, 'right');

                            viz.screenText('(' + cosV.toFixed(3) + ', ' + sinV.toFixed(3) + ')', viz.width / 2, viz.height - 12, viz.colors.green, 13);
                            viz.screenText('\u03b8 = ' + angleDeg + '\u00b0 = ' + (rad / Math.PI).toFixed(3) + '\u03c0 rad', viz.width / 2, 16, viz.colors.orange, 13);

                            // Special angle markers
                            var specials = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
                            for (var i = 0; i < specials.length; i++) {
                                var srad = specials[i] * Math.PI / 180;
                                var sx = Math.cos(srad), sy = Math.sin(srad);
                                ctx.fillStyle = viz.colors.text + '55';
                                var pt = viz.toScreen(sx, sy);
                                ctx.beginPath(); ctx.arc(pt[0], pt[1], 3, 0, Math.PI * 2); ctx.fill();
                            }
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-unit-circle-animated',
                    title: 'Animated Unit Circle: Sine & Cosine Waves',
                    description: 'Watch a point travel around the unit circle. Its \\(y\\)-coordinate traces the sine wave, and its \\(x\\)-coordinate traces the cosine wave.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 60, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var speed = 1.0;
                        var running = true;
                        var t = 0;

                        VizEngine.createSlider(controls, 'speed', 0.2, 3, speed, 0.1, function(v) { speed = v; });
                        VizEngine.createButton(controls, 'Play / Pause', function() { running = !running; });

                        function frame() {
                            if (running) t += speed * 0.02;
                            if (t > 2 * Math.PI) t -= 2 * Math.PI;

                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var circCx = W * 0.3, circCy = H * 0.5;
                            var circR = Math.min(W * 0.2, H * 0.35);

                            // Draw unit circle
                            ctx.strokeStyle = viz.colors.text + '44';
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.arc(circCx, circCy, circR, 0, 2 * Math.PI);
                            ctx.stroke();

                            // Axes for circle
                            ctx.strokeStyle = viz.colors.axis + '66'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(circCx - circR - 10, circCy); ctx.lineTo(circCx + circR + 10, circCy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(circCx, circCy - circR - 10); ctx.lineTo(circCx, circCy + circR + 10); ctx.stroke();

                            var cosV = Math.cos(t), sinV = Math.sin(t);
                            var px = circCx + cosV * circR;
                            var py = circCy - sinV * circR;

                            // Radius line
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(circCx, circCy); ctx.lineTo(px, py); ctx.stroke();

                            // Projections
                            ctx.strokeStyle = viz.colors.red + '88'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, circCy); ctx.stroke(); // vertical
                            ctx.strokeStyle = viz.colors.blue + '88';
                            ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(circCx, py); ctx.stroke(); // horizontal
                            ctx.setLineDash([]);

                            // Point on circle
                            ctx.fillStyle = viz.colors.green;
                            ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();

                            // --- Sine wave on the right ---
                            var waveLeft = W * 0.55, waveRight = W - 20;
                            var waveW = waveRight - waveLeft;
                            var waveCy = circCy;

                            // Wave axis
                            ctx.strokeStyle = viz.colors.axis + '44'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(waveLeft, waveCy); ctx.lineTo(waveRight, waveCy); ctx.stroke();

                            // Sine wave
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var ang = (i / 200) * 2 * Math.PI;
                                var wx = waveLeft + (i / 200) * waveW;
                                var wy = waveCy - Math.sin(ang) * circR;
                                i === 0 ? ctx.moveTo(wx, wy) : ctx.lineTo(wx, wy);
                            }
                            ctx.stroke();

                            // Cosine wave (lighter)
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var j = 0; j <= 200; j++) {
                                var ang2 = (j / 200) * 2 * Math.PI;
                                var wx2 = waveLeft + (j / 200) * waveW;
                                var wy2 = waveCy - Math.cos(ang2) * circR;
                                j === 0 ? ctx.moveTo(wx2, wy2) : ctx.lineTo(wx2, wy2);
                            }
                            ctx.stroke();

                            // Current position on wave
                            var tFrac = t / (2 * Math.PI);
                            var dotX = waveLeft + tFrac * waveW;
                            var dotYsin = waveCy - sinV * circR;
                            var dotYcos = waveCy - cosV * circR;

                            // Connection lines
                            ctx.strokeStyle = viz.colors.blue + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(dotX, dotYsin); ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.arc(dotX, dotYsin, 5, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath(); ctx.arc(dotX, dotYcos, 4, 0, Math.PI * 2); ctx.fill();

                            // Labels
                            var deg = (t * 180 / Math.PI).toFixed(0);
                            viz.screenText('\u03b8 = ' + deg + '\u00b0', circCx, 18, viz.colors.orange, 14);
                            viz.screenText('sin\u03b8 = ' + sinV.toFixed(3), circCx - 40, H - 12, viz.colors.blue, 12);
                            viz.screenText('cos\u03b8 = ' + cosV.toFixed(3), circCx + 40, H - 12, viz.colors.red, 12);
                            viz.screenText('sin (blue)   cos (red)', waveLeft + waveW / 2, 18, viz.colors.text, 11);
                        }

                        viz.animate(frame);
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 4: Reference Angles
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch07-sec04',
            title: 'Reference Angles',
            content: `
<h2>7.4 Reference Angles</h2>

<p class="section-roadmap"><em>In this section you will learn to find reference angles, which reduce trig evaluations in any quadrant to Quadrant I computations.</em></p>

<div class="env-block definition">
<div class="env-title">Reference Angle</div>
<div class="env-body">
<p>The <strong>reference angle</strong> \\(\\theta'\\) for an angle \\(\\theta\\) in standard position is the acute angle between the terminal side and the \\(x\\)-axis.</p>
<ul>
<li>Quadrant I: \\(\\theta' = \\theta\\)</li>
<li>Quadrant II: \\(\\theta' = \\pi - \\theta\\) (or \\(180^\\circ - \\theta\\))</li>
<li>Quadrant III: \\(\\theta' = \\theta - \\pi\\) (or \\(\\theta - 180^\\circ\\))</li>
<li>Quadrant IV: \\(\\theta' = 2\\pi - \\theta\\) (or \\(360^\\circ - \\theta\\))</li>
</ul>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 7.4.1</div>
<div class="env-body">
<p>Find the reference angle for \\(\\theta = 240^\\circ\\).</p>
<p>\\(240^\\circ\\) is in QIII, so \\(\\theta' = 240^\\circ - 180^\\circ = 60^\\circ\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 7.4.2</div>
<div class="env-body">
<p>Evaluate \\(\\sin(5\\pi/3)\\) using reference angles.</p>
<p>\\(5\\pi/3\\) is in QIV. Reference angle: \\(2\\pi - 5\\pi/3 = \\pi/3\\).</p>
<p>Sine is negative in QIV, so \\(\\sin(5\\pi/3) = -\\sin(\\pi/3) = -\\frac{\\sqrt{3}}{2}\\).</p>
</div>
</div>

<h3>Using Reference Angles: The Method</h3>

<ol>
<li>Find the reference angle \\(\\theta'\\).</li>
<li>Evaluate the trig function at \\(\\theta'\\) (a QI angle).</li>
<li>Attach the appropriate sign based on the quadrant (use ASTC: All, Sine, Tangent, Cosine).</li>
</ol>

<div class="env-block remark">
<div class="env-title">ASTC Mnemonic</div>
<div class="env-body">
<p><strong>A</strong>ll trig functions are positive in QI; only <strong>S</strong>ine in QII; only <strong>T</strong>angent in QIII; only <strong>C</strong>osine in QIV.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-ref-angle"></div>

<div class="viz-placeholder" data-viz="viz-astc"></div>
`,
            exercises: [
                {
                    question: 'Find the reference angle for \\(315^\\circ\\).',
                    hint: '\\(315^\\circ\\) is in QIV.',
                    solution: '\\(\\theta\\prime = 360^\\circ - 315^\\circ = 45^\\circ\\).'
                },
                {
                    question: 'Find the reference angle for \\(\\frac{5\\pi}{4}\\).',
                    hint: '\\(5\\pi/4\\) is in QIII.',
                    solution: '\\(\\theta\\prime = \\frac{5\\pi}{4} - \\pi = \\frac{\\pi}{4}\\).'
                },
                {
                    question: 'Evaluate \\(\\cos(150^\\circ)\\) using reference angles.',
                    hint: '\\(150^\\circ\\) is in QII. Reference angle is \\(30^\\circ\\). Cosine is negative in QII.',
                    solution: '\\(\\cos(150^\\circ) = -\\cos(30^\\circ) = -\\frac{\\sqrt{3}}{2}\\).'
                },
                {
                    question: 'Evaluate \\(\\tan(4\\pi/3)\\) using reference angles.',
                    hint: '\\(4\\pi/3\\) is in QIII. Reference angle is \\(\\pi/3\\). Tangent is positive in QIII.',
                    solution: '\\(\\tan(4\\pi/3) = +\\tan(\\pi/3) = \\sqrt{3}\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-ref-angle',
                    title: 'Reference Angle Finder',
                    description: 'Drag the slider to choose any angle. The reference angle (acute angle to the \\(x\\)-axis) is highlighted in green.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 100, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var angleDeg = 135;

                        VizEngine.createSlider(controls, 'angle (degrees)', 0, 360, angleDeg, 5, function(v) { angleDeg = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            viz.drawCircle(0, 0, 1, viz.colors.text + '33', 1);

                            var rad = angleDeg * Math.PI / 180;
                            var cosV = Math.cos(rad), sinV = Math.sin(rad);

                            // Terminal side
                            viz.drawSegment(0, 0, 1.3 * cosV, 1.3 * sinV, viz.colors.blue, 2);

                            // Reference angle calculation
                            var norm = ((angleDeg % 360) + 360) % 360;
                            var refDeg = 0;
                            var refStart = 0;
                            if (norm <= 90) {
                                refDeg = norm; refStart = 0;
                            } else if (norm <= 180) {
                                refDeg = 180 - norm; refStart = Math.PI;
                            } else if (norm <= 270) {
                                refDeg = norm - 180; refStart = Math.PI;
                            } else {
                                refDeg = 360 - norm; refStart = 0;
                            }

                            // Draw reference angle arc
                            var refRad = refDeg * Math.PI / 180;
                            var arcR = 35;
                            var cx = viz.width / 2, cy = viz.height / 2;
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            if (norm <= 90) {
                                ctx.arc(cx, cy, arcR, 0, -rad, true);
                            } else if (norm <= 180) {
                                ctx.arc(cx, cy, arcR, -Math.PI, -rad, false);
                            } else if (norm <= 270) {
                                ctx.arc(cx, cy, arcR, -Math.PI, -rad, true);
                            } else {
                                ctx.arc(cx, cy, arcR, 0, -rad, false);
                            }
                            ctx.stroke();

                            // Draw angle arc (full angle from positive x-axis)
                            ctx.strokeStyle = viz.colors.orange + '66';
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.arc(cx, cy, arcR + 12, 0, -rad, true);
                            ctx.stroke();

                            // Point
                            viz.drawPoint(cosV, sinV, viz.colors.blue, '', 5);

                            // X-axis segment for reference
                            if (norm > 90 && norm <= 270) {
                                viz.drawSegment(0, 0, -1.3, 0, viz.colors.text + '55', 1, true);
                            }

                            viz.screenText('\u03b8 = ' + angleDeg + '\u00b0', viz.width / 2, 16, viz.colors.orange, 14);
                            viz.screenText('Reference angle: ' + refDeg + '\u00b0', viz.width / 2, viz.height - 12, viz.colors.green, 14);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-astc',
                    title: 'ASTC: Signs of Trig Functions by Quadrant',
                    description: 'This diagram shows which trig functions are positive in each quadrant. Pick a function to see its sign pattern.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 100, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var selectedFn = 'sin';

                        VizEngine.createSelect(controls, 'function', ['sin', 'cos', 'tan'], function(v) { selectedFn = v; draw(); });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var cx = W / 2, cy = H / 2;
                            var r = Math.min(W, H) * 0.35;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(cx - r - 20, cy); ctx.lineTo(cx + r + 20, cy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(cx, cy - r - 20); ctx.lineTo(cx, cy + r + 20); ctx.stroke();

                            // Circle
                            ctx.strokeStyle = viz.colors.text + '44'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.stroke();

                            var signs = {
                                sin: ['+', '+', '-', '-'],
                                cos: ['+', '-', '-', '+'],
                                tan: ['+', '-', '+', '-']
                            };
                            var labels = ['QI', 'QII', 'QIII', 'QIV'];
                            var astcLabels = ['All +', 'Sin +', 'Tan +', 'Cos +'];
                            var positions = [
                                [cx + r * 0.5, cy - r * 0.5],
                                [cx - r * 0.5, cy - r * 0.5],
                                [cx - r * 0.5, cy + r * 0.5],
                                [cx + r * 0.5, cy + r * 0.5]
                            ];

                            var fnSigns = signs[selectedFn];
                            for (var i = 0; i < 4; i++) {
                                var isPos = fnSigns[i] === '+';
                                var color = isPos ? viz.colors.green : viz.colors.red;

                                // Shade quadrant
                                ctx.fillStyle = color + '18';
                                ctx.beginPath();
                                ctx.moveTo(cx, cy);
                                ctx.arc(cx, cy, r, -i * Math.PI / 2, -(i + 1) * Math.PI / 2, true);
                                ctx.closePath();
                                ctx.fill();

                                viz.screenText(labels[i], positions[i][0], positions[i][1] - 18, viz.colors.text, 12);
                                viz.screenText(astcLabels[i], positions[i][0], positions[i][1], viz.colors.text + 'aa', 10);
                                viz.screenText(selectedFn + ': ' + fnSigns[i], positions[i][0], positions[i][1] + 18, color, 16);
                            }

                            viz.screenText('Signs of ' + selectedFn + '(\u03b8) by quadrant', cx, 16, viz.colors.white, 14);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        }
    ]
});
