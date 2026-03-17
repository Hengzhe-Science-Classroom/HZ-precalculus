// === Chapter 10: Inverse Trig & Equations ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch10',
    number: 10,
    title: 'Inverse Trig & Equations',
    subtitle: 'Inverse trigonometric functions, solving trigonometric equations, and applications',
    sections: [
        // ═══════════════════════════════════════════════════════════════
        // SECTION 1: Inverse Trigonometric Functions
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch10-sec01',
            title: 'Inverse Trigonometric Functions',
            content: `
<h2>10.1 Inverse Trigonometric Functions</h2>

<p class="section-roadmap"><em>In this section you will learn how to "undo" the trig functions. Since trig functions are periodic and not one-to-one, we must restrict their domains to define proper inverses.</em></p>

<div class="env-block intuition">
<strong>Why Restrict the Domain?</strong>
The equation \\(\\sin x = 0.5\\) has infinitely many solutions: \\(x = \\pi/6, 5\\pi/6, \\pi/6 + 2\\pi, \\ldots\\) To get a unique answer, we restrict sine to \\([-\\pi/2, \\pi/2]\\) where it is one-to-one, and define \\(\\arcsin(0.5) = \\pi/6\\).
</div>

<div class="env-block definition">
<div class="env-title">The Three Main Inverse Trig Functions</div>
<div class="env-body">
<table class="env-table" style="margin:1em auto;">
<tr><th>Function</th><th>Domain</th><th>Range</th></tr>
<tr><td>\\(y = \\arcsin(x) = \\sin^{-1}(x)\\)</td><td>\\([-1, 1]\\)</td><td>\\([-\\pi/2, \\pi/2]\\)</td></tr>
<tr><td>\\(y = \\arccos(x) = \\cos^{-1}(x)\\)</td><td>\\([-1, 1]\\)</td><td>\\([0, \\pi]\\)</td></tr>
<tr><td>\\(y = \\arctan(x) = \\tan^{-1}(x)\\)</td><td>\\((-\\infty, \\infty)\\)</td><td>\\((-\\pi/2, \\pi/2)\\)</td></tr>
</table>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 10.1.1</div>
<div class="env-body">
<p>Find the exact value of \\(\\arcsin(\\sqrt{3}/2)\\).</p>
<p>We need \\(\\theta \\in [-\\pi/2, \\pi/2]\\) such that \\(\\sin\\theta = \\sqrt{3}/2\\). Answer: \\(\\theta = \\pi/3\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 10.1.2</div>
<div class="env-body">
<p>Find \\(\\arccos(-1/2)\\).</p>
<p>We need \\(\\theta \\in [0, \\pi]\\) such that \\(\\cos\\theta = -1/2\\). Answer: \\(\\theta = 2\\pi/3\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 10.1.3 (Composition)</div>
<div class="env-body">
<p>Find \\(\\sin(\\arccos(3/5))\\).</p>
<p>Let \\(\\theta = \\arccos(3/5)\\), so \\(\\cos\\theta = 3/5\\) with \\(\\theta \\in [0, \\pi]\\).</p>
<p>Then \\(\\sin\\theta = \\sqrt{1 - 9/25} = 4/5\\) (positive since \\(\\theta \\in [0, \\pi]\\)).</p>
</div>
</div>

<h3>Cancellation Properties</h3>

<div class="env-block theorem">
<div class="env-title">Composing Trig and Inverse Trig</div>
<div class="env-body">
<p><strong>Inner inverse:</strong> For values in the restricted domain:</p>
\\[
\\sin(\\arcsin x) = x \\quad \\text{for } x \\in [-1,1]
\\]
\\[
\\cos(\\arccos x) = x \\quad \\text{for } x \\in [-1,1]
\\]
\\[
\\tan(\\arctan x) = x \\quad \\text{for all } x
\\]

<p><strong>Outer inverse:</strong> Works only when the angle is in the restricted range:</p>
\\[
\\arcsin(\\sin\\theta) = \\theta \\quad \\text{only if } \\theta \\in [-\\pi/2, \\pi/2]
\\]
\\[
\\arccos(\\cos\\theta) = \\theta \\quad \\text{only if } \\theta \\in [0, \\pi]
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 10.1.4</div>
<div class="env-body">
<p>Evaluate \\(\\arcsin(\\sin(7\\pi/6))\\).</p>
<p>\\(\\sin(7\\pi/6) = -1/2\\). Then \\(\\arcsin(-1/2) = -\\pi/6\\).</p>
<p>Note: \\(-\\pi/6 \\neq 7\\pi/6\\), because \\(7\\pi/6\\) is outside the range \\([-\\pi/2, \\pi/2]\\).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-inverse-trig"></div>

<div class="viz-placeholder" data-viz="viz-composition"></div>
`,
            exercises: [
                {
                    question: 'Find the exact value of \\(\\arctan(1)\\).',
                    hint: 'What angle in \\((-\\pi/2, \\pi/2)\\) has tangent equal to 1?',
                    solution: '\\(\\arctan(1) = \\pi/4\\), since \\(\\tan(\\pi/4) = 1\\).'
                },
                {
                    question: 'Find \\(\\arcsin(-\\sqrt{2}/2)\\).',
                    hint: 'What angle in \\([-\\pi/2, \\pi/2]\\) has sine equal to \\(-\\sqrt{2}/2\\)?',
                    solution: '\\(\\arcsin(-\\sqrt{2}/2) = -\\pi/4\\).'
                },
                {
                    question: 'Evaluate \\(\\cos(\\arctan(4/3))\\).',
                    hint: 'Let \\(\\theta = \\arctan(4/3)\\). Draw a right triangle with opposite = 4, adjacent = 3.',
                    solution: 'Hypotenuse = \\(\\sqrt{9+16} = 5\\). So \\(\\cos\\theta = 3/5\\).'
                },
                {
                    question: 'True or false: \\(\\arcsin(\\sin(5\\pi/6)) = 5\\pi/6\\).',
                    hint: 'Is \\(5\\pi/6\\) in the range \\([-\\pi/2, \\pi/2]\\) of arcsin?',
                    solution: 'False. \\(\\sin(5\\pi/6) = 1/2\\), and \\(\\arcsin(1/2) = \\pi/6\\), not \\(5\\pi/6\\).'
                },
                {
                    question: 'Find all values of \\(x\\) in \\([0, 2\\pi)\\) such that \\(\\sin x = \\sin(\\pi/5)\\).',
                    hint: 'Sine is positive in QI and QII.',
                    solution: '\\(x = \\pi/5\\) (QI) and \\(x = \\pi - \\pi/5 = 4\\pi/5\\) (QII).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-inverse-trig',
                    title: 'Inverse Trig Functions',
                    description: 'Select a function to see its graph. The inverse reflects the restricted portion of the original function across \\(y = x\\).',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 50, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var fnChoice = 'arcsin';

                        VizEngine.createSelect(controls, 'function', ['arcsin', 'arccos', 'arctan'], function(v) { fnChoice = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // y = x line
                            ctx.strokeStyle = viz.colors.text + '22'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            viz.drawSegment(-5, -5, 5, 5, viz.colors.text + '22', 1);
                            ctx.setLineDash([]);

                            if (fnChoice === 'arcsin') {
                                // Restricted sin on [-pi/2, pi/2]
                                viz.drawFunction(function(x) { return Math.sin(x); }, -Math.PI/2, Math.PI/2, viz.colors.blue + '88', 2);
                                // arcsin
                                viz.drawFunction(function(x) { return Math.asin(x); }, -1, 1, viz.colors.orange, 2.5);
                                viz.drawText('y = arcsin(x)', 0.5, 1.2, viz.colors.orange, 12);
                                viz.drawText('y = sin(x)', -1, -0.5, viz.colors.blue, 11);
                                viz.screenText('Domain: [-1, 1]   Range: [-\u03c0/2, \u03c0/2]', viz.width / 2, viz.height - 12, viz.colors.orange, 12);
                            } else if (fnChoice === 'arccos') {
                                viz.drawFunction(function(x) { return Math.cos(x); }, 0, Math.PI, viz.colors.blue + '88', 2);
                                viz.drawFunction(function(x) { return Math.acos(x); }, -1, 1, viz.colors.teal, 2.5);
                                viz.drawText('y = arccos(x)', -0.5, 2.5, viz.colors.teal, 12);
                                viz.drawText('y = cos(x)', 1.5, -0.5, viz.colors.blue, 11);
                                viz.screenText('Domain: [-1, 1]   Range: [0, \u03c0]', viz.width / 2, viz.height - 12, viz.colors.teal, 12);
                            } else {
                                viz.drawFunction(function(x) { return Math.tan(x); }, -Math.PI/2 + 0.05, Math.PI/2 - 0.05, viz.colors.blue + '88', 2);
                                viz.drawFunction(function(x) { return Math.atan(x); }, -8, 8, viz.colors.purple, 2.5);
                                // Horizontal asymptotes
                                viz.drawSegment(-8, Math.PI/2, 8, Math.PI/2, viz.colors.red + '44', 1, true);
                                viz.drawSegment(-8, -Math.PI/2, 8, -Math.PI/2, viz.colors.red + '44', 1, true);
                                viz.drawText('y = arctan(x)', 3, 1.2, viz.colors.purple, 12);
                                viz.screenText('Domain: (-\u221e, \u221e)   Range: (-\u03c0/2, \u03c0/2)', viz.width / 2, viz.height - 12, viz.colors.purple, 12);
                            }
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-composition',
                    title: 'Composing Trig and Inverse Trig',
                    description: 'Drag the slider to input a value \\(x\\). See the right triangle that emerges when computing \\(\\sin(\\arccos(x))\\) and similar compositions.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 80, originX: 100, originY: null });
                        var ctx = viz.ctx;
                        var xVal = 0.6;

                        VizEngine.createSlider(controls, 'x', -0.99, 0.99, xVal, 0.05, function(v) { xVal = v; draw(); });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var cx = W * 0.35, cy = H * 0.55;
                            var triScale = Math.min(W, H) * 0.25;

                            // Let theta = arccos(x), so cos(theta) = x, sin(theta) = sqrt(1-x^2)
                            var theta = Math.acos(xVal);
                            var adj = xVal;   // cos theta
                            var opp = Math.sqrt(1 - xVal * xVal); // sin theta

                            // Draw right triangle
                            var ax = cx, ay = cy;                    // left vertex (origin)
                            var bx = cx + adj * triScale, by = cy;   // right vertex (adjacent)
                            var topx = bx, topy = cy - opp * triScale; // top vertex

                            // Fill
                            ctx.fillStyle = viz.colors.blue + '15';
                            ctx.beginPath();
                            ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(topx, topy); ctx.closePath();
                            ctx.fill();

                            // Edges
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2.5;
                            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); // adjacent

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(topx, topy); ctx.stroke(); // opposite

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(topx, topy); ctx.stroke(); // hypotenuse

                            // Right angle marker
                            var ms = 10;
                            ctx.strokeStyle = viz.colors.text + '88'; ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(bx - ms, by); ctx.lineTo(bx - ms, by - ms); ctx.lineTo(bx, by - ms);
                            ctx.stroke();

                            // Labels
                            ctx.font = '13px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('adj = x = ' + xVal.toFixed(2), (ax + bx) / 2, ay + 20);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('opp = \u221a(1-x\u00b2) = ' + opp.toFixed(3), bx + 60, (by + topy) / 2);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('hyp = 1', (ax + topx) / 2 - 40, (ay + topy) / 2);

                            // Angle arc
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(ax, ay, 25, 0, -Math.atan2(opp * triScale, adj * triScale), true);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('\u03b8', ax + 32, ay - 8);

                            // Results text
                            viz.screenText('\u03b8 = arccos(' + xVal.toFixed(2) + ') = ' + (theta * 180 / Math.PI).toFixed(1) + '\u00b0', W / 2, 20, viz.colors.green, 14);
                            viz.screenText('sin(arccos(' + xVal.toFixed(2) + ')) = \u221a(1 - ' + xVal.toFixed(2) + '\u00b2) = ' + opp.toFixed(4), W / 2, H - 36, viz.colors.blue, 12);
                            viz.screenText('tan(arccos(' + xVal.toFixed(2) + ')) = ' + opp.toFixed(3) + ' / ' + xVal.toFixed(2) + ' = ' + (xVal !== 0 ? (opp / xVal).toFixed(4) : 'undefined'), W / 2, H - 16, viz.colors.orange, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 2: Solving Trigonometric Equations
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch10-sec02',
            title: 'Solving Trigonometric Equations',
            content: `
<h2>10.2 Solving Trigonometric Equations</h2>

<p class="section-roadmap"><em>In this section you will learn systematic techniques for solving equations involving trig functions: isolating the trig function, using identities, factoring, and finding all solutions in a given interval.</em></p>

<h3>Basic Strategy</h3>

<ol>
<li>Isolate the trig function (get it alone on one side).</li>
<li>Find the reference angle using inverse trig.</li>
<li>Use the unit circle to find all solutions in one period.</li>
<li>Add multiples of the period for the general solution.</li>
</ol>

<div class="env-block example">
<div class="env-title">Example 10.2.1</div>
<div class="env-body">
<p>Solve \\(2\\sin x - 1 = 0\\) on \\([0, 2\\pi)\\).</p>
<p>\\(\\sin x = 1/2\\). Reference angle: \\(\\pi/6\\).</p>
<p>Sine is positive in QI and QII: \\(x = \\pi/6\\) or \\(x = 5\\pi/6\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 10.2.2</div>
<div class="env-body">
<p>Solve \\(2\\cos^2 x - \\cos x - 1 = 0\\) on \\([0, 2\\pi)\\).</p>
<p>Factor: \\((2\\cos x + 1)(\\cos x - 1) = 0\\).</p>
<p>\\(\\cos x = -1/2\\): \\(x = 2\\pi/3, 4\\pi/3\\).</p>
<p>\\(\\cos x = 1\\): \\(x = 0\\).</p>
<p>Solutions: \\(x = 0, 2\\pi/3, 4\\pi/3\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 10.2.3</div>
<div class="env-body">
<p>Solve \\(\\sin^2 x = \\sin x\\) on \\([0, 2\\pi)\\).</p>
<p>\\(\\sin^2 x - \\sin x = 0 \\Rightarrow \\sin x(\\sin x - 1) = 0\\).</p>
<p>\\(\\sin x = 0\\): \\(x = 0, \\pi\\).</p>
<p>\\(\\sin x = 1\\): \\(x = \\pi/2\\).</p>
<p>Solutions: \\(x = 0, \\pi/2, \\pi\\).</p>
</div>
</div>

<h3>Using Identities to Solve</h3>

<div class="env-block example">
<div class="env-title">Example 10.2.4</div>
<div class="env-body">
<p>Solve \\(\\sin(2x) = \\cos x\\) on \\([0, 2\\pi)\\).</p>
<p>Use the double-angle formula: \\(2\\sin x \\cos x = \\cos x\\).</p>
<p>\\(\\cos x(2\\sin x - 1) = 0\\).</p>
<p>\\(\\cos x = 0\\): \\(x = \\pi/2, 3\\pi/2\\).</p>
<p>\\(\\sin x = 1/2\\): \\(x = \\pi/6, 5\\pi/6\\).</p>
<p>Solutions: \\(x = \\pi/6, \\pi/2, 5\\pi/6, 3\\pi/2\\).</p>
</div>
</div>

<h3>General Solutions</h3>

<div class="env-block definition">
<div class="env-title">General Solution Patterns</div>
<div class="env-body">
<p>For \\(\\sin x = a\\) (where \\(|a| \\le 1\\)): \\(x = \\arcsin(a) + 2n\\pi\\) or \\(x = \\pi - \\arcsin(a) + 2n\\pi\\).</p>
<p>For \\(\\cos x = a\\): \\(x = \\pm\\arccos(a) + 2n\\pi\\).</p>
<p>For \\(\\tan x = a\\): \\(x = \\arctan(a) + n\\pi\\).</p>
<p>Here \\(n\\) is any integer.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 10.2.5</div>
<div class="env-body">
<p>Find the general solution of \\(\\sin x = -\\frac{\\sqrt{2}}{2}\\).</p>
<p>Reference angle: \\(\\arcsin(\\sqrt{2}/2) = \\pi/4\\). Sine is negative in QIII and QIV.</p>
\\[
x = \\frac{5\\pi}{4} + 2n\\pi \\quad \\text{or} \\quad x = \\frac{7\\pi}{4} + 2n\\pi, \\quad n \\in \\mathbb{Z}.
\\]
</div>
</div>

<div class="viz-placeholder" data-viz="viz-trig-eqn-solve"></div>
`,
            exercises: [
                {
                    question: 'Solve \\(2\\cos x + \\sqrt{3} = 0\\) on \\([0, 2\\pi)\\).',
                    hint: 'Isolate: \\(\\cos x = -\\sqrt{3}/2\\). Where is cosine \\(-\\sqrt{3}/2\\)?',
                    solution: '\\(\\cos x = -\\sqrt{3}/2\\). Reference angle \\(\\pi/6\\). In QII: \\(x = 5\\pi/6\\). In QIII: \\(x = 7\\pi/6\\).'
                },
                {
                    question: 'Solve \\(\\tan^2 x = 3\\) on \\([0, 2\\pi)\\).',
                    hint: '\\(\\tan x = \\pm\\sqrt{3}\\). What angles have tangent \\(\\pm\\sqrt{3}\\)?',
                    solution: '\\(\\tan x = \\sqrt{3}\\): \\(x = \\pi/3, 4\\pi/3\\). \\(\\tan x = -\\sqrt{3}\\): \\(x = 2\\pi/3, 5\\pi/3\\). Four solutions total.'
                },
                {
                    question: 'Solve \\(2\\sin^2 x + \\sin x - 1 = 0\\) on \\([0, 2\\pi)\\).',
                    hint: 'Factor: \\((2\\sin x - 1)(\\sin x + 1) = 0\\).',
                    solution: '\\(\\sin x = 1/2\\): \\(x = \\pi/6, 5\\pi/6\\). \\(\\sin x = -1\\): \\(x = 3\\pi/2\\). Three solutions.'
                },
                {
                    question: 'Find the general solution of \\(\\cos(3x) = 0\\).',
                    hint: '\\(\\cos\\theta = 0\\) when \\(\\theta = \\pi/2 + n\\pi\\).',
                    solution: '\\(3x = \\pi/2 + n\\pi\\), so \\(x = \\pi/6 + n\\pi/3\\) for any integer \\(n\\).'
                },
                {
                    question: 'Solve \\(\\cos(2x) + \\cos x = 0\\) on \\([0, 2\\pi)\\).',
                    hint: 'Use \\(\\cos(2x) = 2\\cos^2 x - 1\\), then factor.',
                    solution: '\\(2\\cos^2 x - 1 + \\cos x = 0\\) factors as \\((2\\cos x - 1)(\\cos x + 1) = 0\\). \\(\\cos x = 1/2\\): \\(x = \\pi/3, 5\\pi/3\\). \\(\\cos x = -1\\): \\(x = \\pi\\). Three solutions.'
                }
            ],
            visualizations: [
                {
                    id: 'viz-eqn-unit-circle',
                    title: 'Solutions on the Unit Circle',
                    description: 'Set a target value for sine, cosine, or tangent. The unit circle highlights all angles in \\([0, 2\\pi)\\) that satisfy the equation.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 100, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var fnChoice = 'sin', target = 0.5;

                        VizEngine.createSelect(controls, 'function', ['sin', 'cos'], function(v) { fnChoice = v; draw(); });
                        VizEngine.createSlider(controls, 'target', -1, 1, target, 0.1, function(v) { target = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            viz.drawCircle(0, 0, 1, viz.colors.text + '44', 1.5);

                            // Draw the line representing the target
                            if (fnChoice === 'sin') {
                                // Horizontal line y = target
                                viz.drawSegment(-1.5, target, 1.5, target, viz.colors.orange + '66', 1.5, true);
                                viz.drawText('y = ' + target.toFixed(1), -1.4, target + 0.08, viz.colors.orange, 10);
                            } else {
                                // Vertical line x = target
                                viz.drawSegment(target, -1.5, target, 1.5, viz.colors.orange + '66', 1.5, true);
                                viz.drawText('x = ' + target.toFixed(1), target + 0.05, -1.3, viz.colors.orange, 10);
                            }

                            // Find solutions
                            if (Math.abs(target) <= 1) {
                                var sols = [];
                                if (fnChoice === 'sin') {
                                    var base = Math.asin(target);
                                    sols.push(base >= 0 ? base : base + 2 * Math.PI);
                                    var second = Math.PI - base;
                                    if (second < 0) second += 2 * Math.PI;
                                    if (second >= 2 * Math.PI) second -= 2 * Math.PI;
                                    if (Math.abs(sols[0] - second) > 0.01 && Math.abs(sols[0] - second - 2 * Math.PI) > 0.01) {
                                        sols.push(second);
                                    }
                                } else {
                                    var base2 = Math.acos(target);
                                    sols.push(base2);
                                    var second2 = 2 * Math.PI - base2;
                                    if (Math.abs(sols[0] - second2) > 0.01 && Math.abs(second2) > 0.01 && second2 < 2 * Math.PI) {
                                        sols.push(second2);
                                    }
                                }

                                for (var i = 0; i < sols.length; i++) {
                                    var angle = sols[i];
                                    var cx2 = Math.cos(angle), sy = Math.sin(angle);
                                    viz.drawSegment(0, 0, cx2, sy, viz.colors.green + '88', 1.5);
                                    viz.drawPoint(cx2, sy, viz.colors.green, '', 6);
                                    var deg = (angle * 180 / Math.PI).toFixed(0);
                                    viz.drawText(deg + '\u00b0', cx2 * 1.2, sy * 1.2, viz.colors.green, 11);
                                }

                                var solStr = sols.map(function(s) { return (s * 180 / Math.PI).toFixed(0) + '\u00b0'; }).join(', ');
                                viz.screenText(fnChoice + '(\u03b8) = ' + target.toFixed(1) + '  \u2192  \u03b8 = ' + solStr, viz.width / 2, viz.height - 12, viz.colors.green, 13);
                            } else {
                                viz.screenText('No solution (|target| > 1)', viz.width / 2, viz.height - 12, viz.colors.red, 13);
                            }
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-trig-eqn-solve',
                    title: 'Solving Trig Equations Graphically',
                    description: 'See where \\(y = \\sin(x)\\), \\(y = \\cos(x)\\), or \\(y = \\tan(x)\\) crosses the horizontal line \\(y = c\\). The intersections are the solutions.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 35, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var fnChoice = 'sin', target = 0.5;

                        VizEngine.createSelect(controls, 'function', ['sin', 'cos', 'tan'], function(v) { fnChoice = v; draw(); });
                        VizEngine.createSlider(controls, 'target c', -1, 1, target, 0.1, function(v) { target = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var fn;
                            if (fnChoice === 'sin') fn = Math.sin;
                            else if (fnChoice === 'cos') fn = Math.cos;
                            else fn = function(x) { var v = Math.tan(x); return Math.abs(v) > 10 ? NaN : v; };

                            // Draw function
                            if (fnChoice === 'tan') {
                                for (var seg = -3; seg <= 3; seg++) {
                                    var lo = (seg - 0.48) * Math.PI;
                                    var hi = (seg + 0.48) * Math.PI;
                                    viz.drawFunction(fn, lo, hi, viz.colors.blue, 2.5);
                                }
                            } else {
                                viz.drawFunction(fn, -2.5 * Math.PI, 2.5 * Math.PI, viz.colors.blue, 2.5);
                            }

                            // Target line
                            viz.drawSegment(-10, target, 10, target, viz.colors.orange, 1.5, true);
                            viz.drawText('y = ' + target.toFixed(1), -3, target + 0.25, viz.colors.orange, 11);

                            // Find intersections on [0, 2pi)
                            var solutions = [];
                            var step = 0.001;
                            for (var x = 0; x < 2 * Math.PI; x += step) {
                                var y1 = fn(x), y2 = fn(x + step);
                                if (isFinite(y1) && isFinite(y2)) {
                                    if ((y1 - target) * (y2 - target) <= 0 && Math.abs(y1 - y2) < 2) {
                                        var solX = x + step * (target - y1) / (y2 - y1);
                                        if (solutions.length === 0 || Math.abs(solX - solutions[solutions.length - 1]) > 0.01) {
                                            solutions.push(solX);
                                        }
                                    }
                                }
                            }

                            for (var i = 0; i < solutions.length; i++) {
                                viz.drawPoint(solutions[i], target, viz.colors.green, '', 6);
                                viz.drawText('x\u2248' + solutions[i].toFixed(2), solutions[i], target - 0.5, viz.colors.green, 10);
                            }

                            viz.screenText(fnChoice + '(x) = ' + target.toFixed(1) + ' has ' + solutions.length + ' solution(s) on [0, 2\u03c0)', viz.width / 2, viz.height - 12, viz.colors.white, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 3: Applications
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch10-sec03',
            title: 'Applications',
            content: `
<h2>10.3 Applications of Inverse Trig and Trig Equations</h2>

<p class="section-roadmap"><em>In this section you will apply inverse trig functions and trig equations to real-world problems involving angles of elevation, bearings, and periodic phenomena.</em></p>

<h3>Angles of Elevation and Depression</h3>

<div class="env-block example">
<div class="env-title">Example 10.3.1</div>
<div class="env-body">
<p>A 40-foot ladder leans against a building, reaching 35 feet up the wall. Find the angle the ladder makes with the ground.</p>
\\[
\\sin\\theta = \\frac{35}{40} = 0.875, \\qquad \\theta = \\arcsin(0.875) \\approx 61.0^\\circ.
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 10.3.2</div>
<div class="env-body">
<p>From the top of a 200-foot cliff, the angle of depression to a boat is \\(25^\\circ\\). How far is the boat from the base of the cliff?</p>
\\[
\\tan(25^\\circ) = \\frac{200}{d}, \\qquad d = \\frac{200}{\\tan(25^\\circ)} \\approx 429 \\text{ feet.}
\\]
</div>
</div>

<h3>Solving Periodic Models</h3>

<div class="env-block example">
<div class="env-title">Example 10.3.3</div>
<div class="env-body">
<p>The height of a tide (in meters) is modeled by \\(h(t) = 3\\sin\\!\\left(\\frac{\\pi}{6}t\\right) + 5\\), where \\(t\\) is hours after midnight. When is the tide 7 m?</p>
\\[
7 = 3\\sin\\!\\left(\\frac{\\pi}{6}t\\right) + 5 \\;\\Rightarrow\\; \\sin\\!\\left(\\frac{\\pi}{6}t\\right) = \\frac{2}{3}.
\\]
\\[
\\frac{\\pi}{6}t = \\arcsin(2/3) \\approx 0.7297, \\qquad t \\approx 1.39 \\text{ hours (about 1:24 AM)}.
\\]
<p>Second solution in same period: \\(\\frac{\\pi}{6}t = \\pi - 0.7297 \\approx 2.4119\\), so \\(t \\approx 4.61\\) hours (about 4:37 AM).</p>
</div>
</div>

<h3>Navigation and Bearings</h3>

<div class="env-block example">
<div class="env-title">Example 10.3.4</div>
<div class="env-body">
<p>Two observation posts are 500 m apart on level ground. The angles of elevation to a balloon from each post are \\(35^\\circ\\) and \\(50^\\circ\\). Find the height of the balloon.</p>
<p>Let \\(h\\) be the height and \\(d\\) the horizontal distance from the closer post.</p>
<p>\\(h = d\\tan 50^\\circ\\) and \\(h = (500 + d)\\tan 35^\\circ\\).</p>
<p>Setting equal: \\(d\\tan 50^\\circ = (500 + d)\\tan 35^\\circ\\).</p>
<p>\\(d(\\tan 50^\\circ - \\tan 35^\\circ) = 500\\tan 35^\\circ\\), so \\(d = \\frac{500 \\times 0.7002}{1.1918 - 0.7002} = \\frac{350.1}{0.4916} \\approx 712.2\\) m.</p>
<p>\\(h = 712.2 \\times \\tan 50^\\circ \\approx 848.5\\) m.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-angle-elevation"></div>

<div class="viz-placeholder" data-viz="viz-tide-model"></div>
`,
            exercises: [
                {
                    question: 'A tree casts a 30-foot shadow when the angle of elevation of the sun is \\(40^\\circ\\). How tall is the tree?',
                    hint: 'Use \\(\\tan(40^\\circ) = h/30\\).',
                    solution: '\\(h = 30\\tan(40^\\circ) \\approx 30(0.839) \\approx 25.2\\) feet.'
                },
                {
                    question: 'The depth of water in a harbor is modeled by \\(d(t) = 4\\cos(\\pi t / 6) + 10\\). Find all times in \\([0, 24)\\) when the depth is 8 m.',
                    hint: 'Set \\(8 = 4\\cos(\\pi t/6) + 10\\), so \\(\\cos(\\pi t/6) = -1/2\\).',
                    solution: '\\(\\pi t/6 = 2\\pi/3 + 2n\\pi\\) or \\(\\pi t/6 = 4\\pi/3 + 2n\\pi\\). Gives \\(t = 4, 8, 16, 20\\) hours.'
                },
                {
                    question: 'An airplane is at altitude 5000 m. The angle of depression to an airport is \\(12^\\circ\\). Find the ground distance to the airport.',
                    hint: '\\(\\tan(12^\\circ) = 5000/d\\).',
                    solution: '\\(d = 5000 / \\tan(12^\\circ) \\approx 5000 / 0.2126 \\approx 23{,}521\\) m (about 23.5 km).'
                },
                {
                    question: 'At what angle should a 20-foot ramp be inclined to rise 4 feet?',
                    hint: '\\(\\sin\\theta = 4/20 = 0.2\\).',
                    solution: '\\(\\theta = \\arcsin(0.2) \\approx 11.5^\\circ\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-angle-elevation',
                    title: 'Angle of Elevation / Depression',
                    description: 'Adjust the height and distance to see how the angle of elevation changes. The right triangle shows the relationship between the sides and the angle.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var height = 50, dist = 80;

                        VizEngine.createSlider(controls, 'height', 10, 150, height, 5, function(v) { height = v; draw(); });
                        VizEngine.createSlider(controls, 'distance', 20, 200, dist, 5, function(v) { dist = v; draw(); });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var margin = 60;

                            // Scale to fit
                            var maxDim = Math.max(height, dist);
                            var scale = (Math.min(W, H) - 2 * margin) * 0.7 / maxDim;

                            var ox = margin + 30, oy = H - margin;
                            var bx = ox + dist * scale, by = oy;
                            var tx = bx, ty = oy - height * scale;

                            // Fill triangle
                            ctx.fillStyle = viz.colors.blue + '12';
                            ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bx, by); ctx.lineTo(tx, ty); ctx.closePath(); ctx.fill();

                            // Edges
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bx, by); ctx.stroke(); // ground

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(tx, ty); ctx.stroke(); // height

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, ty); ctx.stroke(); // hypotenuse

                            // Right angle marker
                            var ms = 10;
                            ctx.strokeStyle = viz.colors.text + '88'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(bx - ms, by); ctx.lineTo(bx - ms, by - ms); ctx.lineTo(bx, by - ms); ctx.stroke();

                            // Angle arc
                            var angle = Math.atan2(height, dist);
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.arc(ox, oy, 30, 0, -angle, true); ctx.stroke();

                            var angleDeg = (angle * 180 / Math.PI).toFixed(1);
                            ctx.fillStyle = viz.colors.green; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
                            ctx.fillText('\u03b8 = ' + angleDeg + '\u00b0', ox + 35, oy - 5);

                            // Labels
                            ctx.textAlign = 'center';
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('d = ' + dist, (ox + bx) / 2, oy + 20);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('h = ' + height, bx + 30, (by + ty) / 2);

                            var hyp = Math.sqrt(height * height + dist * dist);
                            viz.screenText('tan(\u03b8) = h/d = ' + height + '/' + dist + ' = ' + (height/dist).toFixed(3) + '    \u03b8 = arctan(' + (height/dist).toFixed(3) + ') = ' + angleDeg + '\u00b0', W / 2, 18, viz.colors.white, 12);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-tide-model',
                    title: 'Tide Model Solver',
                    description: 'The blue curve is the tide model \\(h(t) = A\\sin(Bt) + D\\). Drag the orange line to set a target height, and see when the tide reaches that level.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var amp = 3, midline = 5, target = 7;

                        VizEngine.createSlider(controls, 'amplitude A', 1, 5, amp, 0.5, function(v) { amp = v; draw(); });
                        VizEngine.createSlider(controls, 'midline D', 3, 10, midline, 0.5, function(v) { midline = v; draw(); });
                        VizEngine.createSlider(controls, 'target height', 1, 12, target, 0.5, function(v) { target = v; draw(); });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var margin = { left: 50, right: 20, top: 40, bottom: 40 };
                            var plotW = W - margin.left - margin.right;
                            var plotH = H - margin.top - margin.bottom;
                            var tMax = 24;
                            var hMin = midline - amp - 2, hMax = midline + amp + 2;

                            function tToX(t) { return margin.left + (t / tMax) * plotW; }
                            function hToY(h) { return margin.top + (1 - (h - hMin) / (hMax - hMin)) * plotH; }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(margin.left, margin.top);
                            ctx.lineTo(margin.left, margin.top + plotH);
                            ctx.lineTo(margin.left + plotW, margin.top + plotH);
                            ctx.stroke();

                            // Time labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var t2 = 0; t2 <= 24; t2 += 4) {
                                ctx.fillText(t2 + 'h', tToX(t2), margin.top + plotH + 5);
                            }

                            // Height labels
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (var h = Math.ceil(hMin); h <= Math.floor(hMax); h++) {
                                var hy = hToY(h);
                                ctx.fillText(h + 'm', margin.left - 5, hy);
                            }

                            // Tide curve
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var t3 = (i / 300) * tMax;
                                var h2 = amp * Math.sin(Math.PI / 6 * t3) + midline;
                                var px = tToX(t3), py = hToY(h2);
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Target line
                            if (target >= hMin && target <= hMax) {
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5;
                                ctx.setLineDash([5, 3]);
                                ctx.beginPath(); ctx.moveTo(margin.left, hToY(target)); ctx.lineTo(margin.left + plotW, hToY(target)); ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Find intersections
                            var solutions = [];
                            var c = (target - midline) / amp;
                            if (Math.abs(c) <= 1) {
                                var baseAngle = Math.asin(c);
                                // sin(pi*t/6) = c => pi*t/6 = baseAngle + 2npi or pi - baseAngle + 2npi
                                for (var n = -1; n <= 3; n++) {
                                    var t4 = (baseAngle + 2 * n * Math.PI) * 6 / Math.PI;
                                    if (t4 >= 0 && t4 < tMax) solutions.push(t4);
                                    var t5 = (Math.PI - baseAngle + 2 * n * Math.PI) * 6 / Math.PI;
                                    if (t5 >= 0 && t5 < tMax) solutions.push(t5);
                                }
                                solutions.sort(function(a, b2) { return a - b2; });
                            }

                            for (var j = 0; j < solutions.length; j++) {
                                var sx = tToX(solutions[j]), sy = hToY(target);
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2); ctx.fill();
                                var hrs = Math.floor(solutions[j]);
                                var mins = Math.round((solutions[j] - hrs) * 60);
                                viz.screenText(hrs + ':' + (mins < 10 ? '0' : '') + mins, sx, sy - 14, viz.colors.green, 10);
                            }

                            viz.screenText('h(t) = ' + amp + ' sin(\u03c0t/6) + ' + midline + '   |   Target: ' + target.toFixed(1) + ' m   |   ' + solutions.length + ' solution(s)', W / 2, H - 10, viz.colors.white, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        }
    ]
});
