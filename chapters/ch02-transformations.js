// === Chapter 2: Transformations & Combinations ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch02',
    number: 2,
    title: 'Transformations & Combinations',
    subtitle: 'Shifts, reflections, stretches, function composition, and inverse functions',
    sections: [

        // ============================================================
        // SECTION 1: Shifts (h, k)
        // ============================================================
        {
            id: 'ch02-sec01',
            title: 'Shifts (h, k)',
            content: `
<h2>Shifts (Translations)</h2>

<div class="env-block intuition">
<div class="env-title">Sliding the Graph</div>
<div class="env-body"><p>A <strong>shift</strong> (or translation) moves every point on a graph by the same amount in the same direction. The shape of the graph does not change at all; it just relocates. This is the simplest and most common transformation.</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Horizontal and Vertical Shifts</div>
<div class="env-body"><p>Starting from \\(y = f(x)\\):</p>
<ul>
<li>\\(y = f(x) + k\\): shifts the graph <strong>up</strong> by \\(k\\) (down if \\(k < 0\\))</li>
<li>\\(y = f(x - h)\\): shifts the graph <strong>right</strong> by \\(h\\) (left if \\(h < 0\\))</li>
</ul>
<p>The general shifted form is \\(y = f(x - h) + k\\), which moves the graph right by \\(h\\) and up by \\(k\\).</p></div>
</div>

<div class="env-block warning">
<div class="env-title">The Horizontal Direction Is Counterintuitive</div>
<div class="env-body"><p>\\(f(x - 3)\\) shifts <strong>right</strong> (not left!). Think of it this way: the input \\(x\\) must be 3 larger to produce the same output. So the graph appears to have moved to the right.</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Start with \\(f(x) = x^2\\). Then \\(g(x) = (x - 2)^2 + 3\\) shifts the parabola right 2 and up 3. The vertex moves from \\((0, 0)\\) to \\((2, 3)\\).</p></div>
</div>

<h3>The General Form</h3>
<p>The general shifted and scaled form of a toolkit function is:</p>
\\[y = a \\cdot f(b(x - h)) + k\\]
<p>where:</p>
<ul>
<li>\\(h\\): horizontal shift (right if positive)</li>
<li>\\(k\\): vertical shift (up if positive)</li>
<li>\\(a\\): vertical stretch/compression and possible reflection</li>
<li>\\(b\\): horizontal stretch/compression and possible reflection</li>
</ul>
<p>The <strong>order of operations</strong> matters: typically apply horizontal changes first (inside the function), then vertical changes (outside).</p>

<div class="env-block example">
<div class="env-title">Example (Multiple Transformations)</div>
<div class="env-body"><p>Describe the transformations to obtain \\(y = -2(x + 1)^2 + 4\\) from \\(y = x^2\\).</p>
<p><strong>Solution.</strong></p>
<ol>
<li>Shift left 1 (\\(h = -1\\))</li>
<li>Vertical stretch by factor 2 (\\(|a| = 2\\))</li>
<li>Reflect across \\(x\\)-axis (\\(a < 0\\))</li>
<li>Shift up 4 (\\(k = 4\\))</li>
</ol>
<p>The vertex moves from \\((0,0)\\) to \\((-1, 4)\\), and the parabola opens downward.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-shifts"></div>
`,
            visualizations: [
                {
                    id: 'viz-shifts',
                    title: 'Shift Explorer',
                    description: 'Drag the sliders to shift f(x) = x\u00B2 horizontally (h) and vertically (k). The original parabola is shown in gray.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 360 });
                        var h = 0, k = 0;
                        var baseChoice = 0;

                        VizEngine.createSlider(controls, 'h (right shift)', -5, 5, h, 0.5, function(v) { h = v; });
                        VizEngine.createSlider(controls, 'k (up shift)', -5, 5, k, 0.5, function(v) { k = v; });
                        VizEngine.createButton(controls, 'x\u00B2', function() { baseChoice = 0; });
                        VizEngine.createButton(controls, '|x|', function() { baseChoice = 1; });
                        VizEngine.createButton(controls, '\u221Ax', function() { baseChoice = 2; });

                        var bases = [
                            { name: 'x\u00B2', fn: function(x) { return x * x; } },
                            { name: '|x|', fn: function(x) { return Math.abs(x); } },
                            { name: '\u221Ax', fn: function(x) { return x >= 0 ? Math.sqrt(x) : NaN; } }
                        ];

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var base = bases[baseChoice];

                            // Original (gray)
                            viz.drawFunction(base.fn, -8, 8, viz.colors.text + '55', 1.5);

                            // Shifted
                            var shifted = function(x) { return base.fn(x - h) + k; };
                            viz.drawFunction(shifted, -8, 8, viz.colors.blue, 2.5);

                            // Reference point: original at (0, f(0))
                            var origY = base.fn(0);
                            viz.drawPoint(0, origY, viz.colors.text + '88', '', 4);
                            // Shifted reference point
                            viz.drawPoint(h, origY + k, viz.colors.yellow, '(' + h.toFixed(1) + ', ' + (origY + k).toFixed(1) + ')', 5);

                            // Shift arrows
                            if (Math.abs(h) > 0.1) {
                                viz.drawSegment(0, origY - 0.5, h, origY - 0.5, viz.colors.green, 2);
                                viz.drawText('h=' + h.toFixed(1), h / 2, origY - 1, viz.colors.green, 11);
                            }
                            if (Math.abs(k) > 0.1) {
                                viz.drawSegment(h + 0.3, origY, h + 0.3, origY + k, viz.colors.orange, 2);
                                viz.drawText('k=' + k.toFixed(1), h + 1, origY + k / 2, viz.colors.orange, 11);
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var eqn = 'y = f(x' + (h >= 0 ? ' - ' + h.toFixed(1) : ' + ' + (-h).toFixed(1)) + ')' + (k >= 0 ? ' + ' + k.toFixed(1) : ' - ' + (-k).toFixed(1));
                            ctx.fillText(eqn, viz.width / 2, 20);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Base: f(x) = ' + base.name + '  (gray)', viz.width / 2, 40);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Describe the transformation from \\(f(x) = |x|\\) to \\(g(x) = |x + 4| - 2\\).',
                    hint: 'Rewrite \\(x + 4\\) as \\(x - (-4)\\) to identify the horizontal shift.',
                    solution: '\\(g(x) = |x - (-4)| + (-2)\\). This shifts \\(f(x)\\) left 4 units and down 2 units. The vertex moves from \\((0,0)\\) to \\((-4, -2)\\).'
                },
                {
                    question: 'The graph of \\(y = \\sqrt{x}\\) is shifted right 5 and up 1. Write the equation of the new graph.',
                    hint: 'Right 5 means replace \\(x\\) with \\(x - 5\\). Up 1 means add 1.',
                    solution: '\\(y = \\sqrt{x - 5} + 1\\).'
                },
                {
                    question: 'If \\(f(3) = 7\\), what point must be on the graph of \\(y = f(x - 2) + 4\\)?',
                    hint: 'The shift moves each point \\((a, b)\\) to \\((a + h, b + k)\\).',
                    solution: 'The point \\((3, 7)\\) on \\(f\\) shifts to \\((3+2, 7+4) = (5, 11)\\).'
                },
                {
                    question: 'The vertex of \\(y = x^2\\) is at \\((0,0)\\). Where is the vertex of \\(y = 3(x + 2)^2 - 5\\)?',
                    hint: 'Identify h and k from the form \\(a(x - h)^2 + k\\). Note that \\(x + 2 = x - (-2)\\).',
                    solution: 'Here \\(h = -2\\) and \\(k = -5\\), so the vertex is at \\((-2, -5)\\). The vertical stretch by 3 does not move the vertex; it only makes the parabola narrower.'
                },
                {
                    question: 'True or false: \\(f(x) = (x+1)^2\\) is a shift of \\(x^2\\) to the right by 1.',
                    hint: 'Compare \\(x + 1\\) with the pattern \\(x - h\\).',
                    solution: 'False. \\((x+1)^2 = (x - (-1))^2\\), so this is a shift to the <strong>left</strong> by 1, not right.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Reflections & Stretches
        // ============================================================
        {
            id: 'ch02-sec02',
            title: 'Reflections & Stretches',
            content: `
<h2>Reflections & Stretches</h2>

<div class="env-block intuition">
<div class="env-title">Flipping and Scaling</div>
<div class="env-body"><p>After learning shifts, the next transformations are reflections (flipping the graph across an axis) and stretches/compressions (making the graph taller, shorter, wider, or narrower). Together with shifts, these four operations let you transform any toolkit function into a huge family of related graphs.</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Transformation Rules</div>
<div class="env-body"><p>Starting from \\(y = f(x)\\):</p>
<ul>
<li>\\(y = -f(x)\\): <strong>reflect across the \\(x\\)-axis</strong> (flip upside down)</li>
<li>\\(y = f(-x)\\): <strong>reflect across the \\(y\\)-axis</strong> (flip left-right)</li>
<li>\\(y = a \\cdot f(x)\\), \\(|a| > 1\\): <strong>vertical stretch</strong> by factor \\(|a|\\)</li>
<li>\\(y = a \\cdot f(x)\\), \\(0 < |a| < 1\\): <strong>vertical compression</strong> by factor \\(|a|\\)</li>
<li>\\(y = f(bx)\\), \\(|b| > 1\\): <strong>horizontal compression</strong> by factor \\(1/|b|\\)</li>
<li>\\(y = f(bx)\\), \\(0 < |b| < 1\\): <strong>horizontal stretch</strong> by factor \\(1/|b|\\)</li>
</ul></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Start with \\(f(x) = x^2\\). Then \\(g(x) = -2x^2\\) reflects across the \\(x\\)-axis and vertically stretches by 2. The parabola opens downward and is narrower.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-reflect-stretch"></div>

<h3>Even and Odd Functions</h3>
<p>Reflections connect to an important symmetry concept:</p>
<ul>
<li>A function is <strong>even</strong> if \\(f(-x) = f(x)\\) for all \\(x\\). Its graph is symmetric about the \\(y\\)-axis.</li>
<li>A function is <strong>odd</strong> if \\(f(-x) = -f(x)\\) for all \\(x\\). Its graph has rotational symmetry about the origin.</li>
</ul>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>\\(f(x) = x^2\\) is even: \\((-x)^2 = x^2\\). \\(g(x) = x^3\\) is odd: \\((-x)^3 = -x^3\\). \\(h(x) = x^2 + x\\) is neither: \\(h(-1) = 0\\) but \\(h(1) = 2 \\neq 0\\) and \\(-h(1) = -2 \\neq 0\\).</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Testing for Even/Odd</div>
<div class="env-body"><p>To test algebraically:</p>
<ol>
<li>Compute \\(f(-x)\\) by replacing every \\(x\\) with \\(-x\\)</li>
<li>If \\(f(-x) = f(x)\\): the function is <strong>even</strong></li>
<li>If \\(f(-x) = -f(x)\\): the function is <strong>odd</strong></li>
<li>If neither: the function is <strong>neither even nor odd</strong></li>
</ol></div>
</div>

<div class="env-block remark">
<div class="env-title">Quick Polynomial Check</div>
<div class="env-body"><p>For polynomials: if all terms have <strong>even</strong> exponents (including the constant term, which has exponent 0), the function is even. If all terms have <strong>odd</strong> exponents, it is odd. Mixed exponents mean neither.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-even-odd"></div>
`,
            visualizations: [
                {
                    id: 'viz-reflect-stretch',
                    title: 'Reflection & Stretch Lab',
                    description: 'Adjust vertical scale a and horizontal scale b. Toggle reflections to see the combined effect on f(x) = x\u00B2.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 360 });
                        var a = 1, b = 1;
                        var reflectX = false, reflectY = false;
                        var baseChoice = 0;

                        VizEngine.createSlider(controls, 'a (vert scale)', 0.2, 3, a, 0.2, function(v) { a = v; });
                        VizEngine.createSlider(controls, 'b (horiz scale)', 0.2, 3, b, 0.2, function(v) { b = v; });
                        VizEngine.createButton(controls, 'Flip over x-axis', function() { reflectX = !reflectX; });
                        VizEngine.createButton(controls, 'Flip over y-axis', function() { reflectY = !reflectY; });
                        VizEngine.createButton(controls, 'x\u00B2', function() { baseChoice = 0; });
                        VizEngine.createButton(controls, '\u221Ax', function() { baseChoice = 1; });

                        var bases = [
                            { name: 'x\u00B2', fn: function(x) { return x * x; } },
                            { name: '\u221Ax', fn: function(x) { return x >= 0 ? Math.sqrt(x) : NaN; } }
                        ];

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var base = bases[baseChoice];

                            // Original (gray)
                            viz.drawFunction(base.fn, -8, 8, viz.colors.text + '44', 1.5);

                            // Transformed
                            var signA = reflectX ? -1 : 1;
                            var signB = reflectY ? -1 : 1;
                            var transformed = function(x) {
                                return signA * a * base.fn(signB * b * x);
                            };
                            viz.drawFunction(transformed, -8, 8, viz.colors.purple, 2.5);

                            // Label
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var aStr = (signA * a).toFixed(1);
                            var bStr = (signB * b).toFixed(1);
                            ctx.fillText('y = ' + aStr + ' \u00B7 f(' + bStr + 'x)', viz.width / 2, 20);

                            // Descriptions
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            var desc = [];
                            if (reflectX) desc.push('x-axis reflection');
                            if (reflectY) desc.push('y-axis reflection');
                            if (a > 1) desc.push('vert stretch \u00D7' + a.toFixed(1));
                            else if (a < 1) desc.push('vert compress \u00D7' + a.toFixed(1));
                            if (b > 1) desc.push('horiz compress \u00D7' + (1/b).toFixed(2));
                            else if (b < 1) desc.push('horiz stretch \u00D7' + (1/b).toFixed(2));
                            if (desc.length === 0) desc.push('No transformation');
                            ctx.fillText(desc.join(', '), viz.width / 2, 42);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-even-odd',
                    title: 'Even & Odd Function Detector',
                    description: 'Choose a function. The visualization tests f(-x) vs f(x) and -f(x) to determine if the function is even, odd, or neither.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35, height: 360 });
                        var pt = viz.addDraggable('p', 1.5, 0, viz.colors.yellow, 10);
                        var funcChoice = 0;
                        var funcs = [
                            { name: 'x\u00B2', fn: function(x) { return x * x; }, type: 'Even' },
                            { name: 'x\u00B3', fn: function(x) { return x * x * x; }, type: 'Odd' },
                            { name: 'x\u00B2 + x', fn: function(x) { return x * x + x; }, type: 'Neither' },
                            { name: '|x|', fn: function(x) { return Math.abs(x); }, type: 'Even' },
                            { name: '1/x', fn: function(x) { return Math.abs(x) < 0.1 ? NaN : 1 / x; }, type: 'Odd' },
                            { name: 'cos-like', fn: function(x) { return Math.cos(x); }, type: 'Even' }
                        ];

                        VizEngine.createButton(controls, 'x\u00B2', function() { funcChoice = 0; });
                        VizEngine.createButton(controls, 'x\u00B3', function() { funcChoice = 1; });
                        VizEngine.createButton(controls, 'x\u00B2+x', function() { funcChoice = 2; });
                        VizEngine.createButton(controls, '|x|', function() { funcChoice = 3; });
                        VizEngine.createButton(controls, '1/x', function() { funcChoice = 4; });

                        function draw() {
                            pt.y = 0;
                            pt.x = Math.max(0.2, Math.min(4, pt.x));
                            var x = pt.x;

                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var f = funcs[funcChoice];

                            // Draw function
                            viz.drawFunction(f.fn, -6, 6, viz.colors.blue, 2.5);

                            // Test points
                            var fx = f.fn(x);
                            var fNegX = f.fn(-x);
                            var negFx = -fx;

                            if (isFinite(fx) && isFinite(fNegX)) {
                                // Point (x, f(x))
                                viz.drawPoint(x, fx, viz.colors.green, '(x, f(x))', 6);
                                // Point (-x, f(-x))
                                viz.drawPoint(-x, fNegX, viz.colors.orange, '(-x, f(-x))', 6);
                                // Point (x, -f(x)) for odd test
                                viz.drawPoint(x, negFx, viz.colors.red + '88', '(x, -f(x))', 4);

                                // Mirror line for even (horizontal)
                                viz.drawSegment(x, fx, -x, fNegX, viz.colors.yellow + '44', 1, true);
                            }

                            // Info
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('f(x) = ' + f.name + '  \u2014  ' + f.type, viz.width / 2, 20);

                            ctx.font = '12px -apple-system,sans-serif';
                            if (isFinite(fx) && isFinite(fNegX)) {
                                var isEven = Math.abs(fx - fNegX) < 0.01;
                                var isOdd = Math.abs(fNegX + fx) < 0.01;
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('f(' + x.toFixed(2) + ') = ' + fx.toFixed(3), viz.width / 2 - 120, 42);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('f(' + (-x).toFixed(2) + ') = ' + fNegX.toFixed(3), viz.width / 2 + 120, 42);
                                ctx.fillStyle = isEven ? viz.colors.green : (isOdd ? viz.colors.purple : viz.colors.red);
                                var verdict = isEven ? 'f(-x) = f(x) \u2713 Even!' : (isOdd ? 'f(-x) = -f(x) \u2713 Odd!' : 'f(-x) \u2260 f(x) and f(-x) \u2260 -f(x)');
                                ctx.fillText(verdict, viz.width / 2, 60);
                            }
                        }

                        pt.onDrag = function(wx) { pt.x = Math.max(0.2, Math.min(4, wx)); pt.y = 0; };
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Describe all transformations applied to get from \\(f(x) = \\sqrt{x}\\) to \\(g(x) = -3\\sqrt{x}\\).',
                    hint: 'Factor: \\(-3\\) affects the output. Is there a reflection? A stretch?',
                    solution: 'The factor \\(-3\\) means: reflect across the \\(x\\)-axis (the negative sign) and vertically stretch by a factor of 3. The graph of \\(\\sqrt{x}\\) is flipped downward and pulled away from the \\(x\\)-axis.'
                },
                {
                    question: 'How does the graph of \\(y = f(2x)\\) compare to \\(y = f(x)\\)?',
                    hint: 'Replacing \\(x\\) by \\(2x\\) inside the function compresses horizontally.',
                    solution: 'It is a horizontal compression by factor \\(\\frac{1}{2}\\). Every point \\((a, b)\\) on \\(f\\) becomes \\((a/2, b)\\) on \\(f(2x)\\).'
                },
                {
                    question: 'Write the equation for \\(f(x) = x^2\\) after: (i) reflect over \\(x\\)-axis, (ii) shift right 3, (iii) shift up 1.',
                    hint: 'Apply transformations in order. The standard form is \\(y = a \\cdot f(x - h) + k\\).',
                    solution: 'Reflect: \\(y = -x^2\\). Shift right 3: \\(y = -(x-3)^2\\). Shift up 1: \\(y = -(x-3)^2 + 1\\).'
                },
                {
                    question: 'If \\(f\\) is an even function (\\(f(-x) = f(x)\\)), what does reflecting over the \\(y\\)-axis do?',
                    hint: 'Even means the graph is already symmetric about the \\(y\\)-axis.',
                    solution: 'Nothing changes. Since \\(f(-x) = f(x)\\), the graph is identical after reflection over the \\(y\\)-axis. The reflection is the same as the original.'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Composition f(g(x))
        // ============================================================
        {
            id: 'ch02-sec03',
            title: 'Composition f(g(x))',
            content: `
<h2>Composition of Functions</h2>

<div class="env-block intuition">
<div class="env-title">Chaining Machines</div>
<div class="env-body"><p>If \\(f\\) and \\(g\\) are function "machines," then <strong>composition</strong> means feeding the output of one machine into the input of the other. First \\(g\\) processes \\(x\\), then \\(f\\) processes the result. The combined machine is \\((f \\circ g)(x) = f(g(x))\\).</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition (Composition)</div>
<div class="env-body"><p>The <strong>composition</strong> of \\(f\\) with \\(g\\) is
\\[(f \\circ g)(x) = f(g(x))\\]
Read: "\\(f\\) of \\(g\\) of \\(x\\)." First apply \\(g\\), then apply \\(f\\) to the result.</p>
<p>The domain of \\(f \\circ g\\) consists of all \\(x\\) in the domain of \\(g\\) such that \\(g(x)\\) is in the domain of \\(f\\).</p></div>
</div>

<div class="env-block warning">
<div class="env-title">Order Matters!</div>
<div class="env-body"><p>In general, \\(f(g(x)) \\neq g(f(x))\\). Composition is not commutative. For example, with \\(f(x) = x^2\\) and \\(g(x) = x + 1\\): \\(f(g(x)) = (x+1)^2\\) but \\(g(f(x)) = x^2 + 1\\).</p></div>
</div>

<h3>Decomposing Functions</h3>
<p>Composition also works in reverse: given a complicated function \\(h(x)\\), we can often express it as \\(f(g(x))\\) for simpler functions \\(f\\) and \\(g\\). This "decomposition" is essential in calculus (the chain rule).</p>

<div class="env-block example">
<div class="env-title">Example (Decomposition)</div>
<div class="env-body"><p>Express \\(h(x) = (3x - 1)^5\\) as a composition \\(f \\circ g\\).</p>
<p><strong>Solution.</strong> Let \\(g(x) = 3x - 1\\) (inner function) and \\(f(x) = x^5\\) (outer function). Then \\(f(g(x)) = (3x-1)^5 = h(x)\\).</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Decomposition Is Not Unique</div>
<div class="env-body"><p>There are often multiple valid decompositions. For \\(h(x) = \\sqrt{x^2 + 1}\\), we could use \\(f(x) = \\sqrt{x}\\) and \\(g(x) = x^2 + 1\\), or \\(f(x) = \\sqrt{x + 1}\\) and \\(g(x) = x^2\\). The most useful decomposition depends on context.</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Let \\(f(x) = 2x + 1\\) and \\(g(x) = x^2 - 3\\). Find \\((f \\circ g)(2)\\) and \\((g \\circ f)(2)\\).</p>
<p><strong>Solution.</strong></p>
<ul>
<li>\\(g(2) = 4 - 3 = 1\\), then \\(f(1) = 2(1) + 1 = 3\\). So \\((f \\circ g)(2) = 3\\).</li>
<li>\\(f(2) = 5\\), then \\(g(5) = 25 - 3 = 22\\). So \\((g \\circ f)(2) = 22\\).</li>
</ul></div>
</div>

<div class="viz-placeholder" data-viz="viz-composition"></div>
`,
            visualizations: [
                {
                    id: 'viz-composition',
                    title: 'Composition Machine',
                    description: 'Drag the input x. Watch the value flow through g first, then f. Both f(g(x)) and g(f(x)) are shown.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 380 });
                        var pt = viz.addDraggable('x', 1.5, 0, viz.colors.yellow, 10);

                        function f(x) { return 2 * x + 1; }
                        function g(x) { return x * x - 2; }

                        function draw() {
                            pt.y = 0;
                            pt.x = Math.max(-4, Math.min(4, Math.round(pt.x * 4) / 4));
                            var x = pt.x;

                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Draw both compositions as curves
                            viz.drawFunction(function(t) { return f(g(t)); }, -4, 4, viz.colors.blue, 2.5);
                            viz.drawFunction(function(t) { return g(f(t)); }, -4, 4, viz.colors.orange, 2.5);

                            // Compute chain for current x
                            var gx = g(x);
                            var fgx = f(gx);
                            var fx = f(x);
                            var gfx = g(fx);

                            // Mark on f(g(x)) curve
                            viz.drawPoint(x, fgx, viz.colors.blue, '', 6);
                            // Mark on g(f(x)) curve
                            viz.drawPoint(x, gfx, viz.colors.orange, '', 6);

                            // Info panel at top
                            ctx.fillStyle = viz.colors.bg + 'cc';
                            ctx.fillRect(10, 5, viz.width - 20, 95);
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.strokeRect(10, 5, viz.width - 20, 95);

                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('f(x) = 2x + 1,   g(x) = x\u00B2 - 2,   input x = ' + x.toFixed(2), 20, 25);

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('f \u2218 g: g(' + x.toFixed(2) + ') = ' + gx.toFixed(2) + '  \u2192  f(' + gx.toFixed(2) + ') = ' + fgx.toFixed(2), 20, 48);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('g \u2218 f: f(' + x.toFixed(2) + ') = ' + fx.toFixed(2) + '  \u2192  g(' + fx.toFixed(2) + ') = ' + gfx.toFixed(2), 20, 68);

                            ctx.fillStyle = (Math.abs(fgx - gfx) < 0.01) ? viz.colors.green : viz.colors.red;
                            ctx.fillText(Math.abs(fgx - gfx) < 0.01 ? 'f(g(x)) = g(f(x)) at this x!' : 'f(g(x)) \u2260 g(f(x)): order matters!', 20, 90);

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('\u2014 f(g(x))', viz.width - 160, viz.height - 25);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('\u2014 g(f(x))', viz.width - 80, viz.height - 25);
                        }

                        pt.onDrag = function(wx) { pt.x = Math.max(-4, Math.min(4, wx)); pt.y = 0; };
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Let \\(h(x) = (2x + 1)^3\\). Decompose \\(h\\) as \\(f \\circ g\\) for simple functions \\(f\\) and \\(g\\).',
                    hint: 'Identify the "inner" operation (linear) and the "outer" operation (cubing).',
                    solution: 'Let \\(g(x) = 2x + 1\\) and \\(f(x) = x^3\\). Then \\(f(g(x)) = (2x+1)^3 = h(x)\\).'
                },
                {
                    question: 'Let \\(f(x) = 3x - 2\\) and \\(g(x) = x^2 + 1\\). Find \\((f \\circ g)(x)\\) and \\((g \\circ f)(x)\\).',
                    hint: 'For \\(f \\circ g\\), replace every \\(x\\) in \\(f\\) with \\(g(x) = x^2 + 1\\).',
                    solution: '\\((f \\circ g)(x) = f(x^2+1) = 3(x^2+1) - 2 = 3x^2 + 1\\). \\((g \\circ f)(x) = g(3x-2) = (3x-2)^2 + 1 = 9x^2 - 12x + 5\\). These are different!'
                },
                {
                    question: 'If \\(h(x) = \\sqrt{2x + 6}\\), express \\(h\\) as a composition \\(f \\circ g\\) for suitable \\(f\\) and \\(g\\).',
                    hint: 'Break the operation into two steps: first a linear function, then a square root.',
                    solution: 'Let \\(g(x) = 2x + 6\\) (inner function) and \\(f(x) = \\sqrt{x}\\) (outer function). Then \\(f(g(x)) = \\sqrt{2x + 6} = h(x)\\).'
                },
                {
                    question: 'Find the domain of \\((f \\circ g)(x)\\) where \\(f(x) = \\frac{1}{x}\\) and \\(g(x) = x - 3\\).',
                    hint: 'The composition is \\(f(g(x)) = \\frac{1}{x-3}\\). What value of \\(x\\) causes a problem?',
                    solution: '\\(f(g(x)) = \\frac{1}{x-3}\\). We need \\(x - 3 \\neq 0\\), so \\(x \\neq 3\\). Domain: \\((-\\infty, 3) \\cup (3, \\infty)\\).'
                },
                {
                    question: 'Show that \\(f(x) = x + 5\\) and \\(g(x) = x - 5\\) satisfy \\(f(g(x)) = x\\) and \\(g(f(x)) = x\\).',
                    hint: 'Compute each composition directly.',
                    solution: '\\(f(g(x)) = f(x-5) = (x-5)+5 = x\\). \\(g(f(x)) = g(x+5) = (x+5)-5 = x\\). Both give back \\(x\\), which means they are inverses of each other.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Inverse Functions
        // ============================================================
        {
            id: 'ch02-sec04',
            title: 'Inverse Functions',
            content: `
<h2>Inverse Functions</h2>

<div class="env-block intuition">
<div class="env-title">Undoing a Function</div>
<div class="env-body"><p>An <strong>inverse function</strong> reverses the action of the original function. If \\(f\\) takes \\(a\\) to \\(b\\), then \\(f^{-1}\\) takes \\(b\\) back to \\(a\\). Not every function has an inverse; only <strong>one-to-one</strong> functions do (each output comes from exactly one input).</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition (One-to-One and Inverse)</div>
<div class="env-body"><p>A function \\(f\\) is <strong>one-to-one</strong> (injective) if different inputs always give different outputs: \\(f(a) = f(b) \\Rightarrow a = b\\).</p>
<p>If \\(f\\) is one-to-one, its <strong>inverse</strong> \\(f^{-1}\\) satisfies:
\\[f(f^{-1}(x)) = x \\quad \\text{and} \\quad f^{-1}(f(x)) = x\\]</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Horizontal Line Test</div>
<div class="env-body"><p>A function is one-to-one if and only if every horizontal line crosses its graph at most once. This is the graphical way to check invertibility.</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Notation Warning</div>
<div class="env-body"><p>\\(f^{-1}(x)\\) does NOT mean \\(\\frac{1}{f(x)}\\). The superscript \\(-1\\) here denotes the inverse function, not a reciprocal. To write the reciprocal, use \\(\\frac{1}{f(x)}\\) or \\([f(x)]^{-1}\\).</p></div>
</div>

<h3>Finding the Inverse Algebraically</h3>
<ol>
<li>Write \\(y = f(x)\\)</li>
<li>Swap \\(x\\) and \\(y\\)</li>
<li>Solve for \\(y\\); call it \\(f^{-1}(x)\\)</li>
</ol>

<div class="env-block example">
<div class="env-title">Example (Inverse with a Restricted Domain)</div>
<div class="env-body"><p>Find the inverse of \\(f(x) = (x - 1)^2 + 3\\) for \\(x \\geq 1\\).</p>
<p><strong>Solution.</strong> Write \\(y = (x-1)^2 + 3\\). Swap: \\(x = (y-1)^2 + 3\\). Solve: \\((y-1)^2 = x - 3\\), so \\(y - 1 = \\pm\\sqrt{x-3}\\). Since the original domain is \\(x \\geq 1\\) (right half), we take the positive root: \\(f^{-1}(x) = 1 + \\sqrt{x - 3}\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Find the inverse of \\(f(x) = 2x - 3\\).</p>
<p><strong>Solution.</strong> Write \\(y = 2x - 3\\). Swap: \\(x = 2y - 3\\). Solve: \\(y = \\frac{x + 3}{2}\\). So \\(f^{-1}(x) = \\frac{x+3}{2}\\).</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Graphical Property</div>
<div class="env-body"><p>The graph of \\(f^{-1}\\) is the reflection of the graph of \\(f\\) across the line \\(y = x\\). If the point \\((a, b)\\) is on \\(f\\), then \\((b, a)\\) is on \\(f^{-1}\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Find the inverse of \\(f(x) = x^3 + 1\\).</p>
<p><strong>Solution.</strong> Write \\(y = x^3 + 1\\). Swap: \\(x = y^3 + 1\\). Solve: \\(y = \\sqrt[3]{x - 1}\\). So \\(f^{-1}(x) = \\sqrt[3]{x - 1}\\).</p>
<p><strong>Check:</strong> \\(f(f^{-1}(x)) = (\\sqrt[3]{x-1})^3 + 1 = (x-1) + 1 = x\\). \\(\\checkmark\\)</p></div>
</div>

<div class="env-block warning">
<div class="env-title">Restricting the Domain</div>
<div class="env-body"><p>If a function is not one-to-one on its natural domain, we can <strong>restrict the domain</strong> to make it one-to-one. For example, \\(f(x) = x^2\\) on \\([0, \\infty)\\) is one-to-one, and its inverse is \\(f^{-1}(x) = \\sqrt{x}\\). On \\((-\\infty, 0]\\), the inverse would be \\(f^{-1}(x) = -\\sqrt{x}\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-inverse"></div>
`,
            visualizations: [
                {
                    id: 'viz-inverse',
                    title: 'Inverse Function Visualizer',
                    description: 'See a function and its inverse reflected across y = x. Drag a point on f to see the corresponding point on f\u207B\u00B9.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 380 });
                        var pt = viz.addDraggable('p', 2, 0, viz.colors.blue, 10);
                        var funcChoice = 0;

                        VizEngine.createButton(controls, 'f(x) = 2x - 1', function() { funcChoice = 0; });
                        VizEngine.createButton(controls, 'f(x) = x\u00B3', function() { funcChoice = 1; });
                        VizEngine.createButton(controls, 'f(x) = x\u00B2 (x\u22650)', function() { funcChoice = 2; });

                        var funcs = [
                            { fn: function(x) { return 2*x - 1; }, inv: function(x) { return (x+1)/2; }, name: '2x - 1', invName: '(x+1)/2', minX: -5, maxX: 5 },
                            { fn: function(x) { return x*x*x; }, inv: function(x) { return Math.sign(x) * Math.pow(Math.abs(x), 1/3); }, name: 'x\u00B3', invName: '\u00B3\u221Ax', minX: -3, maxX: 3 },
                            { fn: function(x) { return x >= 0 ? x*x : NaN; }, inv: function(x) { return x >= 0 ? Math.sqrt(x) : NaN; }, name: 'x\u00B2 (x\u22650)', invName: '\u221Ax', minX: 0, maxX: 4 }
                        ];

                        function draw() {
                            var fc = funcs[funcChoice];
                            pt.y = 0;
                            pt.x = Math.max(fc.minX, Math.min(fc.maxX, pt.x));
                            var x = pt.x;
                            var y = fc.fn(x);

                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Line y = x
                            viz.drawLine(0, 0, 1, 1, viz.colors.text + '44', 1, true);

                            // Draw f
                            viz.drawFunction(fc.fn, fc.minX, fc.maxX, viz.colors.blue, 2.5);
                            // Draw f^{-1}
                            viz.drawFunction(fc.inv, -8, 8, viz.colors.orange, 2.5);

                            // Points
                            if (isFinite(y)) {
                                viz.drawPoint(x, y, viz.colors.blue, '(' + x.toFixed(1) + ', ' + y.toFixed(1) + ')', 6);
                                viz.drawPoint(y, x, viz.colors.orange, '(' + y.toFixed(1) + ', ' + x.toFixed(1) + ')', 6);

                                // Dashed connection through y=x
                                viz.drawSegment(x, y, y, x, viz.colors.yellow + '66', 1, true);
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('f(x) = ' + fc.name, 10, viz.height - 35);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('f\u207B\u00B9(x) = ' + fc.invName, 10, viz.height - 15);
                            ctx.fillStyle = viz.colors.text;
                            ctx.textAlign = 'right';
                            ctx.fillText('y = x (mirror line)', viz.width - 10, viz.height - 15);
                        }

                        pt.onDrag = function(wx) { pt.x = wx; pt.y = 0; };
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Find the inverse of \\(f(x) = 5x + 2\\).',
                    hint: 'Swap \\(x\\) and \\(y\\) in \\(y = 5x + 2\\), then solve for \\(y\\).',
                    solution: 'Swap: \\(x = 5y + 2\\). Solve: \\(y = \\frac{x - 2}{5}\\). So \\(f^{-1}(x) = \\frac{x-2}{5}\\).'
                },
                {
                    question: 'Does \\(f(x) = x^2\\) (domain all reals) have an inverse? Why or why not?',
                    hint: 'Check if it passes the horizontal line test.',
                    solution: 'No. \\(f(2) = f(-2) = 4\\), so different inputs give the same output. The function is not one-to-one on all of \\(\\mathbb{R}\\). (Restricting to \\(x \\geq 0\\) fixes this.)'
                },
                {
                    question: 'Verify that \\(f(x) = \\frac{x-1}{3}\\) and \\(g(x) = 3x + 1\\) are inverses.',
                    hint: 'Check both \\(f(g(x)) = x\\) and \\(g(f(x)) = x\\).',
                    solution: '\\(f(g(x)) = f(3x+1) = \\frac{(3x+1)-1}{3} = x\\). \\(g(f(x)) = g\\!\\left(\\frac{x-1}{3}\\right) = 3 \\cdot \\frac{x-1}{3} + 1 = x\\). Both compositions give \\(x\\), confirming they are inverses.'
                },
                {
                    question: 'If the point \\((4, -1)\\) is on the graph of \\(f\\), what point must be on the graph of \\(f^{-1}\\)?',
                    hint: 'Inverses swap the roles of \\(x\\) and \\(y\\).',
                    solution: '\\((-1, 4)\\). If \\(f(4) = -1\\), then \\(f^{-1}(-1) = 4\\).'
                },
                {
                    question: 'Find the inverse of \\(f(x) = \\frac{3x + 2}{x - 1}\\) (\\(x \\neq 1\\)).',
                    hint: 'Swap \\(x\\) and \\(y\\), then solve for \\(y\\). You will need to collect \\(y\\) terms on one side.',
                    solution: 'Swap: \\(x = \\frac{3y+2}{y-1}\\). Multiply: \\(x(y-1) = 3y+2\\). Expand: \\(xy - x = 3y + 2\\). Collect: \\(xy - 3y = x + 2\\). Factor: \\(y(x-3) = x+2\\). So \\(f^{-1}(x) = \\frac{x+2}{x-3}\\).'
                },
                {
                    question: 'The function \\(f(x) = x^2 - 6x + 5\\) with domain \\(x \\geq 3\\) is one-to-one. Find its inverse.',
                    hint: 'Complete the square: \\(f(x) = (x-3)^2 - 4\\). Then swap and solve, choosing the appropriate root.',
                    solution: '\\(y = (x-3)^2 - 4\\). Swap: \\(x = (y-3)^2 - 4\\). Solve: \\((y-3)^2 = x+4\\), so \\(y = 3 + \\sqrt{x+4}\\) (positive root since domain is \\(x \\geq 3\\)). Thus \\(f^{-1}(x) = 3 + \\sqrt{x+4}\\), domain \\(x \\geq -4\\).'
                }
            ]
        }
    ]
});
