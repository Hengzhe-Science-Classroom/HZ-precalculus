// === Chapter 8: Trigonometric Functions ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch08',
    number: 8,
    title: 'Trigonometric Functions',
    subtitle: 'Graphs of sine, cosine, tangent, and reciprocal functions with amplitude, period, phase shift, and applications',
    sections: [
        // ═══════════════════════════════════════════════════════════════
        // SECTION 1: Sine & Cosine Graphs
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch08-sec01',
            title: 'Sine & Cosine Graphs',
            content: `
<h2>8.1 Sine & Cosine Graphs</h2>

<p class="section-roadmap"><em>In this section you will learn the basic shapes of \\(y = \\sin x\\) and \\(y = \\cos x\\), their key features (period, amplitude, zeros, max/min), and how to sketch them.</em></p>

<div class="env-block definition">
<div class="env-title">Basic Sine and Cosine</div>
<div class="env-body">
<ul>
<li>\\(y = \\sin x\\): starts at 0, rises to 1 at \\(\\pi/2\\), returns to 0 at \\(\\pi\\), drops to \\(-1\\) at \\(3\\pi/2\\), returns to 0 at \\(2\\pi\\).</li>
<li>\\(y = \\cos x\\): starts at 1, drops to 0 at \\(\\pi/2\\), reaches \\(-1\\) at \\(\\pi\\), returns to 0 at \\(3\\pi/2\\), back to 1 at \\(2\\pi\\).</li>
</ul>
<p>Both have <strong>period</strong> \\(2\\pi\\) and <strong>amplitude</strong> 1. Their range is \\([-1, 1]\\).</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Key Properties</div>
<div class="env-body">
<ul>
<li><strong>Period</strong>: the smallest positive \\(T\\) such that \\(f(x+T) = f(x)\\). For both basic functions, \\(T = 2\\pi\\).</li>
<li><strong>Amplitude</strong>: \\(\\frac{\\text{max} - \\text{min}}{2} = 1\\).</li>
<li>\\(\\sin x\\) is an <strong>odd</strong> function: \\(\\sin(-x) = -\\sin x\\).</li>
<li>\\(\\cos x\\) is an <strong>even</strong> function: \\(\\cos(-x) = \\cos x\\).</li>
</ul>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 8.1.1</div>
<div class="env-body">
<p>Identify the zeros, max, and min of \\(y = \\sin x\\) on \\([0, 2\\pi]\\).</p>
<p>Zeros: \\(x = 0, \\pi, 2\\pi\\). Maximum: \\((\\pi/2, 1)\\). Minimum: \\((3\\pi/2, -1)\\).</p>
</div>
</div>

<h3>Comparing Sine and Cosine</h3>

<p>Sine and cosine are related by a horizontal shift:</p>
\\[
\\cos x = \\sin\\!\\left(x + \\frac{\\pi}{2}\\right), \\qquad \\sin x = \\cos\\!\\left(x - \\frac{\\pi}{2}\\right).
\\]
<p>The cosine curve is the sine curve shifted left by \\(\\pi/2\\) (or equivalently, the sine curve is cosine shifted right by \\(\\pi/2\\)).</p>

<div class="env-block example">
<div class="env-title">Example 8.1.2</div>
<div class="env-body">
<p>Where does \\(\\sin x = \\cos x\\) on \\([0, 2\\pi)\\)?</p>
<p>Dividing both sides by \\(\\cos x\\) (when \\(\\cos x \\neq 0\\)): \\(\\tan x = 1\\).</p>
<p>Solutions: \\(x = \\pi/4\\) and \\(x = 5\\pi/4\\).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-sin-cos-basic"></div>
`,
            exercises: [
                {
                    question: 'What is the period of \\(y = \\cos x\\)?',
                    hint: 'The cosine function repeats every full rotation around the unit circle.',
                    solution: 'The period is \\(2\\pi\\).'
                },
                {
                    question: 'Find all zeros of \\(y = \\cos x\\) on \\([0, 2\\pi]\\).',
                    hint: 'Where does the cosine function equal zero?',
                    solution: '\\(x = \\pi/2\\) and \\(x = 3\\pi/2\\).'
                },
                {
                    question: 'True or false: \\(\\sin(x + 2\\pi) = \\sin x\\) for all \\(x\\).',
                    hint: 'What is the period of sine?',
                    solution: 'True. The period of sine is \\(2\\pi\\), so the function repeats every \\(2\\pi\\).'
                },
                {
                    question: 'Explain why \\(\\cos x = \\sin(x + \\pi/2)\\).',
                    hint: 'Think about shifting the sine graph to the left by \\(\\pi/2\\).',
                    solution: 'Shifting \\(y = \\sin x\\) left by \\(\\pi/2\\) gives \\(y = \\sin(x + \\pi/2)\\). Since cosine leads sine by \\(\\pi/2\\) (cosine starts at its maximum while sine starts at 0), they coincide.'
                }
            ],
            visualizations: [
                {
                    id: 'viz-sin-cos-basic',
                    title: 'Sine and Cosine: Basic Graphs',
                    description: 'Toggle between sine and cosine. Key features (zeros, maxima, minima) are marked.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: 60, originY: null });
                        var ctx = viz.ctx;
                        var showSin = true, showCos = true;

                        VizEngine.createButton(controls, 'Toggle sin', function() { showSin = !showSin; draw(); });
                        VizEngine.createButton(controls, 'Toggle cos', function() { showCos = !showCos; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Pi labels on x-axis
                            var labels = [
                                [-Math.PI, '-\u03c0'], [-Math.PI/2, '-\u03c0/2'],
                                [Math.PI/2, '\u03c0/2'], [Math.PI, '\u03c0'],
                                [3*Math.PI/2, '3\u03c0/2'], [2*Math.PI, '2\u03c0']
                            ];
                            for (var i = 0; i < labels.length; i++) {
                                viz.drawText(labels[i][1], labels[i][0], -0.25, viz.colors.text + '88', 10);
                            }

                            if (showSin) {
                                viz.drawFunction(function(x) { return Math.sin(x); }, -Math.PI, 2.5 * Math.PI, viz.colors.blue, 2.5);
                                viz.drawText('y = sin x', 2 * Math.PI + 0.2, Math.sin(2 * Math.PI) + 0.3, viz.colors.blue, 12);

                                // Key points
                                var sinPts = [[0,0], [Math.PI/2,1], [Math.PI,0], [3*Math.PI/2,-1], [2*Math.PI,0]];
                                for (var j = 0; j < sinPts.length; j++) {
                                    viz.drawPoint(sinPts[j][0], sinPts[j][1], viz.colors.blue, '', 4);
                                }
                            }

                            if (showCos) {
                                viz.drawFunction(function(x) { return Math.cos(x); }, -Math.PI, 2.5 * Math.PI, viz.colors.red, 2.5);
                                viz.drawText('y = cos x', 2 * Math.PI + 0.2, Math.cos(2 * Math.PI) - 0.3, viz.colors.red, 12);

                                var cosPts = [[0,1], [Math.PI/2,0], [Math.PI,-1], [3*Math.PI/2,0], [2*Math.PI,1]];
                                for (var k = 0; k < cosPts.length; k++) {
                                    viz.drawPoint(cosPts[k][0], cosPts[k][1], viz.colors.red, '', 4);
                                }
                            }

                            viz.screenText('Period = 2\u03c0 \u2248 6.28   |   Amplitude = 1   |   Range = [-1, 1]', viz.width / 2, viz.height - 12, viz.colors.white, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 2: Amplitude, Period, Phase Shift
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch08-sec02',
            title: 'Amplitude, Period & Phase Shift',
            content: `
<h2>8.2 Amplitude, Period & Phase Shift</h2>

<p class="section-roadmap"><em>In this section you will learn how the parameters \\(A\\), \\(B\\), \\(C\\), and \\(D\\) transform the sine and cosine curves.</em></p>

<div class="env-block definition">
<div class="env-title">General Sinusoidal Form</div>
<div class="env-body">
\\[
y = A \\sin(B(x - C)) + D \\quad \\text{or} \\quad y = A \\cos(B(x - C)) + D
\\]
<ul>
<li>\\(|A|\\) = <strong>amplitude</strong> (vertical stretch)</li>
<li>\\(\\frac{2\\pi}{|B|}\\) = <strong>period</strong> (horizontal compression)</li>
<li>\\(C\\) = <strong>phase shift</strong> (horizontal translation)</li>
<li>\\(D\\) = <strong>vertical shift</strong> (midline)</li>
</ul>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 8.2.1</div>
<div class="env-body">
<p>For \\(y = 3\\sin(2x - \\pi) + 1\\), identify the amplitude, period, phase shift, and midline.</p>
<p>Rewrite: \\(y = 3\\sin\\!\\left(2(x - \\pi/2)\\right) + 1\\).</p>
<ul>
<li>Amplitude: \\(|A| = 3\\)</li>
<li>Period: \\(2\\pi/|B| = 2\\pi/2 = \\pi\\)</li>
<li>Phase shift: \\(C = \\pi/2\\) (right)</li>
<li>Midline: \\(y = 1\\)</li>
</ul>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 8.2.2</div>
<div class="env-body">
<p>Sketch \\(y = -2\\cos(x/3)\\).</p>
<p>Amplitude: 2, reflected (starts at \\(-2\\) instead of \\(+2\\)). Period: \\(2\\pi/(1/3) = 6\\pi\\). No phase shift, midline \\(y = 0\\).</p>
</div>
</div>

<h3>Sketching a Sinusoid: Step-by-Step</h3>

<ol>
<li>Identify \\(A\\), \\(B\\), \\(C\\), \\(D\\).</li>
<li>Draw the midline \\(y = D\\).</li>
<li>Mark the amplitude: \\(y = D + |A|\\) (max) and \\(y = D - |A|\\) (min).</li>
<li>Find the period \\(T = 2\\pi/|B|\\) and divide one period into four equal parts.</li>
<li>Plot the five key points (start, quarter, half, three-quarter, end) and connect smoothly.</li>
</ol>

<div class="env-block example">
<div class="env-title">Example 8.2.3</div>
<div class="env-body">
<p>Sketch \\(y = 2\\sin(\\pi x) + 1\\) for one complete period.</p>
<ul>
<li>\\(A = 2\\), \\(B = \\pi\\), \\(C = 0\\), \\(D = 1\\).</li>
<li>Period: \\(2\\pi/\\pi = 2\\).</li>
<li>Key \\(x\\)-values: \\(0, 0.5, 1, 1.5, 2\\).</li>
<li>Key \\(y\\)-values: \\(1, 3, 1, -1, 1\\).</li>
</ul>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-sinusoid-params"></div>

<div class="viz-placeholder" data-viz="viz-sinusoid-builder"></div>
`,
            exercises: [
                {
                    question: 'Find the amplitude and period of \\(y = 4\\sin(3x)\\).',
                    hint: 'Compare with \\(y = A\\sin(Bx)\\).',
                    solution: 'Amplitude = \\(|4| = 4\\). Period = \\(2\\pi/3\\).'
                },
                {
                    question: 'Find the phase shift and midline of \\(y = \\cos(x - \\pi/4) + 3\\).',
                    hint: 'The form is \\(y = \\cos(x - C) + D\\).',
                    solution: 'Phase shift = \\(\\pi/4\\) to the right. Midline: \\(y = 3\\).'
                },
                {
                    question: 'Write an equation for a sine curve with amplitude 5, period \\(4\\pi\\), and midline \\(y = -2\\).',
                    hint: 'Period = \\(2\\pi/B\\), so \\(B = 2\\pi/(4\\pi) = 1/2\\).',
                    solution: '\\(y = 5\\sin\\!\\left(\\frac{x}{2}\\right) - 2\\).'
                },
                {
                    question: 'The function \\(y = -3\\cos(2\\pi x) + 1\\) has what period?',
                    hint: 'Use period = \\(2\\pi / |B|\\) with \\(B = 2\\pi\\).',
                    solution: 'Period = \\(2\\pi / (2\\pi) = 1\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-sinusoid-params',
                    title: 'Sinusoidal Parameter Explorer',
                    description: 'Adjust amplitude (A), frequency (B), phase shift (C), and vertical shift (D) to see how they transform the sine curve.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var A = 1, B = 1, C = 0, D = 0;

                        VizEngine.createSlider(controls, 'A (amplitude)', -3, 3, A, 0.25, function(v) { A = v; draw(); });
                        VizEngine.createSlider(controls, 'B (frequency)', 0.25, 4, B, 0.25, function(v) { B = v; draw(); });
                        VizEngine.createSlider(controls, 'C (phase shift)', -3.14, 3.14, C, 0.1, function(v) { C = v; draw(); });
                        VizEngine.createSlider(controls, 'D (vert shift)', -3, 3, D, 0.25, function(v) { D = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Reference sine
                            viz.drawFunction(function(x) { return Math.sin(x); }, -4 * Math.PI, 4 * Math.PI, viz.colors.text + '33', 1);

                            // Transformed sine
                            viz.drawFunction(function(x) { return A * Math.sin(B * (x - C)) + D; }, -4 * Math.PI, 4 * Math.PI, viz.colors.blue, 2.5);

                            // Midline
                            if (D !== 0) {
                                viz.drawSegment(-15, D, 15, D, viz.colors.orange + '66', 1, true);
                                viz.drawText('midline y = ' + D.toFixed(1), -4, D + 0.4, viz.colors.orange, 11);
                            }

                            var period = (2 * Math.PI / Math.abs(B)).toFixed(2);
                            viz.screenText('y = ' + A.toFixed(1) + ' sin(' + B.toFixed(2) + '(x - ' + C.toFixed(1) + ')) + ' + D.toFixed(1), viz.width / 2, 16, viz.colors.blue, 13);
                            viz.screenText('Amplitude: ' + Math.abs(A).toFixed(2) + '  |  Period: ' + period + '  |  Phase: ' + C.toFixed(1) + '  |  Midline: y = ' + D.toFixed(1), viz.width / 2, viz.height - 12, viz.colors.white, 11);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-sinusoid-builder',
                    title: 'Match the Sinusoid',
                    description: 'A target curve is shown in orange. Adjust the sliders to match it with the blue curve. Try to get all parameters right!',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: null, originY: null });
                        var ctx = viz.ctx;

                        // Random target
                        var tA = [1, 1.5, 2, 2.5, 3][Math.floor(Math.random() * 5)];
                        var tB = [0.5, 1, 1.5, 2][Math.floor(Math.random() * 4)];
                        var tD = [-1, 0, 1, 2][Math.floor(Math.random() * 4)];
                        var A = 1, B = 1, D = 0;

                        VizEngine.createSlider(controls, 'A', 0.5, 3, A, 0.25, function(v) { A = v; draw(); });
                        VizEngine.createSlider(controls, 'B', 0.25, 3, B, 0.25, function(v) { B = v; draw(); });
                        VizEngine.createSlider(controls, 'D', -3, 3, D, 0.5, function(v) { D = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Target
                            viz.drawFunction(function(x) { return tA * Math.sin(tB * x) + tD; }, -12, 12, viz.colors.orange, 2);
                            // User
                            viz.drawFunction(function(x) { return A * Math.sin(B * x) + D; }, -12, 12, viz.colors.blue, 2.5);

                            var match = (Math.abs(A - tA) < 0.3 && Math.abs(B - tB) < 0.3 && Math.abs(D - tD) < 0.6);
                            if (match) {
                                viz.screenText('Great match!', viz.width / 2, 20, viz.colors.green, 16);
                            } else {
                                viz.screenText('Adjust to match the orange curve', viz.width / 2, 20, viz.colors.text, 13);
                            }

                            viz.screenText('Your curve (blue): y = ' + A.toFixed(1) + ' sin(' + B.toFixed(2) + ' x) + ' + D.toFixed(1), viz.width / 2, viz.height - 12, viz.colors.blue, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 3: Tangent & Reciprocal Functions
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch08-sec03',
            title: 'Tangent & Reciprocal Functions',
            content: `
<h2>8.3 Tangent & Reciprocal Functions</h2>

<p class="section-roadmap"><em>In this section you will learn the graphs of tangent, cotangent, secant, and cosecant, including their periods, asymptotes, and domains.</em></p>

<h3>The Tangent Function</h3>

<div class="env-block definition">
<div class="env-title">Tangent</div>
<div class="env-body">
\\[
\\tan x = \\frac{\\sin x}{\\cos x}
\\]
<ul>
<li><strong>Domain</strong>: all \\(x \\neq \\frac{\\pi}{2} + n\\pi\\) (where \\(\\cos x = 0\\)).</li>
<li><strong>Period</strong>: \\(\\pi\\).</li>
<li><strong>Range</strong>: \\((-\\infty, \\infty)\\).</li>
<li>Vertical asymptotes at \\(x = \\pm\\frac{\\pi}{2}, \\pm\\frac{3\\pi}{2}, \\ldots\\)</li>
</ul>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 8.3.1</div>
<div class="env-body">
<p>Sketch \\(y = \\tan(x)\\) on \\((-\\pi/2, \\pi/2)\\).</p>
<p>The function starts from \\(-\\infty\\) (near \\(-\\pi/2\\)), passes through (0, 0), and rises to \\(+\\infty\\) (near \\(\\pi/2\\)).</p>
</div>
</div>

<h3>Reciprocal Functions</h3>

<div class="env-block definition">
<div class="env-title">Secant, Cosecant, Cotangent</div>
<div class="env-body">
\\[
\\sec x = \\frac{1}{\\cos x}, \\qquad \\csc x = \\frac{1}{\\sin x}, \\qquad \\cot x = \\frac{\\cos x}{\\sin x}.
\\]
<ul>
<li>\\(\\sec x\\) and \\(\\csc x\\) have range \\((-\\infty, -1] \\cup [1, \\infty)\\) and period \\(2\\pi\\).</li>
<li>\\(\\cot x\\) has period \\(\\pi\\) and vertical asymptotes where \\(\\sin x = 0\\).</li>
</ul>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 8.3.2</div>
<div class="env-body">
<p>Find the vertical asymptotes and period of \\(y = \\tan(x/2)\\).</p>
<p>Period: \\(\\pi/|B| = \\pi/(1/2) = 2\\pi\\).</p>
<p>Asymptotes: \\(\\cos(x/2) = 0\\) when \\(x/2 = \\pi/2 + n\\pi\\), so \\(x = \\pi + 2n\\pi\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 8.3.3</div>
<div class="env-body">
<p>How are \\(\\sec x\\) and \\(\\cos x\\) related graphically?</p>
<p>Where \\(\\cos x = 1\\), \\(\\sec x = 1\\). Where \\(\\cos x = -1\\), \\(\\sec x = -1\\). Where \\(\\cos x = 0\\), \\(\\sec x\\) has a vertical asymptote. The \\(\\sec x\\) graph consists of U-shaped and inverted-U-shaped branches between the asymptotes.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-tan-graph"></div>

<div class="viz-placeholder" data-viz="viz-recip-functions"></div>
`,
            exercises: [
                {
                    question: 'What is the period of \\(y = \\tan(2x)\\)?',
                    hint: 'The period of \\(\\tan(Bx)\\) is \\(\\pi/|B|\\).',
                    solution: 'Period = \\(\\pi/2\\).'
                },
                {
                    question: 'Find the vertical asymptotes of \\(y = \\tan x\\) on \\([-2\\pi, 2\\pi]\\).',
                    hint: 'Asymptotes occur where \\(\\cos x = 0\\).',
                    solution: 'At \\(x = -\\frac{3\\pi}{2}, -\\frac{\\pi}{2}, \\frac{\\pi}{2}, \\frac{3\\pi}{2}\\).'
                },
                {
                    question: 'What is the domain of \\(y = \\csc x\\)?',
                    hint: '\\(\\csc x = 1/\\sin x\\), so exclude where \\(\\sin x = 0\\).',
                    solution: 'All real numbers except \\(x = n\\pi\\) for integer \\(n\\).'
                },
                {
                    question: 'True or false: \\(\\sec^2 x = 1 + \\tan^2 x\\).',
                    hint: 'Divide the Pythagorean identity \\(\\cos^2 x + \\sin^2 x = 1\\) by \\(\\cos^2 x\\).',
                    solution: 'True. Dividing \\(\\cos^2 x + \\sin^2 x = 1\\) by \\(\\cos^2 x\\) gives \\(1 + \\tan^2 x = \\sec^2 x\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-tan-graph',
                    title: 'The Tangent Function',
                    description: 'See the graph of \\(y = A\\tan(Bx)\\). Notice the vertical asymptotes and the period \\(\\pi/|B|\\).',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var A = 1, B = 1;

                        VizEngine.createSlider(controls, 'A', 0.5, 3, A, 0.25, function(v) { A = v; draw(); });
                        VizEngine.createSlider(controls, 'B', 0.5, 3, B, 0.25, function(v) { B = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var period = Math.PI / Math.abs(B);

                            // Draw asymptotes
                            for (var n = -5; n <= 5; n++) {
                                var asym = (n + 0.5) * Math.PI / B;
                                var pt = viz.toScreen(asym, 0);
                                ctx.strokeStyle = viz.colors.red + '44';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath(); ctx.moveTo(pt[0], 0); ctx.lineTo(pt[0], viz.height); ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Draw tangent in pieces
                            for (var seg = -5; seg <= 5; seg++) {
                                var lo = (seg - 0.48) * Math.PI / B;
                                var hi = (seg + 0.48) * Math.PI / B;
                                viz.drawFunction(function(x) {
                                    var val = A * Math.tan(B * x);
                                    return (Math.abs(val) > 15) ? NaN : val;
                                }, lo, hi, viz.colors.blue, 2.5);
                            }

                            viz.screenText('y = ' + A.toFixed(1) + ' tan(' + B.toFixed(2) + 'x)   |   Period = \u03c0/' + B.toFixed(2) + ' = ' + period.toFixed(2), viz.width / 2, viz.height - 12, viz.colors.white, 12);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-recip-functions',
                    title: 'Reciprocal Trig Functions',
                    description: 'Choose a function to display: secant, cosecant, or cotangent. The parent function (cos, sin, or tan) is shown as a dashed reference.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var fnChoice = 'sec';

                        VizEngine.createSelect(controls, 'function', ['sec', 'csc', 'cot'], function(v) { fnChoice = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var parentFn, recipFn, parentName, recipName, asymCheck;

                            if (fnChoice === 'sec') {
                                parentFn = Math.cos;
                                recipFn = function(x) { var c = Math.cos(x); return Math.abs(c) < 0.02 ? NaN : 1/c; };
                                parentName = 'cos x'; recipName = 'sec x';
                                asymCheck = function(x) { return Math.abs(Math.cos(x)) < 0.05; };
                            } else if (fnChoice === 'csc') {
                                parentFn = Math.sin;
                                recipFn = function(x) { var s = Math.sin(x); return Math.abs(s) < 0.02 ? NaN : 1/s; };
                                parentName = 'sin x'; recipName = 'csc x';
                                asymCheck = function(x) { return Math.abs(Math.sin(x)) < 0.05; };
                            } else {
                                parentFn = Math.tan;
                                recipFn = function(x) { var s = Math.sin(x); return Math.abs(s) < 0.02 ? NaN : Math.cos(x)/s; };
                                parentName = 'tan x'; recipName = 'cot x';
                                asymCheck = function(x) { return Math.abs(Math.sin(x)) < 0.05; };
                            }

                            // Parent function (dashed)
                            ctx.setLineDash([5, 4]);
                            viz.drawFunction(function(x) {
                                var v = parentFn(x);
                                return Math.abs(v) > 10 ? NaN : v;
                            }, -3 * Math.PI, 3 * Math.PI, viz.colors.text + '55', 1.5);
                            ctx.setLineDash([]);

                            // Reciprocal function
                            viz.drawFunction(function(x) {
                                var v = recipFn(x);
                                return (v === null || !isFinite(v) || Math.abs(v) > 10) ? NaN : v;
                            }, -3 * Math.PI, 3 * Math.PI, viz.colors.teal, 2.5);

                            viz.screenText('Solid: y = ' + recipName + '   Dashed: y = ' + parentName, viz.width / 2, viz.height - 12, viz.colors.white, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 4: Applications (Harmonic Motion)
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch08-sec04',
            title: 'Applications: Harmonic Motion',
            content: `
<h2>8.4 Applications: Harmonic Motion</h2>

<p class="section-roadmap"><em>In this section you will model real-world periodic phenomena, including springs, pendulums, and other oscillating systems, using sinusoidal functions.</em></p>

<div class="env-block definition">
<div class="env-title">Simple Harmonic Motion</div>
<div class="env-body">
<p>An object oscillating about an equilibrium position follows</p>
\\[
d(t) = A \\cos(\\omega t + \\phi)
\\]
<p>where \\(A\\) is the amplitude (max displacement), \\(\\omega = 2\\pi/T\\) is the angular frequency, \\(T\\) is the period, and \\(\\phi\\) is the phase angle.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 8.4.1 (Spring)</div>
<div class="env-body">
<p>A mass on a spring is pulled 6 cm from equilibrium and released. It completes one oscillation every 0.5 seconds. Write a model.</p>
<p>Amplitude: \\(A = 6\\). Period: \\(T = 0.5\\), so \\(\\omega = 2\\pi/0.5 = 4\\pi\\). Released from max displacement, so \\(\\phi = 0\\):</p>
\\[
d(t) = 6\\cos(4\\pi t).
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 8.4.2 (Temperature)</div>
<div class="env-body">
<p>The average daily temperature in a city varies from 40\u00b0F in January to 80\u00b0F in July. Model the temperature as a function of months \\(t\\) (January = 0).</p>
<p>Amplitude: \\((80-40)/2 = 20\\). Midline: \\((80+40)/2 = 60\\). Period: 12 months, so \\(B = 2\\pi/12 = \\pi/6\\). Max at \\(t = 6\\), so use cosine shifted right by 6:</p>
\\[
T(t) = 20\\cos\\!\\left(\\frac{\\pi}{6}(t - 6)\\right) + 60.
\\]
</div>
</div>

<div class="viz-placeholder" data-viz="viz-spring-mass"></div>

<div class="viz-placeholder" data-viz="viz-temp-model"></div>
`,
            exercises: [
                {
                    question: 'A pendulum has a period of 2 seconds and swings 10 cm from center. Write a cosine model.',
                    hint: '\\(\\omega = 2\\pi/T = \\pi\\). Amplitude is 10.',
                    solution: '\\(d(t) = 10\\cos(\\pi t)\\).'
                },
                {
                    question: 'A Ferris wheel has radius 25 m, center at 30 m height, and period 3 minutes. Write a model for height \\(h(t)\\) if the rider starts at the bottom.',
                    hint: 'Starting at the bottom means minimum at \\(t = 0\\). Use \\(-\\cos\\).',
                    solution: '\\(h(t) = -25\\cos\\!\\left(\\frac{2\\pi}{3}t\\right) + 30\\). At \\(t=0\\): \\(h = -25 + 30 = 5\\) m (bottom). \\(\\checkmark\\)'
                },
                {
                    question: 'The displacement of a vibrating string is \\(d(t) = 0.03\\sin(880\\pi t)\\). Find the frequency (oscillations per second).',
                    hint: 'Frequency \\(f = \\omega/(2\\pi)\\) where \\(\\omega = 880\\pi\\).',
                    solution: '\\(f = 880\\pi / (2\\pi) = 440\\) Hz. This is the note A above middle C!'
                },
                {
                    question: 'A buoy bobs up and down. Its height above the water line is \\(h(t) = 1.5\\sin(\\pi t/3)\\) meters. What is the period and when is the buoy first at its highest point?',
                    hint: 'Period = \\(2\\pi / (\\pi/3)\\). Highest when \\(\\sin = 1\\).',
                    solution: 'Period = \\(2\\pi \\cdot 3/\\pi = 6\\) seconds. Highest when \\(\\pi t/3 = \\pi/2\\), so \\(t = 1.5\\) seconds.'
                }
            ],
            visualizations: [
                {
                    id: 'viz-spring-mass',
                    title: 'Spring-Mass Harmonic Motion',
                    description: 'Watch a mass oscillate on a spring. The graph on the right traces the displacement over time. Adjust amplitude and frequency.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var amp = 50, freq = 2, t = 0;
                        var running = true;

                        VizEngine.createSlider(controls, 'amplitude', 10, 80, amp, 5, function(v) { amp = v; });
                        VizEngine.createSlider(controls, 'frequency', 0.5, 5, freq, 0.5, function(v) { freq = v; });
                        VizEngine.createButton(controls, 'Play / Pause', function() { running = !running; });

                        function frame() {
                            if (running) t += 0.03;

                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var springX = W * 0.18, springCy = H / 2;
                            var omega = 2 * Math.PI * freq;
                            var disp = amp * Math.cos(omega * t);

                            // Spring (zigzag)
                            var topY = 30, massY = springCy + disp;
                            var nCoils = 12;
                            ctx.strokeStyle = viz.colors.text + '88'; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(springX, topY);
                            for (var i = 1; i <= nCoils; i++) {
                                var cy2 = topY + (massY - topY - 20) * i / nCoils;
                                var xOff = (i % 2 === 0) ? 15 : -15;
                                ctx.lineTo(springX + xOff, cy2);
                            }
                            ctx.lineTo(springX, massY - 10);
                            ctx.stroke();

                            // Mass
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(springX - 20, massY - 10, 40, 30);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('m', springX, massY + 5);

                            // Equilibrium line
                            ctx.strokeStyle = viz.colors.green + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(springX - 35, springCy); ctx.lineTo(springX + 35, springCy); ctx.stroke();
                            ctx.setLineDash([]);

                            // Wall
                            ctx.fillStyle = viz.colors.text + '44';
                            ctx.fillRect(springX - 30, 15, 60, 18);

                            // --- Graph on right ---
                            var gLeft = W * 0.38, gRight = W - 20;
                            var gTop = 30, gBot = H - 30;
                            var gW = gRight - gLeft, gH = gBot - gTop;
                            var gCy = gTop + gH / 2;

                            ctx.strokeStyle = viz.colors.axis + '44'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(gLeft, gCy); ctx.lineTo(gRight, gCy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(gLeft, gTop); ctx.lineTo(gLeft, gBot); ctx.stroke();

                            // Plot displacement
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            var tWindow = 4;
                            for (var i2 = 0; i2 <= 300; i2++) {
                                var tPlot = (i2 / 300) * tWindow;
                                var dPlot = amp * Math.cos(omega * (t - tWindow + tPlot));
                                var gx = gLeft + (i2 / 300) * gW;
                                var gy = gCy - (dPlot / 100) * gH * 0.45;
                                i2 === 0 ? ctx.moveTo(gx, gy) : ctx.lineTo(gx, gy);
                            }
                            ctx.stroke();

                            // Current point
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(gRight, gCy - (disp / 100) * gH * 0.45, 5, 0, Math.PI * 2); ctx.fill();

                            viz.screenText('d(t) = ' + amp + ' cos(' + (omega).toFixed(1) + ' t)', gLeft + gW / 2, 16, viz.colors.blue, 12);
                            viz.screenText('Displacement: ' + disp.toFixed(1) + ' units', gLeft + gW / 2, H - 10, viz.colors.orange, 12);
                        }

                        viz.animate(frame);
                        return viz;
                    }
                },
                {
                    id: 'viz-temp-model',
                    title: 'Seasonal Temperature Model',
                    description: 'Model average monthly temperature with a sinusoidal function. Adjust the high, low, and peak month to see the fit.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var high = 85, low = 35, peakMonth = 7;

                        VizEngine.createSlider(controls, 'high temp (\u00b0F)', 60, 110, high, 1, function(v) { high = v; draw(); });
                        VizEngine.createSlider(controls, 'low temp (\u00b0F)', 0, 50, low, 1, function(v) { low = v; draw(); });
                        VizEngine.createSlider(controls, 'peak month', 1, 12, peakMonth, 1, function(v) { peakMonth = v; draw(); });

                        var months = ['J','F','M','A','M','J','J','A','S','O','N','D'];

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var margin = { left: 60, right: 20, top: 40, bottom: 50 };
                            var plotW = W - margin.left - margin.right;
                            var plotH = H - margin.top - margin.bottom;

                            var amp = (high - low) / 2;
                            var midline = (high + low) / 2;

                            function mToX(m) { return margin.left + ((m - 1) / 11) * plotW; }
                            function tToY(temp) { return margin.top + (1 - (temp - (low - 10)) / (high - low + 20)) * plotH; }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(margin.left, margin.top);
                            ctx.lineTo(margin.left, margin.top + plotH);
                            ctx.lineTo(margin.left + plotW, margin.top + plotH);
                            ctx.stroke();

                            // Month labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var m = 1; m <= 12; m++) {
                                ctx.fillText(months[m-1], mToX(m), margin.top + plotH + 6);
                            }

                            // Temp labels
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (var t2 = Math.ceil((low - 10) / 10) * 10; t2 <= high + 10; t2 += 10) {
                                var ty = tToY(t2);
                                if (ty > margin.top && ty < margin.top + plotH) {
                                    ctx.fillText(t2 + '\u00b0', margin.left - 5, ty);
                                    ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                    ctx.beginPath(); ctx.moveTo(margin.left, ty); ctx.lineTo(margin.left + plotW, ty); ctx.stroke();
                                }
                            }

                            // Sinusoidal curve
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var month = 1 + (i / 200) * 11;
                                var temp = amp * Math.cos(2 * Math.PI / 12 * (month - peakMonth)) + midline;
                                var px = mToX(month), py = tToY(temp);
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Midline
                            ctx.strokeStyle = viz.colors.green + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(margin.left, tToY(midline)); ctx.lineTo(margin.left + plotW, tToY(midline)); ctx.stroke();
                            ctx.setLineDash([]);

                            // Points for each month
                            for (var m2 = 1; m2 <= 12; m2++) {
                                var temp2 = amp * Math.cos(2 * Math.PI / 12 * (m2 - peakMonth)) + midline;
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.arc(mToX(m2), tToY(temp2), 4, 0, Math.PI * 2); ctx.fill();
                            }

                            viz.screenText('T(t) = ' + amp.toFixed(0) + ' cos(2\u03c0/12 (t - ' + peakMonth + ')) + ' + midline.toFixed(0), W / 2, 18, viz.colors.orange, 13);
                            viz.screenText('Amp: ' + amp.toFixed(0) + '\u00b0  |  Midline: ' + midline.toFixed(0) + '\u00b0  |  Peak: month ' + peakMonth, W / 2, H - 10, viz.colors.white, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        }
    ]
});
