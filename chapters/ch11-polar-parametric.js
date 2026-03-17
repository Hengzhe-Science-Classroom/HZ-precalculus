// === Chapter 11: Polar Coordinates & Parametric Equations ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch11',
    number: 11,
    title: 'Polar Coordinates & Parametric',
    subtitle: 'Polar coordinate system, polar curves, parametric equations, and converting between rectangular and polar forms',
    sections: [
        // ═══════════════════════════════════════════════════════════════
        // SECTION 1: Polar Coordinate System
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch11-sec01',
            title: 'Polar Coordinate System',
            content: `
<h2>11.1 The Polar Coordinate System</h2>

<p class="section-roadmap"><em>In this section you will learn a new way to locate points in the plane using a distance and an angle rather than \\(x\\) and \\(y\\) coordinates.</em></p>

<div class="env-block definition">
<div class="env-title">Polar Coordinates</div>
<div class="env-body">
<p>A point in the plane can be described by <strong>polar coordinates</strong> \\((r, \\theta)\\), where:</p>
<ul>
<li>\\(r\\) = directed distance from the origin (the <strong>pole</strong>).</li>
<li>\\(\\theta\\) = angle measured counterclockwise from the positive \\(x\\)-axis (the <strong>polar axis</strong>).</li>
</ul>
<p>If \\(r < 0\\), the point lies in the opposite direction from \\(\\theta\\).</p>
</div>
</div>

<h3>Converting Between Rectangular and Polar</h3>

<div class="env-block theorem">
<div class="env-title">Conversion Formulas</div>
<div class="env-body">
<p><strong>Polar to Rectangular:</strong></p>
\\[
x = r\\cos\\theta, \\qquad y = r\\sin\\theta.
\\]
<p><strong>Rectangular to Polar:</strong></p>
\\[
r = \\sqrt{x^2 + y^2}, \\qquad \\theta = \\arctan\\!\\left(\\frac{y}{x}\\right) \\text{ (adjusted for quadrant)}.
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.1.1</div>
<div class="env-body">
<p>Convert polar \\((3, \\pi/4)\\) to rectangular.</p>
\\[
x = 3\\cos(\\pi/4) = \\frac{3\\sqrt{2}}{2} \\approx 2.121, \\qquad y = 3\\sin(\\pi/4) = \\frac{3\\sqrt{2}}{2} \\approx 2.121.
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.1.2</div>
<div class="env-body">
<p>Convert rectangular \\((-1, \\sqrt{3})\\) to polar.</p>
\\[
r = \\sqrt{1 + 3} = 2. \\qquad \\theta = \\arctan\\!\\left(\\frac{\\sqrt{3}}{-1}\\right).
\\]
<p>Since the point is in QII, \\(\\theta = \\pi - \\pi/3 = 2\\pi/3\\). So the polar coordinates are \\((2, 2\\pi/3)\\).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-polar-coords"></div>
`,
            exercises: [
                {
                    question: 'Convert polar \\((4, \\pi/3)\\) to rectangular coordinates.',
                    hint: 'Use \\(x = r\\cos\\theta\\) and \\(y = r\\sin\\theta\\).',
                    solution: '\\(x = 4\\cos(\\pi/3) = 4 \\cdot 1/2 = 2\\), \\(y = 4\\sin(\\pi/3) = 4 \\cdot \\sqrt{3}/2 = 2\\sqrt{3}\\). Point: \\((2, 2\\sqrt{3})\\).'
                },
                {
                    question: 'Convert rectangular \\((0, -5)\\) to polar coordinates with \\(r > 0\\).',
                    hint: 'The point is on the negative \\(y\\)-axis.',
                    solution: '\\(r = 5\\), \\(\\theta = 3\\pi/2\\) (or \\(-\\pi/2\\)). Polar: \\((5, 3\\pi/2)\\).'
                },
                {
                    question: 'Plot the polar point \\((-2, \\pi/6)\\). What are equivalent coordinates with \\(r > 0\\)?',
                    hint: 'A negative \\(r\\) means go in the opposite direction. Add \\(\\pi\\) to the angle.',
                    solution: '\\((-2, \\pi/6)\\) is the same as \\((2, \\pi/6 + \\pi) = (2, 7\\pi/6)\\).'
                },
                {
                    question: 'Convert the rectangular equation \\(x^2 + y^2 = 9\\) to polar form.',
                    hint: 'Recall \\(x^2 + y^2 = r^2\\).',
                    solution: '\\(r^2 = 9\\), so \\(r = 3\\) (a circle of radius 3 centered at the origin).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-polar-coords',
                    title: 'Polar Coordinate Plotter',
                    description: 'Adjust \\(r\\) and \\(\\theta\\) to place a point in polar coordinates. The rectangular coordinates are shown alongside.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var r = 3, thetaDeg = 45;

                        VizEngine.createSlider(controls, 'r', -4, 4, r, 0.5, function(v) { r = v; draw(); });
                        VizEngine.createSlider(controls, '\u03b8 (degrees)', 0, 360, thetaDeg, 5, function(v) { thetaDeg = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var theta = thetaDeg * Math.PI / 180;

                            // Concentric circles for reference
                            for (var c = 1; c <= 4; c++) {
                                viz.drawCircle(0, 0, c, viz.colors.text + '15', 0.5);
                            }

                            // Angle line
                            var lineR = 5;
                            viz.drawSegment(0, 0, lineR * Math.cos(theta), lineR * Math.sin(theta), viz.colors.orange + '44', 1);

                            // Point
                            var x = r * Math.cos(theta), y = r * Math.sin(theta);
                            viz.drawPoint(x, y, viz.colors.green, '', 7);

                            // Radius line from origin to point
                            viz.drawSegment(0, 0, x, y, viz.colors.blue, 2);

                            // Angle arc
                            var cx2 = viz.width / 2, cy2 = viz.height / 2;
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(cx2, cy2, 25, 0, -theta, true);
                            ctx.stroke();

                            // Projections (dashed)
                            ctx.setLineDash([4, 3]);
                            viz.drawSegment(x, 0, x, y, viz.colors.red + '66', 1);
                            viz.drawSegment(0, y, x, y, viz.colors.blue + '66', 1);
                            ctx.setLineDash([]);

                            viz.drawPoint(x, 0, viz.colors.red, '', 3);
                            viz.drawPoint(0, y, viz.colors.blue, '', 3);

                            viz.screenText('Polar: (r, \u03b8) = (' + r.toFixed(1) + ', ' + thetaDeg + '\u00b0)', viz.width / 2, 16, viz.colors.orange, 14);
                            viz.screenText('Rectangular: (x, y) = (' + x.toFixed(3) + ', ' + y.toFixed(3) + ')', viz.width / 2, viz.height - 12, viz.colors.green, 13);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 2: Polar Curves
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch11-sec02',
            title: 'Polar Curves',
            content: `
<h2>11.2 Polar Curves</h2>

<p class="section-roadmap"><em>In this section you will explore beautiful curves defined in polar form: circles, cardioids, roses, and lemniscates.</em></p>

<h3>Common Polar Curves</h3>

<div class="env-block definition">
<div class="env-title">Families of Polar Curves</div>
<div class="env-body">
<ul>
<li><strong>Circle</strong>: \\(r = a\\) (centered at origin), \\(r = a\\cos\\theta\\) or \\(r = a\\sin\\theta\\) (passing through origin).</li>
<li><strong>Cardioid</strong>: \\(r = a(1 + \\cos\\theta)\\) or \\(r = a(1 + \\sin\\theta)\\). Heart-shaped curve.</li>
<li><strong>Lima&ccedil;on</strong>: \\(r = a + b\\cos\\theta\\). Shape depends on \\(|a/b|\\): inner loop if \\(|a| < |b|\\).</li>
<li><strong>Rose</strong>: \\(r = a\\cos(n\\theta)\\) or \\(r = a\\sin(n\\theta)\\). Has \\(n\\) petals if \\(n\\) is odd, \\(2n\\) petals if \\(n\\) is even.</li>
<li><strong>Lemniscate</strong>: \\(r^2 = a^2\\cos(2\\theta)\\) or \\(r^2 = a^2\\sin(2\\theta)\\). Figure-eight shape.</li>
</ul>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.2.1</div>
<div class="env-body">
<p>The cardioid \\(r = 2(1 + \\cos\\theta)\\) has:</p>
<ul>
<li>Maximum \\(r = 4\\) at \\(\\theta = 0\\).</li>
<li>\\(r = 0\\) at \\(\\theta = \\pi\\) (passes through the origin).</li>
<li>Symmetric about the polar axis (since \\(\\cos(-\\theta) = \\cos\\theta\\)).</li>
</ul>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.2.2</div>
<div class="env-body">
<p>How many petals does \\(r = 3\\sin(4\\theta)\\) have?</p>
<p>Since \\(n = 4\\) is even, there are \\(2 \\times 4 = 8\\) petals.</p>
</div>
</div>

<h3>Symmetry Tests for Polar Curves</h3>

<div class="env-block theorem">
<div class="env-title">Symmetry Tests</div>
<div class="env-body">
<ul>
<li><strong>Polar axis symmetry</strong> (x-axis): Replace \\(\\theta\\) with \\(-\\theta\\). If the equation is unchanged, symmetric.</li>
<li><strong>Line \\(\\theta = \\pi/2\\) symmetry</strong> (y-axis): Replace \\(\\theta\\) with \\(\\pi - \\theta\\).</li>
<li><strong>Origin symmetry</strong>: Replace \\(r\\) with \\(-r\\), or \\(\\theta\\) with \\(\\theta + \\pi\\).</li>
</ul>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.2.3</div>
<div class="env-body">
<p>Test \\(r = 2 + 2\\sin\\theta\\) for symmetry about \\(\\theta = \\pi/2\\).</p>
<p>Replace \\(\\theta\\) with \\(\\pi - \\theta\\): \\(r = 2 + 2\\sin(\\pi - \\theta) = 2 + 2\\sin\\theta\\).</p>
<p>Same equation, so the curve is symmetric about the vertical axis. \\(\\checkmark\\)</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-polar-curves"></div>

<div class="viz-placeholder" data-viz="viz-rose-curves"></div>
`,
            exercises: [
                {
                    question: 'How many petals does \\(r = 2\\cos(3\\theta)\\) have?',
                    hint: 'For \\(r = a\\cos(n\\theta)\\), odd \\(n\\) gives \\(n\\) petals.',
                    solution: '\\(n = 3\\) is odd, so there are 3 petals.'
                },
                {
                    question: 'Find the maximum value of \\(r\\) for the cardioid \\(r = 3(1 + \\sin\\theta)\\).',
                    hint: 'Maximum occurs when \\(\\sin\\theta = 1\\).',
                    solution: '\\(r_{\\max} = 3(1 + 1) = 6\\), occurring at \\(\\theta = \\pi/2\\).'
                },
                {
                    question: 'Convert the polar equation \\(r = 4\\cos\\theta\\) to rectangular form.',
                    hint: 'Multiply both sides by \\(r\\): \\(r^2 = 4r\\cos\\theta\\). Use \\(r^2 = x^2 + y^2\\) and \\(r\\cos\\theta = x\\).',
                    solution: '\\(x^2 + y^2 = 4x\\), or equivalently \\((x-2)^2 + y^2 = 4\\). This is a circle centered at \\((2, 0)\\) with radius 2.'
                },
                {
                    question: 'Does the lima\\c{c}on \\(r = 1 + 2\\cos\\theta\\) have an inner loop? Why?',
                    hint: 'Compare \\(|a|\\) and \\(|b|\\) where \\(r = a + b\\cos\\theta\\).',
                    solution: 'Here \\(a = 1, b = 2\\). Since \\(|a| < |b|\\), yes, the limacon has an inner loop.'
                }
            ],
            visualizations: [
                {
                    id: 'viz-polar-curves',
                    title: 'Polar Curve Gallery',
                    description: 'Select a type of polar curve and adjust its parameters. The curve is drawn in real-time as \\(\\theta\\) sweeps from 0 to \\(2\\pi\\).',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var curveType = 'cardioid', paramA = 2, paramB = 1;

                        VizEngine.createSelect(controls, 'curve type', ['cardioid', 'limacon', 'circle', 'lemniscate'], function(v) { curveType = v; draw(); });
                        VizEngine.createSlider(controls, 'a', 0.5, 4, paramA, 0.5, function(v) { paramA = v; draw(); });
                        VizEngine.createSlider(controls, 'b', 0.5, 4, paramB, 0.5, function(v) { paramB = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Concentric circles
                            for (var c = 1; c <= 6; c++) {
                                viz.drawCircle(0, 0, c, viz.colors.text + '0c', 0.5);
                            }

                            var rFunc;
                            var label;
                            if (curveType === 'cardioid') {
                                rFunc = function(t) { return paramA * (1 + Math.cos(t)); };
                                label = 'r = ' + paramA.toFixed(1) + '(1 + cos\u03b8)';
                            } else if (curveType === 'limacon') {
                                rFunc = function(t) { return paramA + paramB * Math.cos(t); };
                                label = 'r = ' + paramA.toFixed(1) + ' + ' + paramB.toFixed(1) + ' cos\u03b8';
                            } else if (curveType === 'circle') {
                                rFunc = function(t) { return paramA * Math.cos(t); };
                                label = 'r = ' + paramA.toFixed(1) + ' cos\u03b8';
                            } else {
                                // Lemniscate: r^2 = a^2 cos(2theta)
                                rFunc = function(t) {
                                    var val = paramA * paramA * Math.cos(2 * t);
                                    return val >= 0 ? Math.sqrt(val) : NaN;
                                };
                                label = 'r\u00b2 = ' + (paramA*paramA).toFixed(1) + ' cos(2\u03b8)';
                            }

                            // Draw polar curve
                            viz.drawPolar(rFunc, 0, 2 * Math.PI, viz.colors.teal, 2.5);

                            // For lemniscate, draw negative branch too
                            if (curveType === 'lemniscate') {
                                viz.drawPolar(function(t) {
                                    var val = paramA * paramA * Math.cos(2 * t);
                                    return val >= 0 ? -Math.sqrt(val) : NaN;
                                }, 0, 2 * Math.PI, viz.colors.teal, 2.5);
                            }

                            viz.screenText(label, viz.width / 2, 16, viz.colors.teal, 14);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-rose-curves',
                    title: 'Rose Curves: Petal Count',
                    description: 'Adjust \\(n\\) to change the number of petals in \\(r = a\\cos(n\\theta)\\) or \\(r = a\\sin(n\\theta)\\). Odd \\(n\\) gives \\(n\\) petals; even \\(n\\) gives \\(2n\\) petals.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var n = 3, amp = 3, useSin = false;

                        VizEngine.createSlider(controls, 'n (petals)', 1, 8, n, 1, function(v) { n = v; draw(); });
                        VizEngine.createSlider(controls, 'a', 1, 4, amp, 0.5, function(v) { amp = v; draw(); });
                        VizEngine.createButton(controls, 'Toggle sin/cos', function() { useSin = !useSin; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            for (var c = 1; c <= 5; c++) {
                                viz.drawCircle(0, 0, c, viz.colors.text + '0c', 0.5);
                            }

                            var rFunc = useSin ?
                                function(t) { return amp * Math.sin(n * t); } :
                                function(t) { return amp * Math.cos(n * t); };

                            viz.drawPolar(rFunc, 0, 2 * Math.PI, viz.colors.orange, 2.5);

                            var petalCount = (n % 2 === 0) ? 2 * n : n;
                            var fnStr = useSin ? 'sin' : 'cos';
                            viz.screenText('r = ' + amp.toFixed(1) + ' ' + fnStr + '(' + n + '\u03b8)   |   ' + petalCount + ' petals', viz.width / 2, 16, viz.colors.orange, 14);
                            viz.screenText('n = ' + n + ' (' + (n % 2 === 0 ? 'even' : 'odd') + ') \u2192 ' + petalCount + ' petals', viz.width / 2, viz.height - 12, viz.colors.white, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 3: Parametric Equations
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch11-sec03',
            title: 'Parametric Equations',
            content: `
<h2>11.3 Parametric Equations</h2>

<p class="section-roadmap"><em>In this section you will learn to describe curves using a parameter \\(t\\), where \\(x\\) and \\(y\\) are both expressed as functions of \\(t\\). This is useful for curves that fail the vertical line test.</em></p>

<div class="env-block definition">
<div class="env-title">Parametric Equations</div>
<div class="env-body">
<p>A <strong>parametric curve</strong> is a set of equations</p>
\\[
x = f(t), \\qquad y = g(t),
\\]
<p>where \\(t\\) varies over some interval. The variable \\(t\\) is called the <strong>parameter</strong>.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.3.1 (Circle)</div>
<div class="env-body">
<p>The unit circle can be parametrized as</p>
\\[
x = \\cos t, \\qquad y = \\sin t, \\qquad 0 \\le t < 2\\pi.
\\]
<p>Verify: \\(x^2 + y^2 = \\cos^2 t + \\sin^2 t = 1\\). \\(\\checkmark\\)</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.3.2 (Ellipse)</div>
<div class="env-body">
<p>An ellipse with semi-axes \\(a\\) and \\(b\\):</p>
\\[
x = a\\cos t, \\qquad y = b\\sin t, \\qquad 0 \\le t < 2\\pi.
\\]
<p>Eliminating \\(t\\): \\(\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.3.3 (Projectile)</div>
<div class="env-body">
<p>A ball launched at angle \\(\\alpha\\) with speed \\(v_0\\) follows:</p>
\\[
x = (v_0 \\cos\\alpha)\\,t, \\qquad y = (v_0 \\sin\\alpha)\\,t - \\frac{1}{2}gt^2,
\\]
<p>where \\(g = 9.8\\) m/s\\(^2\\). This traces a parabolic arc.</p>
</div>
</div>

<h3>Direction and Speed</h3>

<p>The parameter \\(t\\) often represents time, and the curve is traced in a specific direction. The "speed" along the curve is related to how fast \\(x\\) and \\(y\\) change:</p>

<div class="env-block definition">
<div class="env-title">Speed Along a Parametric Curve</div>
<div class="env-body">
\\[
\\text{speed} = \\sqrt{\\left(\\frac{dx}{dt}\\right)^2 + \\left(\\frac{dy}{dt}\\right)^2}.
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.3.5</div>
<div class="env-body">
<p>For the unit circle \\(x = \\cos t, y = \\sin t\\), the speed is</p>
\\[
\\sqrt{(-\\sin t)^2 + (\\cos t)^2} = \\sqrt{\\sin^2 t + \\cos^2 t} = 1.
\\]
<p>The point moves at constant unit speed around the circle.</p>
</div>
</div>

<h3>Eliminating the Parameter</h3>

<p>To find the rectangular equation, solve one parametric equation for \\(t\\) and substitute into the other.</p>

<div class="env-block example">
<div class="env-title">Example 11.3.4</div>
<div class="env-body">
<p>Given \\(x = t + 1\\), \\(y = t^2 - 2\\). Eliminate \\(t\\).</p>
<p>\\(t = x - 1\\), so \\(y = (x-1)^2 - 2 = x^2 - 2x - 1\\). A parabola.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-parametric-curves"></div>

<div class="viz-placeholder" data-viz="viz-projectile"></div>
`,
            exercises: [
                {
                    question: 'Eliminate the parameter from \\(x = 3\\cos t\\), \\(y = 3\\sin t\\).',
                    hint: 'Square both and add: \\(x^2 + y^2 = ?\\)',
                    solution: '\\(x^2 + y^2 = 9\\cos^2 t + 9\\sin^2 t = 9\\). A circle of radius 3.'
                },
                {
                    question: 'Eliminate the parameter from \\(x = 2t\\), \\(y = t^2 + 1\\).',
                    hint: 'Solve for \\(t\\) from the \\(x\\)-equation.',
                    solution: '\\(t = x/2\\), so \\(y = (x/2)^2 + 1 = x^2/4 + 1\\).'
                },
                {
                    question: 'Parametrize the line from \\((1, 3)\\) to \\((5, 7)\\) for \\(t \\in [0, 1]\\).',
                    hint: 'Use \\(x = x_1 + (x_2 - x_1)t\\), \\(y = y_1 + (y_2 - y_1)t\\).',
                    solution: '\\(x = 1 + 4t\\), \\(y = 3 + 4t\\) for \\(0 \\le t \\le 1\\).'
                },
                {
                    question: 'A projectile is launched at \\(60^\\circ\\) with speed 20 m/s. Write parametric equations and find how far it travels horizontally before hitting the ground.',
                    hint: 'Set \\(y = 0\\) and solve for \\(t > 0\\), then compute \\(x\\) at that time.',
                    solution: '\\(x = 20\\cos(60^\\circ)t = 10t\\), \\(y = 20\\sin(60^\\circ)t - 4.9t^2 = 10\\sqrt{3}\\,t - 4.9t^2\\). Setting \\(y = 0\\): \\(t(10\\sqrt{3} - 4.9t) = 0\\), so \\(t = 10\\sqrt{3}/4.9 \\approx 3.53\\) s. Range: \\(x = 10(3.53) \\approx 35.3\\) m.'
                }
            ],
            visualizations: [
                {
                    id: 'viz-parametric-curves',
                    title: 'Parametric Curve Explorer',
                    description: 'Select a parametric curve type to see it traced as \\(t\\) varies. Watch the point move along the path.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var curveType = 'circle', paramA = 2, paramB = 3, running = true, t = 0;

                        VizEngine.createSelect(controls, 'curve', ['circle', 'ellipse', 'lissajous', 'cycloid', 'spiral'], function(v) { curveType = v; t = 0; });
                        VizEngine.createSlider(controls, 'a', 1, 4, paramA, 0.5, function(v) { paramA = v; });
                        VizEngine.createSlider(controls, 'b', 1, 5, paramB, 0.5, function(v) { paramB = v; });
                        VizEngine.createButton(controls, 'Play / Pause', function() { running = !running; });

                        function getXY(t2) {
                            if (curveType === 'circle') return [paramA * Math.cos(t2), paramA * Math.sin(t2)];
                            if (curveType === 'ellipse') return [paramA * Math.cos(t2), paramB * Math.sin(t2)];
                            if (curveType === 'lissajous') return [paramA * Math.sin(3 * t2), paramB * Math.sin(2 * t2)];
                            if (curveType === 'cycloid') return [paramA * (t2 - Math.sin(t2)), paramA * (1 - Math.cos(t2))];
                            // spiral
                            var r = 0.3 * t2;
                            return [r * Math.cos(t2), r * Math.sin(t2)];
                        }

                        function frame() {
                            if (running) t += 0.03;
                            var tMax = curveType === 'cycloid' ? 4 * Math.PI : (curveType === 'spiral' ? 8 * Math.PI : 2 * Math.PI);
                            if (t > tMax) t = 0;

                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Draw full curve (faded)
                            viz.drawParametric(
                                function(u) { return getXY(u)[0]; },
                                function(u) { return getXY(u)[1]; },
                                0, tMax, viz.colors.teal + '55', 1.5
                            );

                            // Draw traced portion
                            viz.drawParametric(
                                function(u) { return getXY(u)[0]; },
                                function(u) { return getXY(u)[1]; },
                                0, t, viz.colors.teal, 2.5
                            );

                            // Current point
                            var pt = getXY(t);
                            viz.drawPoint(pt[0], pt[1], viz.colors.orange, '', 6);

                            viz.screenText(curveType + ': t = ' + t.toFixed(2) + '   (' + pt[0].toFixed(2) + ', ' + pt[1].toFixed(2) + ')', viz.width / 2, 16, viz.colors.orange, 13);
                        }

                        viz.animate(frame);
                        return viz;
                    }
                },
                {
                    id: 'viz-projectile',
                    title: 'Projectile Motion',
                    description: 'Launch a projectile at a given angle and speed. The parametric path is traced as time progresses.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var angleDeg = 45, speed = 25, running = true, t = 0;
                        var g = 9.8;

                        VizEngine.createSlider(controls, 'angle (\u00b0)', 10, 80, angleDeg, 5, function(v) { angleDeg = v; t = 0; });
                        VizEngine.createSlider(controls, 'speed (m/s)', 10, 50, speed, 1, function(v) { speed = v; t = 0; });
                        VizEngine.createButton(controls, 'Reset', function() { t = 0; });

                        function frame() {
                            if (running) t += 0.03;

                            var rad = angleDeg * Math.PI / 180;
                            var vx = speed * Math.cos(rad), vy = speed * Math.sin(rad);
                            var tFlight = 2 * vy / g;
                            var range = vx * tFlight;
                            var maxH = vy * vy / (2 * g);

                            if (t > tFlight + 0.5) t = 0;

                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var margin = { left: 50, right: 20, top: 30, bottom: 50 };
                            var plotW = W - margin.left - margin.right;
                            var plotH = H - margin.top - margin.bottom;

                            var xMax = Math.max(range * 1.1, 10);
                            var yMax = Math.max(maxH * 1.3, 5);

                            function xToP(x) { return margin.left + (x / xMax) * plotW; }
                            function yToP(y) { return margin.top + plotH - (y / yMax) * plotH; }

                            // Ground
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(margin.left, margin.top + plotH); ctx.lineTo(margin.left + plotW, margin.top + plotH); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(margin.left, margin.top); ctx.lineTo(margin.left, margin.top + plotH); ctx.stroke();

                            // Trajectory (full, faded)
                            ctx.strokeStyle = viz.colors.blue + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var ti = (i / 200) * tFlight;
                                var px = xToP(vx * ti), py = yToP(vy * ti - 0.5 * g * ti * ti);
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Trajectory (traced)
                            var tCurr = Math.min(t, tFlight);
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var j = 0; j <= 200; j++) {
                                var tj = (j / 200) * tCurr;
                                var px2 = xToP(vx * tj), py2 = yToP(vy * tj - 0.5 * g * tj * tj);
                                j === 0 ? ctx.moveTo(px2, py2) : ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();

                            // Current position
                            var cx2 = vx * tCurr, cy2 = vy * tCurr - 0.5 * g * tCurr * tCurr;
                            if (cy2 < 0) cy2 = 0;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(xToP(cx2), yToP(cy2), 6, 0, Math.PI * 2); ctx.fill();

                            // Velocity vector
                            var vxCurr = vx, vyCurr = vy - g * tCurr;
                            var vScale = 0.8;
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(xToP(cx2), yToP(cy2));
                            ctx.lineTo(xToP(cx2 + vxCurr * vScale), yToP(cy2 + vyCurr * vScale));
                            ctx.stroke();

                            // Info
                            viz.screenText('x = ' + speed + 'cos(' + angleDeg + '\u00b0)t   y = ' + speed + 'sin(' + angleDeg + '\u00b0)t - 4.9t\u00b2', W / 2, 14, viz.colors.blue, 12);
                            viz.screenText('t = ' + tCurr.toFixed(2) + 's  |  Range = ' + range.toFixed(1) + 'm  |  Max height = ' + maxH.toFixed(1) + 'm', W / 2, H - 10, viz.colors.white, 11);
                        }

                        viz.animate(frame);
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 4: Converting Between Forms
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch11-sec04',
            title: 'Converting Between Forms',
            content: `
<h2>11.4 Converting Between Rectangular, Polar, and Parametric Forms</h2>

<p class="section-roadmap"><em>In this section you will practice converting equations between rectangular, polar, and parametric forms, building fluency with all three coordinate systems.</em></p>

<h3>Rectangular to Polar</h3>

<div class="env-block example">
<div class="env-title">Example 11.4.1</div>
<div class="env-body">
<p>Convert \\(x^2 + y^2 - 4x = 0\\) to polar form.</p>
<p>Substitute \\(x^2 + y^2 = r^2\\) and \\(x = r\\cos\\theta\\):</p>
\\[
r^2 - 4r\\cos\\theta = 0 \\;\\Rightarrow\\; r(r - 4\\cos\\theta) = 0 \\;\\Rightarrow\\; r = 4\\cos\\theta.
\\]
</div>
</div>

<h3>Polar to Rectangular</h3>

<div class="env-block example">
<div class="env-title">Example 11.4.2</div>
<div class="env-body">
<p>Convert \\(r = 2\\sec\\theta\\) to rectangular form.</p>
<p>\\(r = 2/\\cos\\theta \\Rightarrow r\\cos\\theta = 2 \\Rightarrow x = 2\\).</p>
<p>This is a vertical line.</p>
</div>
</div>

<h3>Parametric to Rectangular</h3>

<div class="env-block example">
<div class="env-title">Example 11.4.3</div>
<div class="env-body">
<p>Convert \\(x = \\sec t\\), \\(y = \\tan t\\) to rectangular form.</p>
<p>From the identity \\(\\sec^2 t - \\tan^2 t = 1\\): \\(x^2 - y^2 = 1\\). A hyperbola.</p>
</div>
</div>

<h3>Rectangular to Parametric</h3>

<div class="env-block example">
<div class="env-title">Example 11.4.4</div>
<div class="env-body">
<p>Parametrize the parabola \\(y = x^2\\).</p>
<p>Let \\(t = x\\). Then \\(x = t\\), \\(y = t^2\\). Or let \\(x = 2t\\), \\(y = 4t^2\\) for a different speed.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-conversion-demo"></div>

<div class="viz-placeholder" data-viz="viz-conic-parametric"></div>
`,
            exercises: [
                {
                    question: 'Convert \\(r = 3\\sin\\theta\\) to rectangular form.',
                    hint: 'Multiply by \\(r\\): \\(r^2 = 3r\\sin\\theta\\). Use \\(r^2 = x^2 + y^2\\) and \\(r\\sin\\theta = y\\).',
                    solution: '\\(x^2 + y^2 = 3y\\), or \\(x^2 + (y - 3/2)^2 = 9/4\\). Circle centered at \\((0, 3/2)\\) with radius \\(3/2\\).'
                },
                {
                    question: 'Convert \\(y = 2x + 1\\) to polar form.',
                    hint: 'Substitute \\(x = r\\cos\\theta\\), \\(y = r\\sin\\theta\\).',
                    solution: '\\(r\\sin\\theta = 2r\\cos\\theta + 1\\), so \\(r(\\sin\\theta - 2\\cos\\theta) = 1\\), giving \\(r = \\frac{1}{\\sin\\theta - 2\\cos\\theta}\\).'
                },
                {
                    question: 'Eliminate the parameter from \\(x = 2\\cos t\\), \\(y = 3\\sin t\\).',
                    hint: '\\(\\cos t = x/2\\) and \\(\\sin t = y/3\\). Use the Pythagorean identity.',
                    solution: '\\(\\frac{x^2}{4} + \\frac{y^2}{9} = \\cos^2 t + \\sin^2 t = 1\\). An ellipse.'
                },
                {
                    question: 'Convert the rectangular equation \\(xy = 1\\) to polar form.',
                    hint: 'Substitute \\(x = r\\cos\\theta\\), \\(y = r\\sin\\theta\\).',
                    solution: '\\(r^2 \\cos\\theta \\sin\\theta = 1\\), so \\(r^2 = \\frac{1}{\\cos\\theta\\sin\\theta} = \\frac{2}{\\sin(2\\theta)}\\), giving \\(r^2 = 2\\csc(2\\theta)\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-conversion-demo',
                    title: 'Rectangular / Polar Conversion',
                    description: 'Enter a rectangular equation and see its polar form, or vice versa. The curve is plotted in both coordinate systems side-by-side.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var eqnType = 'x^2+y^2=r', radius = 3;

                        VizEngine.createSelect(controls, 'equation', ['circle r=a', 'line x=a', 'circle r=a cos\u03b8', 'line y=x'], function(v) { eqnType = v; draw(); });
                        VizEngine.createSlider(controls, 'a', 0.5, 4, radius, 0.5, function(v) { radius = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Reference circles
                            for (var c = 1; c <= 5; c++) {
                                viz.drawCircle(0, 0, c, viz.colors.text + '0c', 0.5);
                            }

                            if (eqnType === 'circle r=a') {
                                viz.drawCircle(0, 0, radius, viz.colors.teal, 2.5);
                                viz.screenText('Rectangular: x\u00b2 + y\u00b2 = ' + (radius*radius).toFixed(1), viz.width / 2, 16, viz.colors.teal, 13);
                                viz.screenText('Polar: r = ' + radius.toFixed(1), viz.width / 2, 36, viz.colors.orange, 13);
                            } else if (eqnType === 'line x=a') {
                                viz.drawSegment(radius, -6, radius, 6, viz.colors.teal, 2.5);
                                viz.screenText('Rectangular: x = ' + radius.toFixed(1), viz.width / 2, 16, viz.colors.teal, 13);
                                viz.screenText('Polar: r = ' + radius.toFixed(1) + ' sec\u03b8', viz.width / 2, 36, viz.colors.orange, 13);
                            } else if (eqnType === 'circle r=a cos\u03b8') {
                                viz.drawPolar(function(t) { return radius * Math.cos(t); }, 0, 2 * Math.PI, viz.colors.teal, 2.5);
                                viz.screenText('Polar: r = ' + radius.toFixed(1) + ' cos\u03b8', viz.width / 2, 16, viz.colors.teal, 13);
                                viz.screenText('Rectangular: (x - ' + (radius/2).toFixed(1) + ')\u00b2 + y\u00b2 = ' + (radius*radius/4).toFixed(2), viz.width / 2, 36, viz.colors.orange, 13);
                            } else {
                                viz.drawSegment(-5, -5, 5, 5, viz.colors.teal, 2.5);
                                viz.screenText('Rectangular: y = x', viz.width / 2, 16, viz.colors.teal, 13);
                                viz.screenText('Polar: \u03b8 = \u03c0/4   (r arbitrary)', viz.width / 2, 36, viz.colors.orange, 13);
                            }
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-conic-parametric',
                    title: 'Conic Sections in Parametric Form',
                    description: 'See how circles, ellipses, and hyperbolas are naturally parametrized using trig functions.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var conicType = 'ellipse', a = 3, b = 2;

                        VizEngine.createSelect(controls, 'conic', ['circle', 'ellipse', 'hyperbola'], function(v) { conicType = v; draw(); });
                        VizEngine.createSlider(controls, 'a', 1, 5, a, 0.5, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', 1, 5, b, 0.5, function(v) { b = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var label, rectEq;

                            if (conicType === 'circle') {
                                viz.drawParametric(
                                    function(t) { return a * Math.cos(t); },
                                    function(t) { return a * Math.sin(t); },
                                    0, 2 * Math.PI, viz.colors.teal, 2.5
                                );
                                label = 'x = ' + a.toFixed(1) + 'cos t,  y = ' + a.toFixed(1) + 'sin t';
                                rectEq = 'x\u00b2 + y\u00b2 = ' + (a*a).toFixed(1);
                            } else if (conicType === 'ellipse') {
                                viz.drawParametric(
                                    function(t) { return a * Math.cos(t); },
                                    function(t) { return b * Math.sin(t); },
                                    0, 2 * Math.PI, viz.colors.teal, 2.5
                                );
                                label = 'x = ' + a.toFixed(1) + 'cos t,  y = ' + b.toFixed(1) + 'sin t';
                                rectEq = 'x\u00b2/' + (a*a).toFixed(1) + ' + y\u00b2/' + (b*b).toFixed(1) + ' = 1';
                            } else {
                                // Right branch
                                viz.drawParametric(
                                    function(t) { return a / Math.cos(t); },
                                    function(t) { return b * Math.tan(t); },
                                    -1.2, 1.2, viz.colors.teal, 2.5
                                );
                                // Left branch
                                viz.drawParametric(
                                    function(t) { return -a / Math.cos(t); },
                                    function(t) { return -b * Math.tan(t); },
                                    -1.2, 1.2, viz.colors.teal, 2.5
                                );
                                label = 'x = ' + a.toFixed(1) + 'sec t,  y = ' + b.toFixed(1) + 'tan t';
                                rectEq = 'x\u00b2/' + (a*a).toFixed(1) + ' - y\u00b2/' + (b*b).toFixed(1) + ' = 1';

                                // Asymptotes
                                ctx.setLineDash([5, 4]);
                                viz.drawSegment(-6, -6 * b / a, 6, 6 * b / a, viz.colors.red + '55', 1);
                                viz.drawSegment(-6, 6 * b / a, 6, -6 * b / a, viz.colors.red + '55', 1);
                                ctx.setLineDash([]);
                            }

                            viz.screenText('Parametric: ' + label, viz.width / 2, 16, viz.colors.teal, 12);
                            viz.screenText('Rectangular: ' + rectEq, viz.width / 2, viz.height - 12, viz.colors.orange, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        }
    ]
});
