// === Chapter 6: Exponential & Logarithmic Equations ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch06',
    number: 6,
    title: 'Exponential & Log Equations',
    subtitle: 'Solving equations with exponentials and logarithms, and real-world applications in population, decay, and pH',
    sections: [
        // ═══════════════════════════════════════════════════════════════
        // SECTION 1: Solving Exponential Equations
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch06-sec01',
            title: 'Solving Exponential Equations',
            content: `
<h2>6.1 Solving Exponential Equations</h2>

<p class="section-roadmap"><em>In this section you will master two key strategies for solving equations where the unknown lives in the exponent: matching bases, and taking logarithms of both sides.</em></p>

<div class="env-block intuition">
<strong>The Core Idea.</strong>
An exponential equation has the variable in the exponent, like \\(3^{2x+1} = 81\\) or \\(5^x = 17\\). Since exponential functions are one-to-one, equal outputs mean equal inputs, and logarithms let us "bring down" the exponent.
</div>

<h3>Strategy 1: Same-Base Method</h3>

<div class="env-block theorem">
<div class="env-title">One-to-One Property of Exponentials</div>
<div class="env-body"><p>If \\(b > 0\\) and \\(b \\neq 1\\), then</p>
\\[
b^m = b^n \\quad \\Longleftrightarrow \\quad m = n.
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 6.1.1</div>
<div class="env-body">
<p>Solve \\(4^{x+1} = 8^x\\).</p>
<p>Rewrite in base 2: \\((2^2)^{x+1} = (2^3)^x\\), so \\(2^{2x+2} = 2^{3x}\\).</p>
<p>Equate exponents: \\(2x + 2 = 3x\\), giving \\(x = 2\\).</p>
<p>Check: \\(4^3 = 64\\) and \\(8^2 = 64\\). \\(\\checkmark\\)</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 6.1.2</div>
<div class="env-body">
<p>Solve \\(27^{x-1} = 9^{2x}\\).</p>
<p>Rewrite in base 3: \\((3^3)^{x-1} = (3^2)^{2x}\\), so \\(3^{3x-3} = 3^{4x}\\).</p>
<p>Equate exponents: \\(3x - 3 = 4x\\), giving \\(x = -3\\).</p>
</div>
</div>

<h3>Strategy 2: Taking Logarithms</h3>

<p>When the same-base approach is not feasible, take the natural log (or any log) of both sides.</p>

<div class="env-block example">
<div class="env-title">Example 6.1.3</div>
<div class="env-body">
<p>Solve \\(5^x = 17\\).</p>
<p>Take \\(\\ln\\) of both sides: \\(x \\ln 5 = \\ln 17\\), so</p>
\\[
x = \\frac{\\ln 17}{\\ln 5} \\approx \\frac{2.833}{1.609} \\approx 1.760.
\\]
</div>
</div>

<h3>Equations with \\(e\\)</h3>

<div class="env-block example">
<div class="env-title">Example 6.1.4</div>
<div class="env-body">
<p>Solve \\(e^{2x} - 5e^x + 6 = 0\\).</p>
<p>Let \\(u = e^x\\): \\(u^2 - 5u + 6 = (u-2)(u-3) = 0\\).</p>
<p>So \\(e^x = 2\\) giving \\(x = \\ln 2 \\approx 0.693\\), or \\(e^x = 3\\) giving \\(x = \\ln 3 \\approx 1.099\\).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-exp-solve"></div>
`,
            exercises: [
                {
                    question: 'Solve \\(9^{2x} = 27^{x+1}\\).',
                    hint: 'Write both sides as powers of 3: \\(9 = 3^2\\) and \\(27 = 3^3\\).',
                    solution: '\\((3^2)^{2x} = (3^3)^{x+1}\\) gives \\(3^{4x} = 3^{3x+3}\\). Equating exponents: \\(4x = 3x + 3\\), so \\(x = 3\\).'
                },
                {
                    question: 'Solve \\(7^{x} = 200\\). Round to three decimal places.',
                    hint: 'Take \\(\\ln\\) of both sides: \\(x \\ln 7 = \\ln 200\\).',
                    solution: '\\(x = \\frac{\\ln 200}{\\ln 7} \\approx \\frac{5.298}{1.946} \\approx 2.723\\).'
                },
                {
                    question: 'Solve \\(e^{2x} - 7e^x + 10 = 0\\).',
                    hint: 'Let \\(u = e^x\\). The equation becomes \\(u^2 - 7u + 10 = 0\\).',
                    solution: 'Factor: \\((u - 2)(u - 5) = 0\\), so \\(u = 2\\) or \\(u = 5\\). Thus \\(x = \\ln 2 \\approx 0.693\\) or \\(x = \\ln 5 \\approx 1.609\\).'
                },
                {
                    question: 'Solve \\(3 \\cdot 2^{x-1} = 48\\).',
                    hint: 'Divide both sides by 3, then recognize the power of 2.',
                    solution: '\\(2^{x-1} = 16 = 2^4\\), so \\(x - 1 = 4\\), giving \\(x = 5\\).'
                },
                {
                    question: 'Solve \\(2^{x+3} = 5^{x-1}\\). Round to three decimal places.',
                    hint: 'Take \\(\\ln\\) of both sides and collect terms with \\(x\\).',
                    solution: '\\((x+3)\\ln 2 = (x-1)\\ln 5\\). Expanding: \\(x\\ln 2 + 3\\ln 2 = x\\ln 5 - \\ln 5\\). So \\(x(\\ln 2 - \\ln 5) = -\\ln 5 - 3\\ln 2\\), giving \\(x = \\frac{-\\ln 5 - 3\\ln 2}{\\ln 2 - \\ln 5} \\approx \\frac{-1.609 - 2.079}{0.693 - 1.609} \\approx 4.026\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-exp-solve-steps',
                    title: 'Step-by-Step Exponential Equation Solver',
                    description: 'Walk through the process of solving an exponential equation. Enter a base and target, and see each algebraic step.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var base = 2, target = 16;

                        VizEngine.createSlider(controls, 'base b', 2, 10, base, 1, function(v) { base = v; draw(); });
                        VizEngine.createSlider(controls, 'target c', 1, 1000, target, 1, function(v) { target = v; draw(); });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var solution = Math.log(target) / Math.log(base);

                            // Check if it's a "nice" solution
                            var isNice = Math.abs(solution - Math.round(solution)) < 0.001;
                            var niceVal = Math.round(solution);

                            var steps = [];
                            steps.push('Equation: ' + base + '^x = ' + target);
                            if (isNice) {
                                steps.push('Method: Same-base recognition');
                                steps.push(base + '^' + niceVal + ' = ' + Math.round(Math.pow(base, niceVal)));
                                steps.push('Therefore x = ' + niceVal);
                            } else {
                                steps.push('Method: Take ln of both sides');
                                steps.push('ln(' + base + '^x) = ln(' + target + ')');
                                steps.push('x ln(' + base + ') = ln(' + target + ')');
                                steps.push('x = ln(' + target + ') / ln(' + base + ')');
                                steps.push('x = ' + Math.log(target).toFixed(4) + ' / ' + Math.log(base).toFixed(4));
                                steps.push('x \u2248 ' + solution.toFixed(4));
                            }

                            var startY = H * 0.15;
                            var lineH = 30;

                            // Title
                            viz.screenText('Solving ' + base + '^x = ' + target, W / 2, startY - 20, viz.colors.orange, 16);

                            // Steps
                            for (var i = 0; i < steps.length; i++) {
                                var color = i === steps.length - 1 ? viz.colors.green : viz.colors.white;
                                var size = i === steps.length - 1 ? 15 : 13;
                                viz.screenText('Step ' + (i + 1) + ': ' + steps[i], W / 2, startY + i * lineH + 20, color, size);
                            }

                            // Visual bar
                            var barY = H - 60;
                            var barW = W - 100;
                            var barLeft = 50;

                            ctx.fillStyle = viz.colors.blue + '33';
                            ctx.fillRect(barLeft, barY, barW, 20);

                            var fillFrac = Math.min(solution / 10, 1);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(barLeft, barY, barW * fillFrac, 20);

                            viz.screenText('x = ' + solution.toFixed(3), barLeft + barW * fillFrac, barY - 8, viz.colors.green, 12);
                            viz.screenText('0', barLeft, barY + 30, viz.colors.text, 10);
                            viz.screenText('10', barLeft + barW, barY + 30, viz.colors.text, 10);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-exp-solve',
                    title: 'Graphical Solution of Exponential Equations',
                    description: 'Solving \\(b^x = c\\) means finding where the blue curve \\(y = b^x\\) meets the orange line \\(y = c\\). Adjust \\(b\\) and \\(c\\) to see how the intersection changes.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: 120, originY: 260 });
                        var ctx = viz.ctx;
                        var base = 2, target = 10;

                        VizEngine.createSlider(controls, 'base b', 1.2, 5, base, 0.1, function(v) { base = v; draw(); });
                        VizEngine.createSlider(controls, 'target c', 1, 50, target, 1, function(v) { target = v; draw(); });

                        function drawCurve(f, xMin, xMax, color, lw) {
                            ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var x = xMin + (xMax - xMin) * i / 400;
                                var y = f(x);
                                if (!isFinite(y) || y > 20 || y < -5) { started = false; continue; }
                                var pt = viz.toScreen(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var dispTarget = Math.min(target, 18);
                            var solution = Math.log(target) / Math.log(base);

                            drawCurve(function(x) { return Math.pow(base, x); }, -3, 12, viz.colors.blue, 2.5);

                            if (dispTarget <= 18) {
                                viz.drawSegment(-3, dispTarget, 12, dispTarget, viz.colors.orange, 1.5, true);
                                viz.drawText('y = ' + target.toFixed(0), -2, dispTarget + 0.8, viz.colors.orange, 12);
                            }

                            if (isFinite(solution) && solution > -3 && solution < 12) {
                                var iy = Math.pow(base, solution);
                                if (iy <= 18) {
                                    viz.drawSegment(solution, 0, solution, iy, viz.colors.green + '66', 1, true);
                                    viz.drawPoint(solution, iy, viz.colors.green, '', 6);
                                    viz.drawText('x = ' + solution.toFixed(3), solution, -1, viz.colors.green, 13);
                                }
                            }

                            viz.drawText('y = ' + base.toFixed(1) + '^x', 2, 14, viz.colors.blue, 13);
                            viz.screenText('Solution: x = ln(' + target.toFixed(0) + ')/ln(' + base.toFixed(1) + ') \u2248 ' + solution.toFixed(3), viz.width / 2, viz.height - 12, viz.colors.white, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 2: Solving Logarithmic Equations
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch06-sec02',
            title: 'Solving Logarithmic Equations',
            content: `
<h2>6.2 Solving Logarithmic Equations</h2>

<p class="section-roadmap"><em>In this section you will learn to solve equations that contain logarithms by converting to exponential form, combining log terms, and checking for extraneous solutions.</em></p>

<h3>Basic Strategy: Convert to Exponential Form</h3>

<p>The key idea: isolate the logarithm, then rewrite using \\(\\log_b(x) = y \\Leftrightarrow b^y = x\\).</p>

<div class="env-block example">
<div class="env-title">Example 6.2.1</div>
<div class="env-body">
<p>Solve \\(\\log_2(x) = 5\\).</p>
<p>Convert: \\(x = 2^5 = 32\\). Check: \\(\\log_2(32) = 5\\). \\(\\checkmark\\)</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 6.2.2</div>
<div class="env-body">
<p>Solve \\(\\log_3(2x - 1) = 4\\).</p>
<p>Convert: \\(2x - 1 = 3^4 = 81\\), so \\(2x = 82\\), giving \\(x = 41\\).</p>
<p>Check: \\(\\log_3(81) = 4\\). \\(\\checkmark\\)</p>
</div>
</div>

<h3>Using Log Properties to Combine Terms</h3>

<p>When an equation has multiple log terms, use the product, quotient, or power rules to combine them into a single logarithm.</p>

<div class="env-block example">
<div class="env-title">Example 6.2.3</div>
<div class="env-body">
<p>Solve \\(\\log(x) + \\log(x - 3) = 1\\).</p>
<p>Combine: \\(\\log(x(x-3)) = 1\\), so \\(x(x-3) = 10\\).</p>
<p>Expand: \\(x^2 - 3x - 10 = 0 \\Rightarrow (x-5)(x+2) = 0\\), giving \\(x = 5\\) or \\(x = -2\\).</p>
<p>Check domain: \\(\\log(x)\\) needs \\(x > 0\\) and \\(\\log(x-3)\\) needs \\(x > 3\\). So \\(x = -2\\) is <strong>extraneous</strong>.</p>
<p>Solution: \\(x = 5\\).</p>
</div>
</div>

<h3>Logarithmic Equations with Multiple Bases</h3>

<div class="env-block example">
<div class="env-title">Example 6.2.4</div>
<div class="env-body">
<p>Solve \\(\\log_2(x) = \\log_8(27)\\).</p>
<p>Convert the right side: \\(\\log_8(27) = \\frac{\\ln 27}{\\ln 8} = \\frac{3\\ln 3}{3\\ln 2} = \\frac{\\ln 3}{\\ln 2} = \\log_2(3)\\).</p>
<p>So \\(\\log_2(x) = \\log_2(3)\\), giving \\(x = 3\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 6.2.5</div>
<div class="env-body">
<p>Solve \\(\\ln(x^2 - 1) = 0\\).</p>
<p>\\(x^2 - 1 = e^0 = 1\\), so \\(x^2 = 2\\), giving \\(x = \\pm\\sqrt{2}\\).</p>
<p>Check domain: \\(x^2 - 1 > 0\\) requires \\(|x| > 1\\). Both \\(\\sqrt{2}\\) and \\(-\\sqrt{2}\\) satisfy this. \\(\\checkmark\\)</p>
</div>
</div>

<div class="env-block remark">
<div class="env-title">Always Check for Extraneous Solutions!</div>
<div class="env-body"><p>Algebraic manipulations can introduce values that make a logarithmic argument zero or negative. Always verify that each candidate keeps every log argument positive.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-log-solve"></div>

<div class="viz-placeholder" data-viz="viz-log-domain"></div>
`,
            exercises: [
                {
                    question: 'Solve \\(\\ln(x + 4) = 3\\). Round to two decimal places.',
                    hint: 'Convert to exponential form: \\(x + 4 = e^3\\).',
                    solution: '\\(x + 4 = e^3 \\approx 20.086\\), so \\(x \\approx 16.09\\).'
                },
                {
                    question: 'Solve \\(\\log_2(x) + \\log_2(x - 2) = 3\\).',
                    hint: 'Combine using the product rule: \\(\\log_2(x(x-2)) = 3\\).',
                    solution: '\\(x(x-2) = 2^3 = 8\\), so \\(x^2 - 2x - 8 = (x-4)(x+2) = 0\\). Since \\(x > 2\\) is required, \\(x = 4\\).'
                },
                {
                    question: 'Solve \\(\\log(x + 5) - \\log(x - 1) = \\log(4)\\).',
                    hint: 'Use the quotient rule on the left side.',
                    solution: '\\(\\log\\!\\left(\\frac{x+5}{x-1}\\right) = \\log(4)\\), so \\(\\frac{x+5}{x-1} = 4\\). Cross-multiply: \\(x+5 = 4x - 4\\), giving \\(x = 3\\). Check: \\(x-1 = 2 > 0\\). \\(\\checkmark\\)'
                },
                {
                    question: 'Solve \\(2\\ln(x) = \\ln(x + 6)\\).',
                    hint: 'Use the power rule: \\(\\ln(x^2) = \\ln(x + 6)\\).',
                    solution: '\\(x^2 = x + 6\\), so \\(x^2 - x - 6 = (x-3)(x+2) = 0\\). Since \\(x > 0\\), \\(x = 3\\).'
                },
                {
                    question: 'Solve \\(\\log_5(x^2 - 4) = \\log_5(3x)\\).',
                    hint: 'Since the bases match, set the arguments equal.',
                    solution: '\\(x^2 - 4 = 3x\\), so \\(x^2 - 3x - 4 = (x-4)(x+1) = 0\\). Check \\(3x > 0\\): \\(x = 4\\) works (\\(3(4)=12>0\\)), \\(x = -1\\) fails (\\(3(-1)=-3<0\\)). Solution: \\(x = 4\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-log-solve',
                    title: 'Solving Logarithmic Equations Graphically',
                    description: 'The teal curve is \\(y = \\log_b(x)\\) and the orange line is \\(y = c\\). Their intersection gives the solution \\(x = b^c\\).',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: 140, originY: 220 });
                        var ctx = viz.ctx;
                        var base = 2, c = 3;

                        VizEngine.createSlider(controls, 'base b', 1.5, 10, base, 0.1, function(v) { base = v; draw(); });
                        VizEngine.createSlider(controls, 'c', -2, 5, c, 0.5, function(v) { c = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            viz.drawFunction(function(x) { return Math.log(x) / Math.log(base); }, 0.01, 20, viz.colors.teal, 2.5);

                            viz.drawSegment(-1, c, 20, c, viz.colors.orange, 1.5, true);
                            viz.drawText('y = ' + c.toFixed(1), 0.3, c + 0.6, viz.colors.orange, 12);

                            var sol = Math.pow(base, c);
                            if (sol > 0 && sol < 20) {
                                viz.drawSegment(sol, 0, sol, c, viz.colors.green + '66', 1, true);
                                viz.drawPoint(sol, c, viz.colors.green, '', 6);
                                viz.drawText('x = ' + sol.toFixed(2), sol, -0.8, viz.colors.green, 12);
                            }

                            viz.drawText('y = log_' + base.toFixed(1) + '(x)', 12, Math.log(12) / Math.log(base) + 0.7, viz.colors.teal, 13);

                            viz.screenText('log_' + base.toFixed(1) + '(x) = ' + c.toFixed(1) + '  =>  x = ' + base.toFixed(1) + '^' + c.toFixed(1) + ' = ' + sol.toFixed(3), viz.width / 2, viz.height - 12, viz.colors.white, 12);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-log-domain',
                    title: 'Extraneous Solutions and Domain',
                    description: 'See why some algebraic solutions are extraneous. The shaded region shows where the log argument is positive (the domain). Solutions outside this region are invalid.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: 140, originY: 200 });
                        var ctx = viz.ctx;
                        var shift = 0;

                        VizEngine.createSlider(controls, 'shift h', -3, 5, shift, 0.5, function(v) { shift = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Shade domain region x > h
                            var leftEdge = viz.toScreen(shift, 0);
                            var rightEdge = viz.toScreen(20, 0);
                            ctx.fillStyle = viz.colors.green + '15';
                            ctx.fillRect(leftEdge[0], 0, rightEdge[0] - leftEdge[0], viz.height);

                            // Vertical asymptote at x = h
                            var asx = viz.toScreen(shift, 0)[0];
                            ctx.strokeStyle = viz.colors.red + '88';
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 4]);
                            ctx.beginPath(); ctx.moveTo(asx, 0); ctx.lineTo(asx, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            viz.drawFunction(function(x) { return Math.log(x - shift) / Math.log(2); }, shift + 0.01, 20, viz.colors.blue, 2.5);

                            viz.drawText('x = ' + shift.toFixed(1), shift + 0.2, 5, viz.colors.red, 12);
                            viz.drawText('y = log_2(x - ' + shift.toFixed(1) + ')', shift + 3, 3, viz.colors.blue, 12);
                            viz.screenText('Domain: x > ' + shift.toFixed(1) + ' (green region). Any solution with x \u2264 ' + shift.toFixed(1) + ' is extraneous.', viz.width / 2, viz.height - 12, viz.colors.white, 11);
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
            id: 'ch06-sec03',
            title: 'Applications',
            content: `
<h2>6.3 Applications of Exponential and Logarithmic Equations</h2>

<p class="section-roadmap"><em>In this section you will apply your equation-solving skills to real-world problems: population growth, radioactive half-life, compound interest, and the pH scale.</em></p>

<h3>Compound Interest</h3>

<div class="env-block definition">
<div class="env-title">Compound Interest</div>
<div class="env-body">
<p>An investment of \\(P\\) dollars at annual interest rate \\(r\\), compounded \\(n\\) times per year for \\(t\\) years, grows to</p>
\\[
A = P\\left(1 + \\frac{r}{n}\\right)^{nt}.
\\]
<p>As \\(n \\to \\infty\\), this becomes <strong>continuous compounding</strong>: \\(A = Pe^{rt}\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 6.3.0</div>
<div class="env-body">
<p>You invest $1,000 at 6% compounded quarterly. When will it double?</p>
\\[
2000 = 1000\\left(1 + \\frac{0.06}{4}\\right)^{4t} = 1000(1.015)^{4t}.
\\]
\\[
2 = (1.015)^{4t} \\;\\Rightarrow\\; \\ln 2 = 4t \\cdot \\ln(1.015) \\;\\Rightarrow\\; t = \\frac{\\ln 2}{4\\ln 1.015} \\approx 11.64 \\text{ years.}
\\]
</div>
</div>

<h3>Continuous Growth and Decay</h3>

<p>Many natural processes follow the model</p>
\\[
A(t) = A_0 \\, e^{rt},
\\]
<p>where \\(A_0\\) is the initial amount, \\(r\\) is the continuous rate (positive for growth, negative for decay), and \\(t\\) is time.</p>

<div class="env-block example">
<div class="env-title">Example 6.3.1 (Population Doubling)</div>
<div class="env-body">
<p>A city of 50,000 grows continuously at 2.5% per year. When will it reach 100,000?</p>
\\[
100000 = 50000\\,e^{0.025t} \\;\\Rightarrow\\; 2 = e^{0.025t} \\;\\Rightarrow\\; t = \\frac{\\ln 2}{0.025} \\approx 27.7 \\text{ years.}
\\]
</div>
</div>

<h3>Radioactive Half-Life</h3>

<div class="env-block definition">
<div class="env-title">Half-Life Formula</div>
<div class="env-body">
\\[
A(t) = A_0 \\cdot \\left(\\frac{1}{2}\\right)^{t/h}
\\]
<p>where \\(h\\) is the half-life. For carbon-14, \\(h \\approx 5730\\) years.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 6.3.2 (Carbon Dating)</div>
<div class="env-body">
<p>A fossil has 30% of its original carbon-14. How old is it?</p>
\\[
0.30 = \\left(\\frac{1}{2}\\right)^{t/5730} \\;\\Rightarrow\\; \\ln(0.30) = \\frac{t}{5730}\\ln(0.5) \\;\\Rightarrow\\; t = \\frac{5730 \\cdot \\ln(0.30)}{\\ln(0.5)} \\approx 9953 \\text{ years.}
\\]
</div>
</div>

<div class="viz-placeholder" data-viz="viz-half-life"></div>

<h3>The pH Scale</h3>

<div class="env-block definition">
<div class="env-title">pH</div>
<div class="env-body">
\\[
\\text{pH} = -\\log[H^+]
\\]
<p>where \\([H^+]\\) is hydrogen ion concentration in mol/L. Acidic: pH &lt; 7, neutral: pH = 7, basic: pH &gt; 7.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 6.3.3</div>
<div class="env-body">
<p>A solution has \\([H^+] = 4.7 \\times 10^{-9}\\) mol/L. Find the pH.</p>
\\[
\\text{pH} = -\\log(4.7 \\times 10^{-9}) = -(\\log 4.7 + \\log 10^{-9}) \\approx -(0.672 - 9) = 8.328.
\\]
<p>This solution is basic.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-ph-scale"></div>

<h3>Decibel Scale</h3>

<div class="env-block definition">
<div class="env-title">Sound Intensity Level</div>
<div class="env-body">
\\[
L = 10\\log\\!\\left(\\frac{I}{I_0}\\right) \\text{ dB},
\\]
<p>where \\(I_0 = 10^{-12}\\) W/m\\(^2\\) is the threshold of hearing.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 6.3.4</div>
<div class="env-body">
<p>A rock concert has intensity \\(I = 10^{-1}\\) W/m\\(^2\\). What is the decibel level?</p>
\\[
L = 10\\log\\!\\left(\\frac{10^{-1}}{10^{-12}}\\right) = 10\\log(10^{11}) = 110 \\text{ dB.}
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 6.3.5</div>
<div class="env-body">
<p>If one machine produces 80 dB, what intensity does 10 machines produce (assuming they add)?</p>
<p>One machine: \\(80 = 10\\log(I/I_0)\\), so \\(I = 10^8 \\cdot I_0 = 10^{-4}\\) W/m\\(^2\\).</p>
<p>Ten machines: total intensity \\(= 10 \\times 10^{-4} = 10^{-3}\\) W/m\\(^2\\).</p>
\\[
L = 10\\log\\!\\left(\\frac{10^{-3}}{10^{-12}}\\right) = 10\\log(10^9) = 90 \\text{ dB.}
\\]
<p>Doubling intensity adds only about 3 dB; 10 times the intensity adds 10 dB.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-compound-interest"></div>
`,
            exercises: [
                {
                    question: 'An investment of $5,000 earns 4% annual interest compounded continuously. When will it be worth $12,000?',
                    hint: 'Set up \\(12000 = 5000\\,e^{0.04t}\\) and solve for \\(t\\).',
                    solution: '\\(2.4 = e^{0.04t}\\), so \\(t = \\frac{\\ln 2.4}{0.04} \\approx \\frac{0.8755}{0.04} \\approx 21.9\\) years.'
                },
                {
                    question: 'Strontium-90 has a half-life of 28 years. If a sample has 40 grams now, how much remains after 84 years?',
                    hint: '84 years is exactly 3 half-lives.',
                    solution: 'After 3 half-lives: \\(40 \\cdot (1/2)^3 = 40/8 = 5\\) grams.'
                },
                {
                    question: 'A sample has 72% of its original carbon-14. Estimate its age to the nearest hundred years.',
                    hint: 'Use \\(0.72 = (1/2)^{t/5730}\\) and solve for \\(t\\).',
                    solution: '\\(t = \\frac{5730 \\cdot \\ln(0.72)}{\\ln(0.5)} = \\frac{5730 \\times (-0.3285)}{-0.6931} \\approx 2700\\) years.'
                },
                {
                    question: 'A solution has pH = 5.3. Find \\([H^+]\\).',
                    hint: 'Use \\([H^+] = 10^{-\\text{pH}}\\).',
                    solution: '\\([H^+] = 10^{-5.3} \\approx 5.01 \\times 10^{-6}\\) mol/L.'
                },
                {
                    question: 'You invest $3,000 at 5% compounded monthly. How long until it reaches $5,000?',
                    hint: 'Set \\(5000 = 3000(1 + 0.05/12)^{12t}\\) and solve for \\(t\\).',
                    solution: '\\(5/3 = (1.004167)^{12t}\\), so \\(12t \\cdot \\ln(1.004167) = \\ln(5/3)\\), giving \\(t = \\frac{\\ln(5/3)}{12\\ln(1.004167)} \\approx \\frac{0.5108}{0.04993} \\approx 10.23\\) years.'
                }
            ],
            visualizations: [
                {
                    id: 'viz-half-life',
                    title: 'Half-Life Decay Explorer',
                    description: 'Adjust the half-life and remaining percentage to see the age of the sample. The curve shows exponential decay over time.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 80, originY: 30 });
                        var ctx = viz.ctx;
                        var halfLife = 5730, pct = 50;

                        VizEngine.createSlider(controls, 'half-life (years)', 100, 10000, halfLife, 100, function(v) { halfLife = v; draw(); });
                        VizEngine.createSlider(controls, '% remaining', 1, 99, pct, 1, function(v) { pct = v; draw(); });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var margin = { left: 80, right: 30, top: 50, bottom: 60 };
                            var plotW = W - margin.left - margin.right;
                            var plotH = H - margin.top - margin.bottom;
                            var maxT = halfLife * 5;

                            function tToX(t) { return margin.left + (t / maxT) * plotW; }
                            function pToY(p) { return margin.top + (1 - p / 100) * plotH; }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(margin.left, margin.top);
                            ctx.lineTo(margin.left, margin.top + plotH);
                            ctx.lineTo(margin.left + plotW, margin.top + plotH);
                            ctx.stroke();

                            // Tick labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var k = 0; k <= 5; k++) {
                                var tVal = k * halfLife;
                                var tx = tToX(tVal);
                                ctx.beginPath(); ctx.moveTo(tx, margin.top + plotH); ctx.lineTo(tx, margin.top + plotH + 5); ctx.stroke();
                                ctx.fillText(Math.round(tVal).toLocaleString(), tx, margin.top + plotH + 8);
                            }
                            viz.screenText('Time (years)', W / 2, H - 8, viz.colors.text, 12);

                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (var p2 = 0; p2 <= 100; p2 += 25) {
                                var py = pToY(p2);
                                ctx.fillText(p2 + '%', margin.left - 8, py);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(margin.left, py); ctx.lineTo(margin.left + plotW, py); ctx.stroke();
                            }

                            // Decay curve
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var t = (i / 300) * maxT;
                                var pVal = 100 * Math.pow(0.5, t / halfLife);
                                var sx = tToX(t), sy = pToY(pVal);
                                i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Half-life markers
                            for (var n = 1; n <= 4; n++) {
                                var ht = n * halfLife;
                                var hp = 100 * Math.pow(0.5, n);
                                ctx.fillStyle = viz.colors.purple + '66';
                                ctx.beginPath(); ctx.arc(tToX(ht), pToY(hp), 4, 0, Math.PI * 2); ctx.fill();
                                viz.screenText(n + ' half-life', tToX(ht), pToY(hp) - 14, viz.colors.purple, 10);
                            }

                            // User selection
                            var age = halfLife * Math.log(100 / pct) / Math.log(2);
                            var curX = tToX(age), curY = pToY(pct);

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath(); ctx.moveTo(margin.left, curY); ctx.lineTo(curX, curY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(curX, curY); ctx.lineTo(curX, margin.top + plotH); ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();

                            viz.screenText('Remaining: ' + pct + '%  |  Age \u2248 ' + Math.round(age).toLocaleString() + ' years', W / 2, 20, viz.colors.orange, 14);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-compound-interest',
                    title: 'Compound Interest Growth',
                    description: 'Compare how different compounding frequencies affect your investment. Watch the gap between annual and continuous compounding.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var principal = 1000, rate = 0.06, years = 20;

                        VizEngine.createSlider(controls, 'principal ($)', 500, 10000, principal, 500, function(v) { principal = v; draw(); });
                        VizEngine.createSlider(controls, 'rate (%)', 1, 15, rate * 100, 0.5, function(v) { rate = v / 100; draw(); });
                        VizEngine.createSlider(controls, 'years', 5, 40, years, 1, function(v) { years = v; draw(); });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var margin = { left: 65, right: 20, top: 40, bottom: 55 };
                            var plotW = W - margin.left - margin.right;
                            var plotH = H - margin.top - margin.bottom;

                            var maxVal = principal * Math.exp(rate * years) * 1.1;

                            function tToX(t) { return margin.left + (t / years) * plotW; }
                            function vToY(v) { return margin.top + (1 - v / maxVal) * plotH; }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(margin.left, margin.top);
                            ctx.lineTo(margin.left, margin.top + plotH);
                            ctx.lineTo(margin.left + plotW, margin.top + plotH);
                            ctx.stroke();

                            // Year labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var y = 0; y <= years; y += 5) {
                                ctx.fillText(y, tToX(y), margin.top + plotH + 5);
                            }

                            var compounds = [
                                { n: 1, label: 'Annual', color: viz.colors.blue },
                                { n: 4, label: 'Quarterly', color: viz.colors.teal },
                                { n: 12, label: 'Monthly', color: viz.colors.orange },
                                { n: Infinity, label: 'Continuous', color: viz.colors.green }
                            ];

                            for (var c = 0; c < compounds.length; c++) {
                                var comp = compounds[c];
                                ctx.strokeStyle = comp.color; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i <= 200; i++) {
                                    var t = (i / 200) * years;
                                    var val;
                                    if (comp.n === Infinity) {
                                        val = principal * Math.exp(rate * t);
                                    } else {
                                        val = principal * Math.pow(1 + rate / comp.n, comp.n * t);
                                    }
                                    var px = tToX(t), py = vToY(val);
                                    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                // Final value label
                                var finalVal;
                                if (comp.n === Infinity) {
                                    finalVal = principal * Math.exp(rate * years);
                                } else {
                                    finalVal = principal * Math.pow(1 + rate / comp.n, comp.n * years);
                                }
                                viz.screenText(comp.label + ': $' + Math.round(finalVal).toLocaleString(), W - margin.right - 70, margin.top + 15 + c * 16, comp.color, 10, 'left');
                            }

                            viz.screenText('P = $' + principal + '  |  r = ' + (rate * 100).toFixed(1) + '%  |  ' + years + ' years', W / 2, H - 10, viz.colors.white, 11);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-ph-scale',
                    title: 'The pH Scale',
                    description: 'Drag the slider to set [H+] concentration and see the corresponding pH value on the color scale from acidic (red) to basic (blue).',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var phVal = 7;

                        VizEngine.createSlider(controls, 'pH', 0, 14, phVal, 0.1, function(v) { phVal = v; draw(); });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var barY = H / 2 - 25, barH = 50;
                            var margin = 50;
                            var barW = W - 2 * margin;

                            // Draw gradient bar
                            for (var i = 0; i < barW; i++) {
                                var pH = (i / barW) * 14;
                                var r, g, b;
                                if (pH < 7) {
                                    r = 220; g = Math.round(30 + (pH / 7) * 190); b = Math.round(30 + (pH / 7) * 50);
                                } else {
                                    r = Math.round(220 - ((pH - 7) / 7) * 180); g = Math.round(220 - ((pH - 7) / 7) * 100); b = Math.round(80 + ((pH - 7) / 7) * 170);
                                }
                                ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
                                ctx.fillRect(margin + i, barY, 1, barH);
                            }

                            // Border
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.strokeRect(margin, barY, barW, barH);

                            // pH labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var p = 0; p <= 14; p++) {
                                var px = margin + (p / 14) * barW;
                                ctx.fillText(p, px, barY + barH + 8);
                            }

                            // Indicator
                            var indX = margin + (phVal / 14) * barW;
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath();
                            ctx.moveTo(indX, barY - 5);
                            ctx.lineTo(indX - 8, barY - 20);
                            ctx.lineTo(indX + 8, barY - 20);
                            ctx.closePath();
                            ctx.fill();

                            var hConc = Math.pow(10, -phVal);
                            var concStr = hConc.toExponential(2);

                            viz.screenText('pH = ' + phVal.toFixed(1), W / 2, barY - 40, viz.colors.white, 16);
                            viz.screenText('[H+] = ' + concStr + ' mol/L', W / 2, barY - 60, viz.colors.text, 13);

                            var label = phVal < 6.5 ? 'ACIDIC' : (phVal > 7.5 ? 'BASIC' : 'NEUTRAL');
                            var labelColor = phVal < 6.5 ? viz.colors.red : (phVal > 7.5 ? viz.colors.blue : viz.colors.green);
                            viz.screenText(label, W / 2, barY + barH + 35, labelColor, 16);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        }
    ]
});
