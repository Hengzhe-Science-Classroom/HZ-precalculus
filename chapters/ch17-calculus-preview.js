// === Chapter 17: Preview of Calculus ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch17',
    number: 17,
    title: 'Preview of Calculus',
    subtitle: 'Two fundamental problems that calculus solves: finding tangent lines and computing areas',
    sections: [
        // ============================================================
        // Section 1: The Tangent Line Problem
        // ============================================================
        {
            id: 'tangent-line-problem',
            title: 'The Tangent Line Problem',
            content: `
<h2>The Tangent Line Problem</h2>

<p>Given a curve \\(y = f(x)\\) and a point \\(P\\) on it, what is the slope of the curve at \\(P\\)? This is the <strong>tangent line problem</strong>, the first of two fundamental questions that calculus answers.</p>

<p>The idea is beautifully simple: if we cannot find the slope at a single point directly, we can approximate it using a nearby second point.</p>

<div class="env-block definition">
<div class="env-label">Definition 17.1 — Secant Line</div>
<p>The <strong>secant line</strong> through two points \\(P = (a, f(a))\\) and \\(Q = (a+h, f(a+h))\\) on the graph of \\(f\\) has slope</p>
\\[m_{\\text{sec}} = \\frac{f(a+h) - f(a)}{h}.\\]
<p>This is called the <strong>difference quotient</strong>.</p>
</div>

<div class="env-block definition">
<div class="env-label">Definition 17.2 — Tangent Line (Preview of Derivative)</div>
<p>The <strong>tangent line</strong> at \\(P = (a, f(a))\\) is the limiting position of the secant line as \\(Q\\) approaches \\(P\\). Its slope is</p>
\\[m_{\\text{tan}} = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h},\\]
<p>provided this limit exists. In calculus, this limit is called the <strong>derivative</strong> of \\(f\\) at \\(a\\), denoted \\(f'(a)\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 17.1</div>
<p>Find the slope of the tangent line to \\(f(x) = x^2\\) at \\(x = 3\\).</p>
\\[m = \\lim_{h \\to 0} \\frac{(3+h)^2 - 9}{h} = \\lim_{h \\to 0} \\frac{9 + 6h + h^2 - 9}{h} = \\lim_{h \\to 0} (6 + h) = 6.\\]
<p>The tangent line at \\((3, 9)\\) has slope 6, so its equation is \\(y - 9 = 6(x - 3)\\), or \\(y = 6x - 9\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 17.2</div>
<p>For \\(f(x) = x^3\\) at \\(x = 1\\):</p>
\\[m = \\lim_{h \\to 0} \\frac{(1+h)^3 - 1}{h} = \\lim_{h \\to 0} \\frac{3h + 3h^2 + h^3}{h} = \\lim_{h \\to 0} (3 + 3h + h^2) = 3.\\]
</div>

<p>The tangent line captures the <strong>instantaneous rate of change</strong>, in contrast to the secant line which gives an <strong>average rate of change</strong>.</p>

<h3>Average vs. Instantaneous Rate of Change</h3>

<p>The difference quotient \\(\\frac{f(a+h)-f(a)}{h}\\) is the <strong>average rate of change</strong> of \\(f\\) over the interval \\([a, a+h]\\). It tells you how fast \\(f\\) changes on average.</p>

<p>The limit as \\(h \\to 0\\) gives the <strong>instantaneous rate of change</strong>, the rate at a single moment. This is one of the deepest ideas in mathematics: you can define speed at an instant even though speed requires comparing two positions at two times.</p>

<div class="env-block example">
<div class="env-label">Example 17.2b</div>
<p>If \\(s(t) = 4.9t^2\\) gives the distance fallen (in meters) after \\(t\\) seconds, the average velocity from \\(t = 2\\) to \\(t = 3\\) is \\(\\frac{s(3)-s(2)}{1} = \\frac{44.1-19.6}{1} = 24.5\\) m/s. The instantaneous velocity at \\(t = 2\\) is \\(s'(2) = 9.8(2) = 19.6\\) m/s, which is lower because the object is accelerating.</p>
</div>

<div class="viz-placeholder" data-viz="secant-tangent-viz"></div>
<div class="viz-placeholder" data-viz="diff-quotient-viz"></div>
`,
            visualizations: [
                {
                    id: 'secant-tangent-viz',
                    title: 'Secant Line Approaching the Tangent Line',
                    description: 'Drag \\(h\\) toward 0 to watch the secant line through \\(P\\) and \\(Q\\) rotate into the tangent line. The slope of the secant converges to the slope of the tangent.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 440,
                            scale: 50, originX: 100, originY: 360
                        });
                        var a = 2, h = 2;

                        function f(x) { return x * x / 3; }
                        function fPrime(x) { return 2 * x / 3; }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // The curve
                            viz.drawFunction(f, -1.5, 7, viz.colors.blue, 2.5);

                            // Points P and Q
                            var pY = f(a);
                            var qX = a + h;
                            var qY = f(qX);

                            // Secant line (extended)
                            if (Math.abs(h) > 0.01) {
                                var secSlope = (qY - pY) / h;
                                viz.drawFunction(function(x) {
                                    return pY + secSlope * (x - a);
                                }, -1.5, 7, viz.colors.orange, 2);

                                // Q point
                                viz.drawPoint(qX, qY, viz.colors.orange, 'Q', 5);

                                // Horizontal and vertical markers for rise/run
                                viz.drawSegment(a, pY, qX, pY, viz.colors.yellow + '88', 1.5, true);
                                viz.drawSegment(qX, pY, qX, qY, viz.colors.yellow + '88', 1.5, true);

                                // Rise and run labels
                                var midRun = viz.toScreen((a + qX) / 2, pY);
                                ctx.fillStyle = viz.colors.yellow; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText('h = ' + h.toFixed(2), midRun[0], midRun[1] + 5);

                                var midRise = viz.toScreen(qX, (pY + qY) / 2);
                                ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                                ctx.fillText('\u0394y', midRise[0] + 8, midRise[1]);
                            }

                            // Tangent line (the limit)
                            var tanSlope = fPrime(a);
                            viz.drawFunction(function(x) {
                                return pY + tanSlope * (x - a);
                            }, -1.5, 7, viz.colors.green, 1.5);

                            // P point (on top)
                            viz.drawPoint(a, pY, viz.colors.teal, 'P', 6);

                            // Info panel
                            var secSlopeVal = Math.abs(h) > 0.001 ? (qY - pY) / h : tanSlope;
                            viz.screenText('f(x) = x\u00B2/3,  a = ' + a.toFixed(1), 10, 16, viz.colors.blue, 13, 'left', 'top');
                            viz.screenText('Secant slope = ' + secSlopeVal.toFixed(4), 10, 38, viz.colors.orange, 13, 'left', 'top');
                            viz.screenText('Tangent slope = ' + tanSlope.toFixed(4), 10, 58, viz.colors.green, 13, 'left', 'top');
                            viz.screenText('h = ' + h.toFixed(3), 10, 78, viz.colors.yellow, 12, 'left', 'top');

                            if (Math.abs(h) < 0.15) {
                                viz.screenText('Secant \u2248 Tangent!', viz.width - 10, 20, viz.colors.green, 14, 'right', 'top');
                            }
                        }

                        VizEngine.createSlider(controls, 'h', -3, 3, 2, 0.05, function(v) { h = v; draw(); });
                        VizEngine.createSlider(controls, 'a', 0.5, 5, 2, 0.5, function(v) { a = v; draw(); });
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'diff-quotient-viz',
                    title: 'Difference Quotient Table',
                    description: 'See numerical evidence that the difference quotient approaches the derivative. The table shows values for decreasing \\(h\\).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 380,
                            scale: 30, originX: 40, originY: 340
                        });
                        var a = 2;
                        var funcChoice = 0;
                        var funcs = [
                            { name: 'x\u00B2', fn: function(x) { return x * x; }, deriv: function(x) { return 2 * x; } },
                            { name: 'x\u00B3', fn: function(x) { return x * x * x; }, deriv: function(x) { return 3 * x * x; } },
                            { name: '1/x', fn: function(x) { return 1 / x; }, deriv: function(x) { return -1 / (x * x); } },
                            { name: '\u221Ax', fn: function(x) { return Math.sqrt(x); }, deriv: function(x) { return 0.5 / Math.sqrt(x); } }
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var fc = funcs[funcChoice];
                            var exactDeriv = fc.deriv(a);

                            // Table header
                            var x0 = 30, y0 = 30;
                            var colW = [80, 140, 160, 140];
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';

                            var headers = ['h', 'f(a+h)', '[f(a+h)-f(a)]/h', 'Error'];
                            var xPos = x0;
                            for (var c = 0; c < 4; c++) {
                                ctx.fillStyle = c === 2 ? viz.colors.teal : viz.colors.white;
                                ctx.fillText(headers[c], xPos + colW[c] / 2, y0);
                                xPos += colW[c];
                            }

                            // Separator
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(x0, y0 + 18); ctx.lineTo(x0 + 520, y0 + 18); ctx.stroke();

                            // Rows
                            var hValues = [1, 0.5, 0.1, 0.01, 0.001, 0.0001, 0.00001, -0.1, -0.01, -0.001];
                            ctx.font = '11px monospace, -apple-system,sans-serif';
                            for (var r = 0; r < hValues.length; r++) {
                                var hv = hValues[r];
                                var fah = fc.fn(a + hv);
                                var fa = fc.fn(a);
                                var dq = (fah - fa) / hv;
                                var err = Math.abs(dq - exactDeriv);

                                var ry = y0 + 24 + r * 22;
                                xPos = x0;

                                // h
                                ctx.fillStyle = viz.colors.text; ctx.textAlign = 'center';
                                ctx.fillText(hv.toString(), xPos + colW[0] / 2, ry);
                                xPos += colW[0];

                                // f(a+h)
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(fah.toFixed(8), xPos + colW[1] / 2, ry);
                                xPos += colW[1];

                                // difference quotient
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText(dq.toFixed(8), xPos + colW[2] / 2, ry);
                                xPos += colW[2];

                                // error
                                var errColor = err < 0.001 ? viz.colors.green : (err < 0.1 ? viz.colors.yellow : viz.colors.orange);
                                ctx.fillStyle = errColor;
                                ctx.fillText(err.toExponential(2), xPos + colW[3] / 2, ry);
                            }

                            // Exact derivative
                            ctx.fillStyle = viz.colors.green; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('f(x) = ' + fc.name + ',  a = ' + a.toFixed(1), 30, viz.height - 45);
                            ctx.fillText('Exact derivative f\'(a) = ' + exactDeriv.toFixed(6), 30, viz.height - 25);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('\u2192 As h \u2192 0, difference quotient \u2192 f\'(a)', 300, viz.height - 25);
                        }

                        VizEngine.createSlider(controls, 'a', 0.5, 4, 2, 0.5, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'Function', 0, 3, 0, 1, function(v) { funcChoice = Math.round(v); draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the limit definition to find the slope of the tangent line to \\(f(x) = x^2\\) at \\(x = 5\\).',
                    hint: 'Compute \\(\\lim_{h \\to 0} \\frac{(5+h)^2 - 25}{h}\\).',
                    solution: '\\(\\frac{25 + 10h + h^2 - 25}{h} = 10 + h \\to 10\\). The tangent slope is 10.'
                },
                {
                    question: 'Find the equation of the tangent line to \\(f(x) = \\frac{1}{x}\\) at \\(x = 2\\).',
                    hint: 'First find the slope using \\(\\lim_{h \\to 0} \\frac{1/(2+h) - 1/2}{h}\\), then use point-slope form.',
                    solution: '\\(\\frac{1/(2+h) - 1/2}{h} = \\frac{2 - (2+h)}{2h(2+h)} = \\frac{-1}{2(2+h)} \\to \\frac{-1}{4}\\). The tangent line: \\(y - \\frac{1}{2} = -\\frac{1}{4}(x - 2)\\), or \\(y = -\\frac{x}{4} + 1\\).'
                },
                {
                    question: 'For \\(f(x) = \\sqrt{x}\\), find the slope of the tangent at \\(x = 9\\) using the limit definition.',
                    hint: 'Rationalize: multiply by \\(\\frac{\\sqrt{9+h}+3}{\\sqrt{9+h}+3}\\).',
                    solution: '\\(\\frac{\\sqrt{9+h}-3}{h} \\cdot \\frac{\\sqrt{9+h}+3}{\\sqrt{9+h}+3} = \\frac{h}{h(\\sqrt{9+h}+3)} = \\frac{1}{\\sqrt{9+h}+3} \\to \\frac{1}{6}\\).'
                },
                {
                    question: 'A ball thrown upward has height \\(h(t) = 40t - 5t^2\\) meters at time \\(t\\) seconds. Find the instantaneous velocity at \\(t = 3\\).',
                    hint: 'Velocity is the derivative: \\(\\lim_{\\Delta t \\to 0} \\frac{h(3+\\Delta t) - h(3)}{\\Delta t}\\).',
                    solution: '\\(h(3) = 120 - 45 = 75\\). \\(h(3+s) = 40(3+s) - 5(3+s)^2 = 75 + 10s - 5s^2\\). So \\(\\frac{h(3+s)-75}{s} = 10 - 5s \\to 10\\) m/s.'
                },
                {
                    question: 'The secant line through \\((1, 1)\\) and \\((1+h, (1+h)^2)\\) on \\(y = x^2\\) has slope \\(2 + h\\). Why does this confirm that the tangent slope at \\(x=1\\) is 2?',
                    hint: 'Take the limit as \\(h \\to 0\\).',
                    solution: 'The secant slope is \\(m_{\\text{sec}} = 2 + h\\). As \\(h \\to 0\\), \\(m_{\\text{sec}} \\to 2\\). This is the definition of the tangent slope (the derivative).'
                }
            ]
        },

        // ============================================================
        // Section 2: The Area Problem
        // ============================================================
        {
            id: 'area-problem',
            title: 'The Area Problem',
            content: `
<h2>The Area Problem</h2>

<p>Finding the area of a rectangle is easy: length times width. A triangle? Half base times height. A circle? \\(\\pi r^2\\). But what about the area under a parabola, or under \\(\\sin x\\)?</p>

<p>Archimedes (c. 250 BCE) found the area under a parabola using an ingenious method of exhaustion, but a general method had to wait two millennia for Newton and Leibniz.</p>

<p>The second great problem of calculus: how do you find the <strong>area under a curve</strong> \\(y = f(x)\\) between \\(x = a\\) and \\(x = b\\)?</p>

<p>The key idea is to <em>approximate</em> the area with rectangles, then take a limit as the rectangles get thinner and thinner.</p>

<div class="env-block definition">
<div class="env-label">Definition 17.3 — Riemann Sum</div>
<p>Divide \\([a, b]\\) into \\(n\\) equal subintervals of width \\(\\Delta x = \\frac{b-a}{n}\\). A <strong>Riemann sum</strong> is</p>
\\[R_n = \\sum_{i=1}^{n} f(x_i^*) \\cdot \\Delta x,\\]
<p>where \\(x_i^*\\) is a sample point in the \\(i\\)th subinterval. Common choices:</p>
<ul>
<li><strong>Left sum:</strong> \\(x_i^* = a + (i-1)\\Delta x\\)</li>
<li><strong>Right sum:</strong> \\(x_i^* = a + i \\cdot \\Delta x\\)</li>
<li><strong>Midpoint sum:</strong> \\(x_i^* = a + (i - \\tfrac{1}{2})\\Delta x\\)</li>
</ul>
</div>

<div class="env-block definition">
<div class="env-label">Definition 17.4 — Definite Integral (Preview)</div>
<p>If the limit exists as \\(n \\to \\infty\\), we define</p>
\\[\\int_a^b f(x)\\,dx = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} f(x_i^*) \\cdot \\Delta x.\\]
<p>This is the <strong>definite integral</strong> of \\(f\\) from \\(a\\) to \\(b\\), and it equals the net signed area under the curve.</p>
</div>

<p>The integral symbol \\(\\int\\) is an elongated "S" for "sum," introduced by Leibniz in the 1670s. The \\(dx\\) reminds us that we are summing thin slices of width \\(dx\\).</p>

<p>Note: "net signed area" means that regions below the \\(x\\)-axis count as <em>negative</em>. This is important when \\(f\\) takes negative values.</p>

<div class="env-block example">
<div class="env-label">Example 17.3</div>
<p>Estimate the area under \\(f(x) = x^2\\) from \\(x = 0\\) to \\(x = 1\\) using a left Riemann sum with \\(n = 4\\).</p>
<p>\\(\\Delta x = 1/4\\). Sample points: \\(0, 0.25, 0.5, 0.75\\).</p>
\\[L_4 = (0^2 + 0.25^2 + 0.5^2 + 0.75^2) \\cdot 0.25 = (0 + 0.0625 + 0.25 + 0.5625)(0.25) = 0.21875.\\]
<p>The exact area is \\(\\int_0^1 x^2\\,dx = 1/3 \\approx 0.3333\\). With more rectangles, the sum gets closer.</p>
</div>

<div class="viz-placeholder" data-viz="riemann-sum-viz"></div>
`,
            visualizations: [
                {
                    id: 'riemann-sum-viz',
                    title: 'Riemann Sum: Rectangles Under a Curve',
                    description: 'Adjust the number of rectangles \\(n\\) and the sample point type. As \\(n \\to \\infty\\), all sums converge to the exact area (the definite integral).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 440,
                            scale: 60, originX: 80, originY: 370
                        });
                        var n = 6;
                        var sumType = 0; // 0=left, 1=right, 2=mid
                        var funcChoice = 0;
                        var funcs = [
                            {
                                name: 'x\u00B2',
                                fn: function(x) { return x * x; },
                                a: 0, b: 3,
                                exact: function(a, b) { return (b * b * b - a * a * a) / 3; }
                            },
                            {
                                name: 'sin(x)+1',
                                fn: function(x) { return Math.sin(x) + 1; },
                                a: 0, b: Math.PI,
                                exact: function(a, b) { return -Math.cos(b) + Math.cos(a) + (b - a); }
                            },
                            {
                                name: '\u221A(x)',
                                fn: function(x) { return Math.sqrt(Math.max(x, 0)); },
                                a: 0, b: 4,
                                exact: function(a, b) { return 2 / 3 * (Math.pow(b, 1.5) - Math.pow(a, 1.5)); }
                            }
                        ];

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var fc = funcs[funcChoice];
                            var a = fc.a, b = fc.b;
                            var dx = (b - a) / n;
                            var typeNames = ['Left', 'Right', 'Midpoint'];
                            var typeStr = typeNames[sumType];

                            // Shade exact area lightly
                            viz.shadeUnder(fc.fn, a, b, viz.colors.blue + '15');

                            // Riemann rectangles
                            var rSum = 0;
                            for (var i = 0; i < n; i++) {
                                var xL = a + i * dx;
                                var xR = xL + dx;
                                var xStar;
                                if (sumType === 0) xStar = xL;
                                else if (sumType === 1) xStar = xR;
                                else xStar = (xL + xR) / 2;

                                var fVal = fc.fn(xStar);
                                rSum += fVal * dx;

                                // Draw rectangle
                                var s1 = viz.toScreen(xL, Math.max(fVal, 0));
                                var s2 = viz.toScreen(xR, Math.min(fVal, 0));
                                var rw = s2[0] - s1[0];
                                var rh = s2[1] - s1[1];

                                ctx.fillStyle = viz.colors.teal + '44';
                                ctx.fillRect(s1[0], s1[1], rw, rh);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(s1[0], s1[1], rw, rh);

                                // Sample point marker
                                var spt = viz.toScreen(xStar, fVal);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.arc(spt[0], spt[1], 3, 0, Math.PI * 2); ctx.fill();
                            }

                            // Draw the curve (on top)
                            viz.drawFunction(fc.fn, Math.max(a - 0.5, -1), b + 0.5, viz.colors.blue, 2.5);

                            // Exact area
                            var exactArea = fc.exact(a, b);
                            var error = Math.abs(rSum - exactArea);

                            // Info panel
                            viz.screenText('f(x) = ' + fc.name + ',  [' + a.toFixed(1) + ', ' + b.toFixed(2) + ']', 10, 16, viz.colors.blue, 13, 'left', 'top');
                            viz.screenText(typeStr + ' Riemann sum (n=' + n + '): ' + rSum.toFixed(6), 10, 38, viz.colors.teal, 13, 'left', 'top');
                            viz.screenText('Exact integral: ' + exactArea.toFixed(6), 10, 58, viz.colors.green, 13, 'left', 'top');
                            viz.screenText('Error: ' + error.toFixed(6), 10, 78, error < 0.01 ? viz.colors.green : viz.colors.orange, 12, 'left', 'top');
                        }

                        VizEngine.createSlider(controls, 'n (rectangles)', 1, 50, 6, 1, function(v) { n = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'Type (0=L, 1=R, 2=M)', 0, 2, 0, 1, function(v) { sumType = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'Function', 0, 2, 0, 1, function(v) { funcChoice = Math.round(v); draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Estimate the area under \\(f(x) = x^2\\) from \\(x = 0\\) to \\(x = 2\\) using a right Riemann sum with \\(n = 4\\).',
                    hint: '\\(\\Delta x = 0.5\\). Sample points: \\(0.5, 1, 1.5, 2\\).',
                    solution: '\\(R_4 = (0.25 + 1 + 2.25 + 4)(0.5) = 7.5(0.5) = 3.75\\). The exact answer is \\(8/3 \\approx 2.667\\); the right sum overestimates since \\(f\\) is increasing.'
                },
                {
                    question: 'For \\(f(x) = 3x\\) on \\([0, 4]\\), compute the exact area using geometry and verify with a Riemann sum formula.',
                    hint: 'The region is a triangle. Also try the right sum: \\(R_n = \\sum_{i=1}^n 3 \\cdot \\frac{4i}{n} \\cdot \\frac{4}{n}\\).',
                    solution: 'Triangle: \\(\\frac{1}{2} \\cdot 4 \\cdot 12 = 24\\). Riemann: \\(R_n = \\frac{48}{n^2} \\sum_{i=1}^n i = \\frac{48}{n^2} \\cdot \\frac{n(n+1)}{2} = 24 \\cdot \\frac{n+1}{n} \\to 24\\) as \\(n \\to \\infty\\).'
                },
                {
                    question: 'Why does the midpoint Riemann sum generally give a better approximation than left or right sums with the same \\(n\\)?',
                    hint: 'Think about cancellation of overestimates and underestimates within each subinterval.',
                    solution: 'The midpoint method samples at the center of each subinterval. For smooth functions, the overestimate on one side of the midpoint tends to cancel the underestimate on the other side, leading to a second-order error (error proportional to \\(1/n^2\\)) rather than first-order (\\(1/n\\)).'
                },
                {
                    question: 'Express the area under \\(f(x) = x^3\\) from 0 to 1 as a limit of right Riemann sums and evaluate it.',
                    hint: '\\(R_n = \\sum_{i=1}^n (i/n)^3 \\cdot (1/n) = \\frac{1}{n^4} \\sum i^3\\). Use the formula \\(\\sum_{i=1}^n i^3 = [n(n+1)/2]^2\\).',
                    solution: '\\(R_n = \\frac{1}{n^4} \\cdot \\left[\\frac{n(n+1)}{2}\\right]^2 = \\frac{(n+1)^2}{4n^2} \\to \\frac{1}{4}\\) as \\(n \\to \\infty\\). So \\(\\int_0^1 x^3\\,dx = \\frac{1}{4}\\).'
                }
            ]
        },

        // ============================================================
        // Section 3: What Comes Next
        // ============================================================
        {
            id: 'what-comes-next',
            title: 'What Comes Next',
            content: `
<h2>What Comes Next</h2>

<p>This chapter introduced the two central problems of calculus:</p>

<ol>
<li><strong>The Tangent Line Problem</strong> leads to the <strong>derivative</strong>: the instantaneous rate of change.</li>
<li><strong>The Area Problem</strong> leads to the <strong>integral</strong>: the accumulated total.</li>
</ol>

<p>The remarkable <strong>Fundamental Theorem of Calculus</strong> connects these two seemingly different problems: differentiation and integration are <em>inverse operations</em>.</p>

<div class="env-block theorem">
<div class="env-label">Preview — Fundamental Theorem of Calculus</div>
<p>If \\(f\\) is continuous on \\([a, b]\\) and \\(F'(x) = f(x)\\), then</p>
\\[\\int_a^b f(x)\\,dx = F(b) - F(a).\\]
<p>That is, to compute the area under a curve, you only need to find an <strong>antiderivative</strong> and evaluate it at the endpoints. No Riemann sums needed!</p>
</div>

<div class="env-block example">
<div class="env-label">Example 17.4</div>
<p>The derivative of \\(F(x) = \\frac{x^3}{3}\\) is \\(F'(x) = x^2\\). Therefore,</p>
\\[\\int_0^1 x^2\\,dx = F(1) - F(0) = \\frac{1}{3} - 0 = \\frac{1}{3}.\\]
<p>This confirms our earlier Riemann sum estimate of approximately 0.333.</p>
</div>

<p>In the <strong>Calculus</strong> course that follows, you will:</p>
<ul>
<li>Define the derivative precisely and learn rules for computing it (power rule, chain rule, product rule).</li>
<li>Use derivatives to solve optimization problems, analyze the shape of graphs, and model rates of change.</li>
<li>Define the integral precisely and learn the Fundamental Theorem.</li>
<li>Apply integrals to compute areas, volumes, arc lengths, work, and more.</li>
</ul>

<p>Everything you have learned in this precalculus course, from functions and transformations to trigonometry and limits, provides the foundation for this next step.</p>

<div class="env-block example">
<div class="env-label">Example 17.5 — A Taste of the Power Rule</div>
<p>You can already guess the derivative of \\(x^n\\) from the pattern:</p>
<ul>
<li>\\(f(x) = x^2 \\Rightarrow f'(x) = 2x\\)</li>
<li>\\(f(x) = x^3 \\Rightarrow f'(x) = 3x^2\\)</li>
<li>\\(f(x) = x^4 \\Rightarrow f'(x) = 4x^3\\)</li>
</ul>
<p>In general, \\(\\frac{d}{dx} x^n = nx^{n-1}\\). This is the <strong>power rule</strong>, the first differentiation formula you will learn in calculus.</p>
</div>

<p>The journey from precalculus to calculus is one of the great intellectual transitions in mathematics. You already understand limits. You have seen the secant line approach the tangent. You have watched Riemann sums converge to the integral. You are ready.</p>

<div class="viz-placeholder" data-viz="ftc-preview-viz"></div>
<div class="viz-placeholder" data-viz="calculus-roadmap-viz"></div>
`,
            visualizations: [
                {
                    id: 'ftc-preview-viz',
                    title: 'Fundamental Theorem Preview',
                    description: 'The shaded area under \\(f(x) = x^2\\) from 0 to \\(b\\) equals \\(F(b) = b^3/3\\). Drag \\(b\\) and watch the area match the antiderivative value.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 440,
                            scale: 55, originX: 80, originY: 370
                        });
                        var b = 2;

                        function f(x) { return x * x; }
                        function F(x) { return x * x * x / 3; }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Shade area from 0 to b
                            if (b > 0.01) {
                                viz.shadeUnder(f, 0, b, viz.colors.teal + '33');
                            }

                            // Draw f(x) = x^2
                            viz.drawFunction(f, -0.5, 5, viz.colors.blue, 2.5);

                            // Draw antiderivative F(x) = x^3/3
                            viz.drawFunction(F, -0.5, 5, viz.colors.orange, 2, 300);

                            // Mark the boundary
                            var bS = viz.toScreen(b, 0);
                            var fbS = viz.toScreen(b, f(b));
                            ctx.strokeStyle = viz.colors.yellow + '88';
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(bS[0], bS[1]); ctx.lineTo(fbS[0], fbS[1]); ctx.stroke();
                            ctx.setLineDash([]);

                            viz.drawPoint(b, f(b), viz.colors.blue, null, 5);
                            viz.drawPoint(b, F(b), viz.colors.orange, null, 5);

                            // Area value
                            var area = F(b) - F(0);

                            viz.screenText('f(x) = x\u00B2  (blue curve)', 10, 16, viz.colors.blue, 12, 'left', 'top');
                            viz.screenText('F(x) = x\u00B3/3  (orange, antiderivative)', 10, 36, viz.colors.orange, 12, 'left', 'top');
                            viz.screenText('Area = F(' + b.toFixed(1) + ') - F(0) = ' + area.toFixed(4), 10, 60, viz.colors.teal, 14, 'left', 'top');
                            viz.screenText('b = ' + b.toFixed(2), bS[0], bS[1] + 14, viz.colors.yellow, 11, 'center', 'top');

                            // Riemann sum comparison (n=20)
                            var riemannN = 20;
                            var dx = b / riemannN;
                            var rSum = 0;
                            for (var i = 0; i < riemannN; i++) {
                                rSum += f(i * dx + dx / 2) * dx;
                            }
                            viz.screenText('Midpoint sum (n=20): ' + rSum.toFixed(4), 10, 82, viz.colors.text, 11, 'left', 'top');
                        }

                        VizEngine.createSlider(controls, 'b', 0.1, 4.5, 2, 0.1, function(v) { b = v; draw(); });
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'calculus-roadmap-viz',
                    title: 'The Calculus Roadmap',
                    description: 'A visual summary of how precalculus topics feed into the two pillars of calculus, connected by the Fundamental Theorem.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 360,
                            scale: 30, originX: 280, originY: 180
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Background
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, 0, viz.width, viz.height);

                            // Helper: draw rounded box
                            function drawBox(x, y, w, h, fill, stroke, text, textColor, fontSize) {
                                var r = 8;
                                ctx.beginPath();
                                ctx.moveTo(x + r, y);
                                ctx.lineTo(x + w - r, y);
                                ctx.quadraticCurveTo(x + w, y, x + w, y + r);
                                ctx.lineTo(x + w, y + h - r);
                                ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
                                ctx.lineTo(x + r, y + h);
                                ctx.quadraticCurveTo(x, y + h, x, y + h - r);
                                ctx.lineTo(x, y + r);
                                ctx.quadraticCurveTo(x, y, x + r, y);
                                ctx.closePath();
                                if (fill) { ctx.fillStyle = fill; ctx.fill(); }
                                if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
                                ctx.fillStyle = textColor || viz.colors.white;
                                ctx.font = (fontSize || 13) + 'px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                // Split text on newlines
                                var lines = text.split('\n');
                                for (var i = 0; i < lines.length; i++) {
                                    ctx.fillText(lines[i], x + w / 2, y + h / 2 + (i - (lines.length - 1) / 2) * (fontSize || 13) * 1.3);
                                }
                            }

                            // Helper: arrow
                            function drawArrow(x1, y1, x2, y2, color) {
                                ctx.strokeStyle = color; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
                                var angle = Math.atan2(y2 - y1, x2 - x1);
                                ctx.fillStyle = color;
                                ctx.beginPath();
                                ctx.moveTo(x2, y2);
                                ctx.lineTo(x2 - 10 * Math.cos(angle - 0.3), y2 - 10 * Math.sin(angle - 0.3));
                                ctx.lineTo(x2 - 10 * Math.cos(angle + 0.3), y2 - 10 * Math.sin(angle + 0.3));
                                ctx.closePath(); ctx.fill();
                            }

                            // Precalculus foundation
                            drawBox(20, 280, 520, 55, viz.colors.grid, viz.colors.text, 'PRECALCULUS: Functions, Trigonometry, Limits, Sequences', viz.colors.text, 12);

                            // Derivative box
                            drawBox(30, 80, 200, 70, viz.colors.blue + '33', viz.colors.blue, 'DERIVATIVE\nInstantaneous Rate\nTangent Line Slope', viz.colors.blue, 12);

                            // Integral box
                            drawBox(330, 80, 200, 70, viz.colors.teal + '33', viz.colors.teal, 'INTEGRAL\nAccumulated Total\nArea Under Curve', viz.colors.teal, 12);

                            // FTC box (center)
                            drawBox(170, 170, 220, 50, viz.colors.orange + '33', viz.colors.orange, 'FUNDAMENTAL THEOREM\nConnects differentiation & integration', viz.colors.orange, 11);

                            // Arrows: precalculus -> derivative, precalculus -> integral
                            drawArrow(130, 280, 130, 155, viz.colors.text);
                            drawArrow(430, 280, 430, 155, viz.colors.text);

                            // Arrows: derivative <-> FTC <-> integral
                            drawArrow(230, 115, 280, 170, viz.colors.orange);
                            drawArrow(330, 115, 280, 170, viz.colors.orange);
                            drawArrow(280, 170, 230, 150, viz.colors.orange);
                            drawArrow(280, 170, 330, 150, viz.colors.orange);

                            // Title
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('The Calculus Roadmap', viz.width / 2, 15);

                            // "You are here" marker
                            ctx.fillStyle = viz.colors.green; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u2605 You are here \u2605', 280, 348);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'If \\(F(x) = x^4/4\\) is an antiderivative of \\(f(x) = x^3\\), use the Fundamental Theorem preview to evaluate \\(\\int_0^2 x^3\\,dx\\).',
                    hint: 'Compute \\(F(2) - F(0)\\).',
                    solution: '\\(F(2) - F(0) = \\frac{16}{4} - 0 = 4\\).'
                },
                {
                    question: 'The velocity of a car at time \\(t\\) is \\(v(t) = 3t^2\\) m/s. What does \\(\\int_0^5 v(t)\\,dt\\) represent, and what is its value?',
                    hint: 'The integral of velocity is displacement. Use \\(F(t) = t^3\\).',
                    solution: '\\(\\int_0^5 3t^2\\,dt\\) represents the total displacement. Since \\(F(t) = t^3\\), the answer is \\(5^3 - 0 = 125\\) meters.'
                },
                {
                    question: 'In your own words, explain why differentiation and integration are "inverse operations."',
                    hint: 'Think about what happens if you first accumulate (integrate), then find the rate (differentiate), or vice versa.',
                    solution: 'If you accumulate \\(f(x)\\) by integration to get \\(F(x) = \\int_a^x f(t)\\,dt\\), then differentiate, you recover \\(F\'(x) = f(x)\\). Conversely, if you differentiate \\(F\\) to get \\(f\\), then integrate \\(f\\) back, you recover \\(F\\) (up to a constant). They undo each other, just as addition undoes subtraction.'
                },
                {
                    question: 'Use a left Riemann sum with \\(n = 5\\) to estimate \\(\\int_1^2 \\frac{1}{x}\\,dx\\). Compare to the exact value \\(\\ln 2 \\approx 0.6931\\).',
                    hint: '\\(\\Delta x = 0.2\\). Sample points: \\(1, 1.2, 1.4, 1.6, 1.8\\).',
                    solution: '\\(L_5 = (1 + 1/1.2 + 1/1.4 + 1/1.6 + 1/1.8)(0.2) = (1 + 0.8333 + 0.7143 + 0.625 + 0.5556)(0.2) \\approx 0.7456\\). Error: \\(|0.7456 - 0.6931| \\approx 0.053\\), about 7.6% off.'
                },
                {
                    question: 'Explain geometrically why the left Riemann sum overestimates \\(\\int_1^2 \\frac{1}{x}\\,dx\\) while the right sum underestimates it.',
                    hint: 'Is \\(f(x) = 1/x\\) increasing or decreasing on \\([1, 2]\\)?',
                    solution: 'Since \\(f(x) = 1/x\\) is <strong>decreasing</strong> on \\([1,2]\\), the left endpoint of each subinterval gives the maximum value, making each rectangle too tall (overestimate). The right endpoint gives the minimum, making each rectangle too short (underestimate).'
                }
            ]
        }
    ]
});
