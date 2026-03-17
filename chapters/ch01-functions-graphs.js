// === Chapter 1: Functions & Their Graphs ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch01',
    number: 1,
    title: 'Functions & Their Graphs',
    subtitle: 'What functions are, how to find their domain and range, toolkit graphs, and piecewise definitions',
    sections: [

        // ============================================================
        // SECTION 1: What Is a Function?
        // ============================================================
        {
            id: 'ch01-sec01',
            title: 'What Is a Function?',
            content: `
<h2>What Is a Function?</h2>

<div class="env-block intuition">
<div class="env-title">The Machine Analogy</div>
<div class="env-body"><p>A function is like a machine: you feed in an input, the machine does something, and out comes exactly one output. The key word is <strong>exactly one</strong>. For each input, there must be a single, unambiguous output. A machine that sometimes gives you two different outputs for the same input is broken; it is not a function.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition (Function)</div>
<div class="env-body"><p>A <strong>function</strong> \\(f\\) from a set \\(A\\) to a set \\(B\\) is a rule that assigns to each element \\(x \\in A\\) exactly one element \\(f(x) \\in B\\). We write \\(f: A \\to B\\).</p>
<ul>
<li>\\(x\\) is the <strong>input</strong> (independent variable)</li>
<li>\\(f(x)\\) is the <strong>output</strong> (dependent variable)</li>
<li>\\(A\\) is the <strong>domain</strong>, \\(B\\) is the <strong>codomain</strong></li>
</ul></div>
</div>

<h3>The Vertical Line Test</h3>
<p>A curve in the \\(xy\\)-plane is the graph of a function if and only if every vertical line intersects the curve at most once.</p>

<div class="viz-placeholder" data-viz="viz-vertical-line-test"></div>

<div class="env-block example">
<div class="env-title">Example (Evaluating a Function)</div>
<div class="env-body"><p>Let \\(f(x) = x^2 - 3x + 1\\). Find \\(f(2)\\) and \\(f(-1)\\).</p>
<p><strong>Solution.</strong></p>
<ul>
<li>\\(f(2) = (2)^2 - 3(2) + 1 = 4 - 6 + 1 = -1\\)</li>
<li>\\(f(-1) = (-1)^2 - 3(-1) + 1 = 1 + 3 + 1 = 5\\)</li>
</ul></div>
</div>

<div class="env-block remark">
<div class="env-title">Function Notation</div>
<div class="env-body"><p>\\(f(x)\\) does not mean "\\(f\\) times \\(x\\)." It means "the value of the function \\(f\\) at the input \\(x\\)." Different letters like \\(g\\), \\(h\\), \\(F\\) can name different functions.</p></div>
</div>

<h3>Difference Quotient</h3>
<p>The <strong>difference quotient</strong> measures the average rate of change of a function over an interval. It is a central concept that bridges algebra and calculus:</p>
\\[\\frac{f(x+h) - f(x)}{h}, \\quad h \\neq 0\\]

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Find the difference quotient of \\(f(x) = x^2\\).</p>
<p><strong>Solution.</strong> \\(\\frac{(x+h)^2 - x^2}{h} = \\frac{x^2 + 2xh + h^2 - x^2}{h} = \\frac{2xh + h^2}{h} = 2x + h\\).</p>
<p>As \\(h \\to 0\\), this approaches \\(2x\\), which is the slope of the tangent line (the derivative, studied in calculus).</p></div>
</div>

<h3>Ways to Represent a Function</h3>
<p>Functions can be described in four main ways:</p>
<ol>
<li><strong>Algebraically</strong>: a formula like \\(f(x) = x^2 + 1\\)</li>
<li><strong>Graphically</strong>: a curve in the \\(xy\\)-plane</li>
<li><strong>Numerically</strong>: a table of input-output pairs</li>
<li><strong>Verbally</strong>: a description in words (e.g., "the sales tax on an item")</li>
</ol>

<div class="env-block example">
<div class="env-title">Example (From a Table)</div>
<div class="env-body">
<table style="width:80%;border-collapse:collapse;margin:0.5rem auto;">
<tr style="background:#1a1a40;">
<th style="padding:6px;border:1px solid #30363d;">\\(x\\)</th>
<td style="padding:6px;border:1px solid #30363d;">1</td>
<td style="padding:6px;border:1px solid #30363d;">2</td>
<td style="padding:6px;border:1px solid #30363d;">3</td>
<td style="padding:6px;border:1px solid #30363d;">4</td>
<td style="padding:6px;border:1px solid #30363d;">5</td>
</tr>
<tr>
<th style="padding:6px;border:1px solid #30363d;">\\(f(x)\\)</th>
<td style="padding:6px;border:1px solid #30363d;">3</td>
<td style="padding:6px;border:1px solid #30363d;">5</td>
<td style="padding:6px;border:1px solid #30363d;">7</td>
<td style="padding:6px;border:1px solid #30363d;">9</td>
<td style="padding:6px;border:1px solid #30363d;">11</td>
</tr>
</table>
<p>This table defines a function: each input has exactly one output. The pattern suggests \\(f(x) = 2x + 1\\), which you can verify: \\(f(1) = 3\\), \\(f(2) = 5\\), etc.</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Not Every Table Gives a Formula</div>
<div class="env-body"><p>Some functions are defined only by their table (for instance, experimental data). You can still talk about their domain (the listed inputs) and range (the listed outputs) even without a formula.</p></div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-vertical-line-test',
                    title: 'Vertical Line Test',
                    description: 'Drag the vertical line across. A parabola passes the test (function), but a circle does not.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, height: 340 });
                        var testX = viz.addDraggable('vl', 1, 0, viz.colors.yellow, 8);
                        var showCircle = false;

                        VizEngine.createButton(controls, 'Show Parabola (Function)', function() { showCircle = false; });
                        VizEngine.createButton(controls, 'Show Circle (Not a Function)', function() { showCircle = true; });

                        function draw() {
                            testX.y = 0;
                            testX.x = Math.max(-5, Math.min(5, testX.x));
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var vx = testX.x;

                            if (!showCircle) {
                                // Draw parabola y = x^2/4
                                viz.drawFunction(function(x) { return x * x / 4; }, -5, 5, viz.colors.blue, 2.5);

                                // Intersection
                                var yHit = vx * vx / 4;
                                viz.drawPoint(vx, yHit, viz.colors.green, '', 6);

                                // Vertical line
                                var sxV = viz.originX + vx * viz.scale;
                                ctx.strokeStyle = viz.colors.yellow + '88'; ctx.lineWidth = 2;
                                ctx.setLineDash([5, 4]);
                                ctx.beginPath(); ctx.moveTo(sxV, 0); ctx.lineTo(sxV, viz.height); ctx.stroke();
                                ctx.setLineDash([]);

                                // Status
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('\u2713 PASSES: 1 intersection point', viz.width / 2, 25);
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('y = x\u00B2/4 is a function', viz.width / 2, 45);

                                // Input-output annotation
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('Input x = ' + vx.toFixed(2) + '  \u2192  Output y = ' + (vx*vx/4).toFixed(2), viz.width / 2, 65);

                            } else {
                                // Draw circle x^2 + y^2 = 4
                                viz.drawCircle(0, 0, 2, null, viz.colors.orange, 2.5);

                                // Vertical line
                                var sxV2 = viz.originX + vx * viz.scale;
                                ctx.strokeStyle = viz.colors.yellow + '88'; ctx.lineWidth = 2;
                                ctx.setLineDash([5, 4]);
                                ctx.beginPath(); ctx.moveTo(sxV2, 0); ctx.lineTo(sxV2, viz.height); ctx.stroke();
                                ctx.setLineDash([]);

                                // Intersections with circle
                                var disc = 4 - vx * vx;
                                if (disc > 0) {
                                    var yTop = Math.sqrt(disc);
                                    viz.drawPoint(vx, yTop, viz.colors.red, '', 6);
                                    viz.drawPoint(vx, -yTop, viz.colors.red, '', 6);

                                    ctx.fillStyle = viz.colors.red;
                                    ctx.font = 'bold 14px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText('\u2717 FAILS: 2 intersection points', viz.width / 2, 25);
                                } else if (Math.abs(disc) < 0.1) {
                                    viz.drawPoint(vx, 0, viz.colors.green, '', 6);
                                    ctx.fillStyle = viz.colors.yellow;
                                    ctx.font = 'bold 14px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText('Tangent: 1 intersection (but fails elsewhere)', viz.width / 2, 25);
                                } else {
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.font = 'bold 14px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText('No intersection at this x', viz.width / 2, 25);
                                }
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('x\u00B2 + y\u00B2 = 4 is NOT a function', viz.width / 2, 45);
                            }
                        }

                        testX.onDrag = function(wx) { testX.x = Math.max(-5, Math.min(5, wx)); testX.y = 0; };
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Let \\(f(x) = x^2 - 4\\). Find the <strong>difference quotient</strong> \\(\\frac{f(x+h)-f(x)}{h}\\) and simplify.',
                    hint: 'Compute \\(f(x+h) = (x+h)^2 - 4\\), subtract \\(f(x) = x^2 - 4\\), then divide by \\(h\\).',
                    solution: '\\(\\frac{(x+h)^2-4-(x^2-4)}{h} = \\frac{x^2+2xh+h^2-4-x^2+4}{h} = \\frac{2xh+h^2}{h} = 2x + h\\).'
                },
                {
                    question: 'Let \\(g(x) = 2x^2 - x + 3\\). Evaluate \\(g(0)\\), \\(g(-2)\\), and \\(g(a+1)\\).',
                    hint: 'Substitute each value into the expression and simplify.',
                    solution: '\\(g(0) = 3\\). \\(g(-2) = 2(4) - (-2) + 3 = 8 + 2 + 3 = 13\\). \\(g(a+1) = 2(a+1)^2 - (a+1) + 3 = 2a^2 + 4a + 2 - a - 1 + 3 = 2a^2 + 3a + 4\\).'
                },
                {
                    question: 'Does the equation \\(x^2 + y^2 = 9\\) define \\(y\\) as a function of \\(x\\)? Explain using the vertical line test.',
                    hint: 'Can a vertical line at, say, \\(x = 0\\) hit the circle in two places?',
                    solution: 'No. At \\(x = 0\\), \\(y = \\pm 3\\), so the vertical line \\(x = 0\\) hits the circle at two points. The vertical line test fails.'
                },
                {
                    question: 'If \\(f(x) = \\frac{x+1}{x-2}\\), find \\(f(3)\\) and \\(f(0)\\).',
                    hint: 'Just plug in and simplify the fraction.',
                    solution: '\\(f(3) = \\frac{3+1}{3-2} = 4\\). \\(f(0) = \\frac{0+1}{0-2} = -\\frac{1}{2}\\).'
                },
                {
                    question: 'A function \\(f\\) satisfies \\(f(1) = 5\\) and \\(f(1) = 7\\). Is this possible? Why or why not?',
                    hint: 'Recall: for each input, how many outputs can a function produce?',
                    solution: 'Not possible. A function assigns <strong>exactly one</strong> output to each input. Having \\(f(1) = 5\\) and \\(f(1) = 7\\) violates the definition of a function.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Domain & Range
        // ============================================================
        {
            id: 'ch01-sec02',
            title: 'Domain & Range',
            content: `
<h2>Domain & Range</h2>

<div class="env-block intuition">
<div class="env-title">Inputs and Outputs</div>
<div class="env-body"><p>The <strong>domain</strong> is the set of all valid inputs. The <strong>range</strong> is the set of all outputs that actually occur. Finding the domain means asking: "What values of \\(x\\) make the formula defined?" Finding the range means asking: "What values of \\(y\\) can actually come out?"</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition</div>
<div class="env-body"><p><strong>Domain:</strong> the set of all \\(x\\)-values for which \\(f(x)\\) is defined.<br>
<strong>Range:</strong> the set of all \\(y\\)-values \\(\\{f(x) : x \\in \\text{domain}\\}\\).</p></div>
</div>

<h3>Common Restrictions</h3>
<ul>
<li><strong>Division by zero:</strong> \\(\\frac{1}{x-3}\\) requires \\(x \\neq 3\\)</li>
<li><strong>Square roots of negatives:</strong> \\(\\sqrt{x+2}\\) requires \\(x + 2 \\geq 0\\), i.e., \\(x \\geq -2\\)</li>
<li><strong>Logarithms of non-positives:</strong> \\(\\ln(x)\\) requires \\(x > 0\\)</li>
</ul>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Find the domain of \\(f(x) = \\frac{\\sqrt{x+1}}{x-4}\\).</p>
<p><strong>Solution.</strong> Need \\(x + 1 \\geq 0\\) (for the square root) and \\(x \\neq 4\\) (to avoid division by zero). So \\(x \\geq -1\\) and \\(x \\neq 4\\). Domain: \\([-1, 4) \\cup (4, \\infty)\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example (Finding the Range)</div>
<div class="env-body"><p>Find the range of \\(f(x) = \\frac{2x + 1}{x - 3}\\).</p>
<p><strong>Solution.</strong> Set \\(y = \\frac{2x + 1}{x - 3}\\) and solve for \\(x\\):</p>
<p>\\(y(x - 3) = 2x + 1 \\Rightarrow yx - 3y = 2x + 1 \\Rightarrow x(y - 2) = 3y + 1 \\Rightarrow x = \\frac{3y + 1}{y - 2}\\)</p>
<p>This is defined for all \\(y \\neq 2\\). So the range is \\((-\\infty, 2) \\cup (2, +\\infty)\\).</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Finding the Range Algebraically</div>
<div class="env-body"><p>To find the range of \\(y = f(x)\\), solve for \\(x\\) in terms of \\(y\\) and determine which \\(y\\) values give valid \\(x\\) values. If this is too difficult, use the graph to read off the range visually.</p></div>
</div>

<h3>Combining Domain Restrictions</h3>
<p>When a function has multiple restrictions, you must satisfy <strong>all of them simultaneously</strong>. Find each restriction separately, then take the intersection.</p>

<div class="env-block example">
<div class="env-title">Example (Multiple Restrictions)</div>
<div class="env-body"><p>Find the domain of \\(f(x) = \\frac{\\sqrt{6 - x}}{\\sqrt{x - 2}}\\).</p>
<p><strong>Solution.</strong></p>
<ul>
<li>Top: \\(6 - x \\geq 0 \\Rightarrow x \\leq 6\\)</li>
<li>Bottom: \\(x - 2 > 0 \\Rightarrow x > 2\\) (strictly positive because we divide by it)</li>
</ul>
<p>Intersection: \\(2 < x \\leq 6\\), i.e., \\((2, 6]\\).</p></div>
</div>

<div class="env-block warning">
<div class="env-title">Common Domain Mistake</div>
<div class="env-body"><p>When a square root appears in a <strong>denominator</strong>, the expression inside must be <strong>strictly positive</strong> (not just non-negative), because you cannot divide by zero. For \\(\\frac{1}{\\sqrt{x}}\\), we need \\(x > 0\\), not \\(x \\geq 0\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-domain-range"></div>
`,
            visualizations: [
                {
                    id: 'viz-domain-range',
                    title: 'Domain & Range Visualizer',
                    description: 'Choose a function from the dropdown. The domain is highlighted on the x-axis and the range on the y-axis.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35, height: 360 });
                        var choice = 0;
                        var funcs = [
                            { name: 'f(x) = sqrt(x)', fn: function(x) { return x >= 0 ? Math.sqrt(x) : NaN; }, dom: '[0, +\u221E)', rng: '[0, +\u221E)', domL: 0, domR: 8, rngL: 0, rngR: 8 },
                            { name: 'f(x) = 1/(x-2)', fn: function(x) { return Math.abs(x - 2) < 0.05 ? NaN : 1 / (x - 2); }, dom: '(-\u221E, 2) \u222A (2, +\u221E)', rng: '(-\u221E, 0) \u222A (0, +\u221E)', domL: -6, domR: 6, rngL: -6, rngR: 6 },
                            { name: 'f(x) = x\u00B2', fn: function(x) { return x * x; }, dom: '(-\u221E, +\u221E)', rng: '[0, +\u221E)', domL: -6, domR: 6, rngL: 0, rngR: 8 },
                            { name: 'f(x) = sqrt(4-x\u00B2)', fn: function(x) { var d = 4 - x * x; return d >= 0 ? Math.sqrt(d) : NaN; }, dom: '[-2, 2]', rng: '[0, 2]', domL: -2, domR: 2, rngL: 0, rngR: 2 }
                        ];

                        VizEngine.createButton(controls, '\u221Ax', function() { choice = 0; });
                        VizEngine.createButton(controls, '1/(x-2)', function() { choice = 1; });
                        VizEngine.createButton(controls, 'x\u00B2', function() { choice = 2; });
                        VizEngine.createButton(controls, '\u221A(4-x\u00B2)', function() { choice = 3; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var f = funcs[choice];

                            // Draw function
                            viz.drawFunction(f.fn, -7, 7, viz.colors.blue, 2.5);

                            // Highlight domain on x-axis
                            var dL = Math.max(-7, f.domL);
                            var dR = Math.min(7, f.domR);
                            var sdL = viz.originX + dL * viz.scale;
                            var sdR = viz.originX + dR * viz.scale;
                            ctx.fillStyle = viz.colors.green + '55';
                            ctx.fillRect(sdL, viz.originY - 3, sdR - sdL, 6);

                            // Highlight range on y-axis
                            var rL = Math.max(-7, f.rngL);
                            var rR = Math.min(7, f.rngR);
                            var srL = viz.originY - rR * viz.scale;
                            var srR = viz.originY - rL * viz.scale;
                            ctx.fillStyle = viz.colors.orange + '55';
                            ctx.fillRect(viz.originX - 3, srL, 6, srR - srL);

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(f.name, viz.width / 2, 20);

                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('Domain: ' + f.dom, viz.width / 2, viz.height - 35);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Range: ' + f.rng, viz.width / 2, viz.height - 15);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Find the domain of \\(f(x) = \\sqrt{5 - x}\\).',
                    hint: 'The expression under the square root must be \\(\\geq 0\\).',
                    solution: '\\(5 - x \\geq 0 \\Rightarrow x \\leq 5\\). Domain: \\((-\\infty, 5]\\).'
                },
                {
                    question: 'Find the domain of \\(g(x) = \\frac{1}{x^2 - 9}\\).',
                    hint: 'Factor the denominator and set it \\(\\neq 0\\).',
                    solution: '\\(x^2 - 9 = (x-3)(x+3) \\neq 0\\), so \\(x \\neq \\pm 3\\). Domain: \\((-\\infty, -3) \\cup (-3, 3) \\cup (3, \\infty)\\).'
                },
                {
                    question: 'Find the range of \\(f(x) = x^2 + 1\\).',
                    hint: 'What is the smallest value \\(x^2\\) can take?',
                    solution: 'Since \\(x^2 \\geq 0\\), the minimum of \\(x^2 + 1\\) is \\(1\\). Range: \\([1, +\\infty)\\).'
                },
                {
                    question: 'Find the domain and range of \\(h(x) = |x - 3|\\).',
                    hint: 'Absolute value is defined for all real numbers. What outputs are possible?',
                    solution: 'Domain: \\((-\\infty, +\\infty)\\) (all reals). Range: \\([0, +\\infty)\\) since absolute value is always \\(\\geq 0\\) and equals 0 when \\(x = 3\\).'
                },
                {
                    question: 'Find the domain of \\(f(x) = \\frac{\\sqrt{x - 2}}{x^2 - 9}\\).',
                    hint: 'You need \\(x - 2 \\geq 0\\) (for the square root) and \\(x^2 - 9 \\neq 0\\) (for the denominator).',
                    solution: '\\(x \\geq 2\\) and \\(x \\neq \\pm 3\\). Since \\(x \\geq 2\\), only \\(x = 3\\) needs to be excluded (\\(-3\\) is already excluded by \\(x \\geq 2\\)). Domain: \\([2, 3) \\cup (3, +\\infty)\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Graphing Toolkit
        // ============================================================
        {
            id: 'ch01-sec03',
            title: 'Graphing Toolkit',
            content: `
<h2>Graphing Toolkit</h2>

<div class="env-block intuition">
<div class="env-title">Know Your Shapes</div>
<div class="env-body"><p>There are a handful of basic functions whose graphs you should know by heart. These are the building blocks from which all other graphs are constructed through transformations (Chapter 2). Learning them now will save you enormous effort later.</p></div>
</div>

<h3>The Toolkit Functions</h3>
<table style="width:100%;border-collapse:collapse;margin:0.5rem 0;">
<tr style="background:#1a1a40;">
<th style="padding:6px;border:1px solid #30363d;">Function</th>
<th style="padding:6px;border:1px solid #30363d;">Formula</th>
<th style="padding:6px;border:1px solid #30363d;">Domain</th>
<th style="padding:6px;border:1px solid #30363d;">Range</th>
</tr>
<tr><td style="padding:6px;border:1px solid #30363d;">Identity</td><td style="padding:6px;border:1px solid #30363d;">\\(f(x) = x\\)</td><td style="padding:6px;border:1px solid #30363d;">\\(\\mathbb{R}\\)</td><td style="padding:6px;border:1px solid #30363d;">\\(\\mathbb{R}\\)</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">Square</td><td style="padding:6px;border:1px solid #30363d;">\\(f(x) = x^2\\)</td><td style="padding:6px;border:1px solid #30363d;">\\(\\mathbb{R}\\)</td><td style="padding:6px;border:1px solid #30363d;">\\([0,\\infty)\\)</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">Square root</td><td style="padding:6px;border:1px solid #30363d;">\\(f(x) = \\sqrt{x}\\)</td><td style="padding:6px;border:1px solid #30363d;">\\([0,\\infty)\\)</td><td style="padding:6px;border:1px solid #30363d;">\\([0,\\infty)\\)</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">Absolute value</td><td style="padding:6px;border:1px solid #30363d;">\\(f(x) = |x|\\)</td><td style="padding:6px;border:1px solid #30363d;">\\(\\mathbb{R}\\)</td><td style="padding:6px;border:1px solid #30363d;">\\([0,\\infty)\\)</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">Cubic</td><td style="padding:6px;border:1px solid #30363d;">\\(f(x) = x^3\\)</td><td style="padding:6px;border:1px solid #30363d;">\\(\\mathbb{R}\\)</td><td style="padding:6px;border:1px solid #30363d;">\\(\\mathbb{R}\\)</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">Reciprocal</td><td style="padding:6px;border:1px solid #30363d;">\\(f(x) = 1/x\\)</td><td style="padding:6px;border:1px solid #30363d;">\\(x\\neq 0\\)</td><td style="padding:6px;border:1px solid #30363d;">\\(y\\neq 0\\)</td></tr>
</table>

<div class="env-block remark">
<div class="env-title">Symmetry of Toolkit Functions</div>
<div class="env-body"><p>Some toolkit functions have special symmetry:</p>
<ul>
<li><strong>Even functions</strong> (symmetric about the \\(y\\)-axis): \\(x^2\\), \\(|x|\\). They satisfy \\(f(-x) = f(x)\\).</li>
<li><strong>Odd functions</strong> (symmetric about the origin): \\(x\\), \\(x^3\\), \\(1/x\\). They satisfy \\(f(-x) = -f(x)\\).</li>
<li>\\(\\sqrt{x}\\) is <strong>neither</strong> even nor odd (its domain is \\([0, \\infty)\\), not symmetric about 0).</li>
</ul></div>
</div>

<h3>Increasing and Decreasing</h3>
<p>A function is <strong>increasing</strong> on an interval if larger inputs always produce larger outputs. It is <strong>decreasing</strong> if larger inputs produce smaller outputs.</p>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>\\(f(x) = x^2\\) is <strong>decreasing</strong> on \\((-\\infty, 0)\\) and <strong>increasing</strong> on \\((0, +\\infty)\\). The vertex \\((0, 0)\\) is a minimum.</p>
<p>\\(g(x) = \\sqrt{x}\\) is <strong>increasing</strong> on its entire domain \\([0, +\\infty)\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-toolkit-graphs"></div>
`,
            visualizations: [
                {
                    id: 'viz-toolkit-graphs',
                    title: 'Toolkit Function Gallery',
                    description: 'Select a toolkit function to see its graph, key points, and properties.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, height: 360 });
                        var choice = 0;
                        var toolkit = [
                            { name: 'Identity: y = x', fn: function(x) { return x; }, color: 'blue', pts: [[-2,-2],[0,0],[1,1],[2,2]] },
                            { name: 'Square: y = x\u00B2', fn: function(x) { return x*x; }, color: 'teal', pts: [[-2,4],[-1,1],[0,0],[1,1],[2,4]] },
                            { name: 'Square root: y = \u221Ax', fn: function(x) { return x >= 0 ? Math.sqrt(x) : NaN; }, color: 'green', pts: [[0,0],[1,1],[4,2]] },
                            { name: 'Absolute value: y = |x|', fn: function(x) { return Math.abs(x); }, color: 'orange', pts: [[-2,2],[-1,1],[0,0],[1,1],[2,2]] },
                            { name: 'Cubic: y = x\u00B3', fn: function(x) { return x*x*x; }, color: 'purple', pts: [[-1,-1],[0,0],[1,1]] },
                            { name: 'Reciprocal: y = 1/x', fn: function(x) { return Math.abs(x) < 0.05 ? NaN : 1/x; }, color: 'red', pts: [[-2,-0.5],[-1,-1],[1,1],[2,0.5]] }
                        ];

                        VizEngine.createButton(controls, 'x', function() { choice = 0; });
                        VizEngine.createButton(controls, 'x\u00B2', function() { choice = 1; });
                        VizEngine.createButton(controls, '\u221Ax', function() { choice = 2; });
                        VizEngine.createButton(controls, '|x|', function() { choice = 3; });
                        VizEngine.createButton(controls, 'x\u00B3', function() { choice = 4; });
                        VizEngine.createButton(controls, '1/x', function() { choice = 5; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var f = toolkit[choice];

                            viz.drawFunction(f.fn, -6, 6, viz.colors[f.color], 3);

                            // Key points
                            for (var i = 0; i < f.pts.length; i++) {
                                var p = f.pts[i];
                                viz.drawPoint(p[0], p[1], viz.colors.white, '(' + p[0] + ', ' + p[1] + ')', 4);
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(f.name, viz.width / 2, 20);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Without graphing technology, sketch \\(f(x) = x^2\\) by plotting points at \\(x = -2, -1, 0, 1, 2\\).',
                    hint: 'Compute \\(f(x)\\) at each point: \\(4, 1, 0, 1, 4\\). The shape is a U-curve (parabola).',
                    solution: 'Points: \\((-2,4), (-1,1), (0,0), (1,1), (2,4)\\). Connecting them gives a parabola opening upward with vertex at the origin.'
                },
                {
                    question: 'What is the domain and range of \\(f(x) = \\frac{1}{x}\\)?',
                    hint: 'What input makes the denominator zero? Can the output ever be zero?',
                    solution: 'Domain: \\((-\\infty, 0) \\cup (0, \\infty)\\) (all reals except 0). Range: \\((-\\infty, 0) \\cup (0, \\infty)\\) (\\(1/x\\) can never equal 0).'
                },
                {
                    question: 'Which toolkit function passes through \\((-1, -1)\\), \\((0, 0)\\), and \\((1, 1)\\)?',
                    hint: 'Which of the six toolkit functions satisfies \\(f(-1)=-1\\), \\(f(0)=0\\), \\(f(1)=1\\)?',
                    solution: 'Both the identity \\(f(x) = x\\) and the cubic \\(f(x) = x^3\\) pass through all three points. However, they differ at other points (e.g., \\(f(2) = 2\\) vs \\(f(2) = 8\\)).'
                },
                {
                    question: 'Is \\(f(x) = \\sqrt{x}\\) defined at \\(x = -4\\)? Explain.',
                    hint: 'Can you take the square root of a negative number (in the reals)?',
                    solution: 'No. \\(\\sqrt{-4}\\) is not a real number. The domain of \\(f(x) = \\sqrt{x}\\) is \\([0, \\infty)\\), and \\(-4\\) is not in this interval.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Piecewise Functions
        // ============================================================
        {
            id: 'ch01-sec04',
            title: 'Piecewise Functions',
            content: `
<h2>Piecewise Functions</h2>

<div class="env-block intuition">
<div class="env-title">Different Rules for Different Regions</div>
<div class="env-body"><p>Sometimes a single formula cannot describe the entire behavior of a function. A <strong>piecewise function</strong> uses different formulas on different parts of its domain. Think of it as a function that "switches rules" depending on where the input lands.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition (Piecewise Function)</div>
<div class="env-body"><p>A piecewise function is defined by different expressions on different intervals:
\\[f(x) = \\begin{cases} \\text{expression}_1 & \\text{if } x \\in I_1 \\\\ \\text{expression}_2 & \\text{if } x \\in I_2 \\\\ \\vdots \\end{cases}\\]
The intervals \\(I_1, I_2, \\ldots\\) should cover the domain without overlapping.</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Real-World Piecewise Functions</div>
<div class="env-body"><p>Piecewise functions model many real situations:</p>
<ul>
<li><strong>Tax brackets:</strong> different tax rates apply to different portions of income</li>
<li><strong>Shipping costs:</strong> the price per item may decrease for larger orders</li>
<li><strong>Speed limits:</strong> different speed limits on different road segments</li>
<li><strong>Cell phone plans:</strong> free minutes up to a limit, then per-minute charges</li>
</ul></div>
</div>

<div class="env-block example">
<div class="env-title">Example (Step Function)</div>
<div class="env-body"><p>The <strong>greatest integer function</strong> (floor function) \\(f(x) = \\lfloor x \\rfloor\\) returns the largest integer \\(\\leq x\\). For example, \\(\\lfloor 2.7 \\rfloor = 2\\), \\(\\lfloor -1.3 \\rfloor = -2\\), \\(\\lfloor 5 \\rfloor = 5\\). This is a piecewise constant function with infinitely many pieces.</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>\\[f(x) = \\begin{cases} -x & \\text{if } x < 0 \\\\ x^2 & \\text{if } 0 \\leq x \\leq 2 \\\\ 4 & \\text{if } x > 2 \\end{cases}\\]
Then \\(f(-3) = -(-3) = 3\\), \\(f(1) = 1^2 = 1\\), \\(f(5) = 4\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-piecewise"></div>

<div class="env-block warning">
<div class="env-title">Watch the Endpoints</div>
<div class="env-body"><p>Pay close attention to whether endpoints are included (\\(\\leq\\)) or excluded (\\(<\\)). This determines whether you draw a filled or open circle at a boundary point, and whether the function is continuous there.</p></div>
</div>

<h3>The Classic Three-Piece Function</h3>
<p>Many real-world situations use three or more pieces. For instance, a tax bracket system, a shipping rate table, or a speed limit that changes along a highway. The visualization below lets you build a custom three-piece function and see it graphed.</p>

<div class="viz-placeholder" data-viz="viz-piecewise-3"></div>
`,
            visualizations: [
                {
                    id: 'viz-piecewise',
                    title: 'Piecewise Function Builder',
                    description: 'Drag the breakpoint and see how a piecewise function is graphed. The left piece is linear, the right piece is quadratic.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35, height: 350 });
                        var breakPt = viz.addDraggable('bp', 1, 0, viz.colors.yellow, 8);
                        var slope = -1;

                        VizEngine.createSlider(controls, 'Left slope', -3, 3, slope, 0.5, function(v) { slope = v; });

                        function draw() {
                            breakPt.y = 0;
                            breakPt.x = Math.max(-4, Math.min(4, Math.round(breakPt.x * 2) / 2));
                            var bp = breakPt.x;

                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Left piece: y = slope * (x - bp) + bp^2 so it meets at breakpoint
                            var bpY = bp * bp;
                            var leftFn = function(x) { return slope * (x - bp) + bpY; };
                            var rightFn = function(x) { return x * x; };

                            // Draw left piece
                            viz.drawFunction(leftFn, -6, bp, viz.colors.blue, 2.5);
                            // Draw right piece
                            viz.drawFunction(rightFn, bp, 6, viz.colors.orange, 2.5);

                            // Breakpoint markers
                            var leftVal = leftFn(bp);
                            var rightVal = rightFn(bp);

                            // Open circle on left (x < bp), filled on right (x >= bp)
                            viz.drawOpenPoint(bp, leftVal, viz.colors.blue, 6);
                            viz.drawPoint(bp, rightVal, viz.colors.orange, '', 6);

                            // Breakpoint line
                            var sxBP = viz.originX + bp * viz.scale;
                            ctx.strokeStyle = viz.colors.yellow + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(sxBP, 0); ctx.lineTo(sxBP, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Breakpoint at x = ' + bp.toFixed(1), viz.width / 2, 20);

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.textAlign = 'left';
                            ctx.fillText('Left: y = ' + slope.toFixed(1) + '(x - ' + bp.toFixed(1) + ') + ' + bpY.toFixed(1) + '  (x < ' + bp.toFixed(1) + ')', 10, viz.height - 35);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Right: y = x\u00B2  (x \u2265 ' + bp.toFixed(1) + ')', 10, viz.height - 15);

                            // Continuity check
                            var continuous = Math.abs(leftVal - rightVal) < 0.01;
                            ctx.textAlign = 'right';
                            ctx.fillStyle = continuous ? viz.colors.green : viz.colors.red;
                            ctx.fillText(continuous ? 'Continuous at breakpoint' : 'Discontinuous (jump = ' + Math.abs(leftVal - rightVal).toFixed(2) + ')', viz.width - 10, viz.height - 15);

                            // Draw dotted lines showing the limit values
                            if (!continuous) {
                                ctx.setLineDash([3, 3]);
                                ctx.strokeStyle = viz.colors.blue + '55'; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(sxBP, viz.originY - leftVal * viz.scale); ctx.lineTo(20, viz.originY - leftVal * viz.scale); ctx.stroke();
                                ctx.strokeStyle = viz.colors.orange + '55';
                                ctx.beginPath(); ctx.moveTo(sxBP, viz.originY - rightVal * viz.scale); ctx.lineTo(20, viz.originY - rightVal * viz.scale); ctx.stroke();
                                ctx.setLineDash([]);

                                // Arrow showing the jump
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5;
                                var jumpTop = Math.min(viz.originY - leftVal * viz.scale, viz.originY - rightVal * viz.scale);
                                var jumpBot = Math.max(viz.originY - leftVal * viz.scale, viz.originY - rightVal * viz.scale);
                                ctx.beginPath(); ctx.moveTo(sxBP + 15, jumpTop); ctx.lineTo(sxBP + 15, jumpBot); ctx.stroke();
                                ctx.fillStyle = viz.colors.red;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('jump', sxBP + 20, (jumpTop + jumpBot) / 2);
                            }
                        }

                        breakPt.onDrag = function(wx) { breakPt.x = Math.max(-4, Math.min(4, wx)); breakPt.y = 0; };
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-piecewise-3',
                    title: 'Three-Piece Function Explorer',
                    description: 'Adjust two breakpoints and three slope values to build a three-piece linear function. Observe continuity/discontinuity at each breakpoint.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 360 });
                        var bp1 = -2, bp2 = 2;
                        var s1 = 1, s2 = 0, s3 = -1;
                        var c1 = 0;

                        VizEngine.createSlider(controls, 'breakpoint 1', -4, 0, bp1, 0.5, function(v) { bp1 = v; });
                        VizEngine.createSlider(controls, 'breakpoint 2', 0.5, 4, bp2, 0.5, function(v) { bp2 = v; });
                        VizEngine.createSlider(controls, 'slope 1 (left)', -3, 3, s1, 0.5, function(v) { s1 = v; });
                        VizEngine.createSlider(controls, 'slope 2 (middle)', -3, 3, s2, 0.5, function(v) { s2 = v; });
                        VizEngine.createSlider(controls, 'slope 3 (right)', -3, 3, s3, 0.5, function(v) { s3 = v; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Ensure bp1 < bp2
                            if (bp1 >= bp2) bp2 = bp1 + 0.5;

                            // Compute y-values for continuity
                            var y1 = s1 * (bp1 - 0) + c1; // value at bp1 from piece 1
                            var y2_start = y1; // piece 2 starts at y1 for continuity
                            var y2_end = y2_start + s2 * (bp2 - bp1);
                            var y3_start = y2_end; // piece 3 starts at y2_end

                            // Three pieces (continuous by construction)
                            var f1 = function(x) { return s1 * x + c1; };
                            var f2 = function(x) { return y2_start + s2 * (x - bp1); };
                            var f3 = function(x) { return y3_start + s3 * (x - bp2); };

                            viz.drawFunction(f1, -7, bp1, viz.colors.blue, 2.5);
                            viz.drawFunction(f2, bp1, bp2, viz.colors.orange, 2.5);
                            viz.drawFunction(f3, bp2, 7, viz.colors.green, 2.5);

                            // Junction points
                            viz.drawPoint(bp1, f1(bp1), viz.colors.yellow, '', 5);
                            viz.drawPoint(bp2, f2(bp2), viz.colors.yellow, '', 5);

                            // VAs
                            var sxBP1 = viz.originX + bp1 * viz.scale;
                            var sxBP2 = viz.originX + bp2 * viz.scale;
                            ctx.strokeStyle = viz.colors.yellow + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(sxBP1, 0); ctx.lineTo(sxBP1, viz.height); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(sxBP2, 0); ctx.lineTo(sxBP2, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Three-piece continuous function', viz.width / 2, 20);
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('slope = ' + s1.toFixed(1), viz.originX + (bp1 - 3) * viz.scale / 2, 40);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('slope = ' + s2.toFixed(1), viz.originX + (bp1 + bp2) * viz.scale / 2, 40);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('slope = ' + s3.toFixed(1), viz.originX + (bp2 + 4) * viz.scale / 2, 40);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Let \\(f(x) = \\begin{cases} 2x + 1 & \\text{if } x < 1 \\\\ 5 - x & \\text{if } x \\geq 1 \\end{cases}\\). Find \\(f(0)\\), \\(f(1)\\), and \\(f(3)\\).',
                    hint: 'Determine which piece to use based on whether the input is less than 1 or at least 1.',
                    solution: '\\(f(0) = 2(0)+1 = 1\\) (use first piece). \\(f(1) = 5-1 = 4\\) (use second piece). \\(f(3) = 5-3 = 2\\) (use second piece).'
                },
                {
                    question: 'Is the function above continuous at \\(x = 1\\)?',
                    hint: 'Check if the left-hand limit equals the right-hand value at \\(x = 1\\).',
                    solution: 'Left limit: as \\(x \\to 1^-\\), \\(f(x) = 2(1)+1 = 3\\). Right value: \\(f(1) = 5-1 = 4\\). Since \\(3 \\neq 4\\), there is a jump discontinuity at \\(x = 1\\).'
                },
                {
                    question: 'Write a piecewise definition for \\(f(x) = |x|\\).',
                    hint: 'Absolute value removes the negative sign. What does that mean for \\(x \\geq 0\\) vs \\(x < 0\\)?',
                    solution: '\\(f(x) = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}\\).'
                },
                {
                    question: 'For \\(g(x) = \\begin{cases} x^2 & \\text{if } x \\leq 2 \\\\ 8 - 2x & \\text{if } x > 2 \\end{cases}\\), find the value of \\(c\\) that would make \\(g\\) continuous at \\(x = 2\\) if the second piece were \\(c - 2x\\).',
                    hint: 'Set the value from the left equal to the value from the right at \\(x = 2\\).',
                    solution: 'From the left: \\(g(2) = 4\\). From the right: \\(c - 2(2) = c - 4\\). For continuity: \\(c - 4 = 4\\), so \\(c = 8\\). (And indeed the given formula uses \\(c = 8\\).)'
                }
            ]
        }
    ]
});
