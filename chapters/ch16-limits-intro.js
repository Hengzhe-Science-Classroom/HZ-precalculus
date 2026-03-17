// === Chapter 16: Limits — An Intuitive Introduction ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch16',
    number: 16,
    title: 'Limits: An Intuitive Introduction',
    subtitle: 'The gateway to calculus: what happens to f(x) as x approaches a value?',
    sections: [
        // ============================================================
        // Section 1: What Is a Limit?
        // ============================================================
        {
            id: 'what-is-a-limit',
            title: 'What Is a Limit?',
            content: `
<h2>What Is a Limit?</h2>

<p>Calculus is built on one central idea: the <strong>limit</strong>. Informally, the limit of \\(f(x)\\) as \\(x\\) approaches \\(a\\) is the value that \\(f(x)\\) gets closer and closer to, even if \\(f(a)\\) itself is undefined or different.</p>

<div class="env-block definition">
<div class="env-label">Definition 16.1 — Limit (Informal)</div>
<p>We write</p>
\\[\\lim_{x \\to a} f(x) = L\\]
<p>and say "the limit of \\(f(x)\\) as \\(x\\) approaches \\(a\\) equals \\(L\\)" if we can make \\(f(x)\\) as close to \\(L\\) as we wish by taking \\(x\\) sufficiently close to \\(a\\) (but not equal to \\(a\\)).</p>
</div>

<p>Key points:</p>
<ul>
<li>The limit is about what happens <em>near</em> \\(a\\), not <em>at</em> \\(a\\).</li>
<li>\\(f(a)\\) may not exist, or may differ from the limit.</li>
<li>We approach \\(a\\) from both sides.</li>
</ul>

<div class="env-block example">
<div class="env-label">Example 16.1</div>
<p>Consider \\(f(x) = \\frac{x^2 - 1}{x - 1}\\). This is undefined at \\(x = 1\\), but for \\(x \\neq 1\\),</p>
\\[f(x) = \\frac{(x-1)(x+1)}{x-1} = x + 1.\\]
<p>As \\(x \\to 1\\), \\(f(x) \\to 2\\). So \\(\\lim_{x \\to 1} \\frac{x^2-1}{x-1} = 2\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 16.2</div>
<p>\\(\\lim_{x \\to 3} (2x + 1) = 7\\). Since \\(f(x) = 2x+1\\) is continuous, the limit equals the function value.</p>
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 16.1 — Basic Limit Laws</div>
<p>If \\(\\lim_{x \\to a} f(x) = L\\) and \\(\\lim_{x \\to a} g(x) = M\\), then:</p>
<ol>
<li>\\(\\lim_{x \\to a} [f(x) + g(x)] = L + M\\)</li>
<li>\\(\\lim_{x \\to a} [f(x) \\cdot g(x)] = L \\cdot M\\)</li>
<li>\\(\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\frac{L}{M}\\), provided \\(M \\neq 0\\)</li>
<li>\\(\\lim_{x \\to a} [cf(x)] = cL\\) for any constant \\(c\\)</li>
</ol>
</div>

<div class="viz-placeholder" data-viz="limit-approach-viz"></div>

<h3>A Famous Limit</h3>

<p>One of the most important limits in all of mathematics is</p>
\\[\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1.\\]
<p>This cannot be evaluated by direct substitution (you get \\(0/0\\)). But numerical evidence and the squeeze theorem (which you will learn in calculus) confirm the limit is exactly 1. This limit is the key to finding the derivative of \\(\\sin x\\).</p>

<p>A related important limit is</p>
\\[\\lim_{x \\to 0} \\frac{1 - \\cos x}{x} = 0.\\]
<p>Together, these two limits form the foundation for all of trigonometric calculus.</p>

<h3>When Does a Limit Fail to Exist?</h3>

<p>A limit \\(\\lim_{x \\to a} f(x)\\) does <strong>not exist</strong> if any of the following occur:</p>
<ul>
<li>The left-hand and right-hand limits are different (jump).</li>
<li>The function oscillates infinitely often near \\(a\\) (e.g., \\(\\sin(1/x)\\) as \\(x \\to 0\\)).</li>
<li>The function tends to \\(\\pm\\infty\\) (we say the limit "is infinite," but it does not exist as a finite number).</li>
</ul>

<div class="viz-placeholder" data-viz="sinx-over-x-viz"></div>
`,
            visualizations: [
                {
                    id: 'limit-approach-viz',
                    title: 'Approaching a Limit',
                    description: 'Drag the point toward \\(x = 1\\) to see how \\(f(x) = \\frac{x^2-1}{x-1}\\) approaches 2 even though \\(f(1)\\) is undefined. The epsilon band shows how close \\(f(x)\\) gets to the limit.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 55, originX: 120, originY: 300
                        });

                        var approach = viz.addDraggable('x', 2.5, 0, viz.colors.teal, 8, function(wx) {
                            approach.y = 0;
                            draw();
                        });

                        var epsilon = 0.5;

                        function f(x) {
                            if (Math.abs(x - 1) < 0.001) return NaN;
                            return (x * x - 1) / (x - 1);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);

                            var ctx = viz.ctx;
                            var L = 2;
                            var a = 1;

                            // Epsilon band around L
                            viz.drawEpsilonBand(L, epsilon, viz.colors.green + '15');

                            // Horizontal lines at L+eps and L-eps
                            var s1 = viz.toScreen(0, L + epsilon);
                            var s2 = viz.toScreen(0, L - epsilon);
                            ctx.strokeStyle = viz.colors.green + '55';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(0, s1[1]); ctx.lineTo(viz.width, s1[1]); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(0, s2[1]); ctx.lineTo(viz.width, s2[1]); ctx.stroke();
                            ctx.setLineDash([]);

                            // Limit line
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            var limS = viz.toScreen(0, L);
                            ctx.beginPath(); ctx.moveTo(0, limS[1]); ctx.lineTo(viz.width, limS[1]); ctx.stroke();
                            ctx.setLineDash([]);

                            viz.drawAxes();

                            // Draw f(x) = x + 1 (which equals (x^2-1)/(x-1) for x != 1)
                            viz.drawFunction(function(x) { return x + 1; }, -2, 7, viz.colors.blue, 2.5);

                            // Hollow point at x = 1 (undefined)
                            viz.drawOpenPoint(a, L, viz.colors.blue, 6);

                            // Current approach point
                            var xVal = approach.x;
                            if (Math.abs(xVal - a) < 0.02) xVal = a + 0.02;
                            var yVal = f(xVal);
                            if (!isFinite(yVal)) yVal = L;

                            // Vertical and horizontal guides
                            viz.drawSegment(xVal, 0, xVal, yVal, viz.colors.teal + '66', 1, true);
                            viz.drawSegment(0, yVal, xVal, yVal, viz.colors.orange + '66', 1, true);

                            // Approach point on curve
                            viz.drawPoint(xVal, yVal, viz.colors.teal, null, 6);

                            viz.drawDraggables();

                            // Labels
                            var dist = Math.abs(xVal - a);
                            var fdist = Math.abs(yVal - L);

                            viz.screenText('L = 2 (limit)', viz.width - 10, limS[1] - 12, viz.colors.orange, 12, 'right', 'bottom');
                            viz.screenText('f(x) = (x\u00B2-1)/(x-1)', 10, 16, viz.colors.blue, 13, 'left', 'top');
                            viz.screenText('x = ' + xVal.toFixed(3) + ',  f(x) = ' + yVal.toFixed(4), 10, 38, viz.colors.teal, 12, 'left', 'top');
                            viz.screenText('|x - 1| = ' + dist.toFixed(4), 10, 58, viz.colors.yellow, 12, 'left', 'top');
                            viz.screenText('|f(x) - 2| = ' + fdist.toFixed(4), 10, 78, viz.colors.green, 12, 'left', 'top');

                            if (fdist < epsilon) {
                                viz.screenText('f(x) is within \u03B5 of L!', viz.width - 10, 20, viz.colors.green, 13, 'right', 'top');
                            }
                        }

                        VizEngine.createSlider(controls, '\u03B5 (epsilon)', 0.05, 1.5, 0.5, 0.05, function(v) { epsilon = v; draw(); });
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'sinx-over-x-viz',
                    title: 'Famous Limit: sin(x)/x',
                    description: 'Drag \\(x\\) toward 0 to discover that \\(\\frac{\\sin x}{x} \\to 1\\). This limit is fundamental to calculus and is used to derive the derivative of \\(\\sin x\\).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 55, originX: 280, originY: 280
                        });

                        var xPt = viz.addDraggable('x', 2, 0, viz.colors.teal, 8, function() {
                            xPt.y = 0;
                            draw();
                        });

                        function g(x) {
                            if (Math.abs(x) < 0.0001) return NaN;
                            return Math.sin(x) / x;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);

                            // Epsilon band around L = 1
                            viz.drawEpsilonBand(1, 0.1, viz.colors.green + '12');

                            // Limit line at y = 1
                            var ctx = viz.ctx;
                            var limS = viz.toScreen(0, 1);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(0, limS[1]); ctx.lineTo(viz.width, limS[1]); ctx.stroke();
                            ctx.setLineDash([]);

                            viz.drawAxes();

                            // Draw sin(x)/x
                            viz.drawFunction(g, -8, -0.05, viz.colors.blue, 2.5);
                            viz.drawFunction(g, 0.05, 8, viz.colors.blue, 2.5);
                            viz.drawOpenPoint(0, 1, viz.colors.blue, 6);

                            // Current point
                            var xVal = xPt.x;
                            if (Math.abs(xVal) < 0.01) xVal = 0.01;
                            var yVal = Math.sin(xVal) / xVal;

                            viz.drawSegment(xVal, 0, xVal, yVal, viz.colors.teal + '66', 1, true);
                            viz.drawPoint(xVal, yVal, viz.colors.teal, null, 5);

                            viz.drawDraggables();

                            viz.screenText('f(x) = sin(x)/x', 10, 16, viz.colors.blue, 13, 'left', 'top');
                            viz.screenText('x = ' + xVal.toFixed(4) + ',  f(x) = ' + yVal.toFixed(6), 10, 38, viz.colors.teal, 12, 'left', 'top');
                            viz.screenText('|f(x) - 1| = ' + Math.abs(yVal - 1).toFixed(6), 10, 58, viz.colors.yellow, 12, 'left', 'top');
                            viz.screenText('Limit = 1', viz.width - 10, limS[1] - 12, viz.colors.orange, 12, 'right', 'bottom');
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Evaluate \\(\\lim_{x \\to 2} (3x^2 - x + 4)\\).',
                    hint: 'For polynomial functions, just substitute.',
                    solution: '\\(3(4) - 2 + 4 = 12 - 2 + 4 = 14\\).'
                },
                {
                    question: 'Evaluate \\(\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}\\).',
                    hint: 'Factor the numerator.',
                    solution: '\\(\\frac{(x-3)(x+3)}{x-3} = x + 3\\) for \\(x \\neq 3\\). So the limit is \\(3 + 3 = 6\\).'
                },
                {
                    question: 'Does \\(\\lim_{x \\to 0} \\frac{|x|}{x}\\) exist? Explain.',
                    hint: 'Consider \\(x \\to 0^+\\) and \\(x \\to 0^-\\) separately.',
                    solution: 'For \\(x > 0\\), \\(|x|/x = 1\\). For \\(x < 0\\), \\(|x|/x = -1\\). The left and right limits disagree, so the limit <strong>does not exist</strong>.'
                },
                {
                    question: 'Evaluate \\(\\lim_{x \\to 4} \\frac{\\sqrt{x} - 2}{x - 4}\\).',
                    hint: 'Multiply numerator and denominator by \\(\\sqrt{x} + 2\\).',
                    solution: '\\(\\frac{(\\sqrt{x}-2)(\\sqrt{x}+2)}{(x-4)(\\sqrt{x}+2)} = \\frac{x-4}{(x-4)(\\sqrt{x}+2)} = \\frac{1}{\\sqrt{x}+2}\\). As \\(x \\to 4\\), this gives \\(\\frac{1}{4}\\).'
                }
            ]
        },

        // ============================================================
        // Section 2: One-Sided Limits
        // ============================================================
        {
            id: 'one-sided-limits',
            title: 'One-Sided Limits',
            content: `
<h2>One-Sided Limits</h2>

<p>Sometimes a function approaches different values from the left and right. We write:</p>

<div class="env-block definition">
<div class="env-label">Definition 16.2 — One-Sided Limits</div>
<ul>
<li><strong>Left-hand limit:</strong> \\(\\lim_{x \\to a^-} f(x) = L\\) means \\(f(x) \\to L\\) as \\(x\\) approaches \\(a\\) from below.</li>
<li><strong>Right-hand limit:</strong> \\(\\lim_{x \\to a^+} f(x) = L\\) means \\(f(x) \\to L\\) as \\(x\\) approaches \\(a\\) from above.</li>
</ul>
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 16.2 — Two-Sided Limit Exists If and Only If</div>
\\[\\lim_{x \\to a} f(x) = L \\quad \\Longleftrightarrow \\quad \\lim_{x \\to a^-} f(x) = L \\text{ and } \\lim_{x \\to a^+} f(x) = L.\\]
</div>

<div class="env-block example">
<div class="env-label">Example 16.3</div>
<p>The Heaviside step function:</p>
\\[H(x) = \\begin{cases} 0 & x < 0 \\\\ 1 & x \\ge 0 \\end{cases}\\]
<p>\\(\\lim_{x \\to 0^-} H(x) = 0\\) and \\(\\lim_{x \\to 0^+} H(x) = 1\\). Since these differ, \\(\\lim_{x \\to 0} H(x)\\) does not exist.</p>
</div>

<div class="env-block example">
<div class="env-label">Example 16.4</div>
<p>Consider \\(f(x) = \\frac{1}{x-2}\\). As \\(x \\to 2^+\\), \\(f(x) \\to +\\infty\\). As \\(x \\to 2^-\\), \\(f(x) \\to -\\infty\\). The function has a vertical asymptote at \\(x = 2\\).</p>
</div>

<div class="viz-placeholder" data-viz="one-sided-viz"></div>
`,
            visualizations: [
                {
                    id: 'one-sided-viz',
                    title: 'One-Sided Limits: Piecewise Function',
                    description: 'Drag the approach point from the left or right of \\(x = 1\\) to see the one-sided limits. The function has a jump discontinuity at \\(x = 1\\).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 55, originX: 180, originY: 280
                        });

                        var approachPt = viz.addDraggable('x', 2, 0, viz.colors.teal, 8, function() {
                            approachPt.y = 0;
                            draw();
                        });

                        var a = 1;
                        function f(x) {
                            if (x < a) return x * x;      // approaches 1 from left
                            if (x > a) return x + 1;       // approaches 2 from right
                            return 1.5;                     // f(1) = 1.5 (neither limit)
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Left piece: x^2 for x < 1
                            viz.drawFunction(function(x) { return x * x; }, -3, a - 0.01, viz.colors.blue, 2.5);

                            // Right piece: x + 1 for x > 1
                            viz.drawFunction(function(x) { return x + 1; }, a + 0.01, 5, viz.colors.blue, 2.5);

                            // Open endpoints at x = 1
                            viz.drawOpenPoint(a, 1, viz.colors.blue, 5);     // left limit = 1
                            viz.drawOpenPoint(a, 2, viz.colors.blue, 5);     // right limit = 2

                            // Actual value f(1) = 1.5
                            viz.drawPoint(a, 1.5, viz.colors.orange, 'f(1)=1.5', 5);

                            // Limit lines
                            var leftLimS = viz.toScreen(0, 1);
                            var rightLimS = viz.toScreen(0, 2);
                            ctx.strokeStyle = viz.colors.purple + '55';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(0, leftLimS[1]); ctx.lineTo(viz.width, leftLimS[1]); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(0, rightLimS[1]); ctx.lineTo(viz.width, rightLimS[1]); ctx.stroke();
                            ctx.setLineDash([]);

                            // Approach point
                            var xVal = approachPt.x;
                            var yVal = f(xVal);
                            viz.drawSegment(xVal, 0, xVal, yVal, viz.colors.teal + '66', 1, true);
                            viz.drawPoint(xVal, yVal, viz.colors.teal, null, 5);
                            viz.drawDraggables();

                            // Info
                            var side = xVal < a ? 'left (x\u21921\u207B)' : (xVal > a ? 'right (x\u21921\u207A)' : 'at x=1');
                            var targetLim = xVal < a ? 1 : (xVal > a ? 2 : 1.5);
                            viz.screenText('f(x) = { x\u00B2 if x<1,  x+1 if x>1,  1.5 if x=1 }', 10, 16, viz.colors.blue, 11, 'left', 'top');
                            viz.screenText('Approaching from ' + side, 10, 38, viz.colors.teal, 12, 'left', 'top');
                            viz.screenText('x = ' + xVal.toFixed(3) + ',  f(x) = ' + yVal.toFixed(3), 10, 58, viz.colors.white, 12, 'left', 'top');
                            viz.screenText('Left-hand limit = 1', viz.width - 10, leftLimS[1] + 4, viz.colors.purple, 11, 'right', 'top');
                            viz.screenText('Right-hand limit = 2', viz.width - 10, rightLimS[1] - 14, viz.colors.purple, 11, 'right', 'bottom');
                            viz.screenText('Limits differ \u2192 two-sided limit DNE', 10, 78, viz.colors.red, 12, 'left', 'top');
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(g(x) = \\begin{cases} x+3 & x < 2 \\\\ 7 - x & x \\ge 2 \\end{cases}\\), find \\(\\lim_{x \\to 2^-} g(x)\\), \\(\\lim_{x \\to 2^+} g(x)\\), and \\(\\lim_{x \\to 2} g(x)\\).',
                    hint: 'Evaluate each piece at \\(x = 2\\).',
                    solution: '\\(\\lim_{x \\to 2^-} g(x) = 2 + 3 = 5\\). \\(\\lim_{x \\to 2^+} g(x) = 7 - 2 = 5\\). Since both sides agree, \\(\\lim_{x \\to 2} g(x) = 5\\).'
                },
                {
                    question: 'Evaluate \\(\\lim_{x \\to 0^+} \\frac{1}{x}\\) and \\(\\lim_{x \\to 0^-} \\frac{1}{x}\\).',
                    hint: 'Think about what happens to \\(1/x\\) when \\(x\\) is a small positive vs. small negative number.',
                    solution: '\\(\\lim_{x \\to 0^+} \\frac{1}{x} = +\\infty\\). \\(\\lim_{x \\to 0^-} \\frac{1}{x} = -\\infty\\). Neither is finite, and they disagree in sign.'
                },
                {
                    question: 'For \\(h(x) = \\lfloor x \\rfloor\\) (greatest integer function), find \\(\\lim_{x \\to 3^-} h(x)\\) and \\(\\lim_{x \\to 3^+} h(x)\\).',
                    hint: 'For \\(x\\) just below 3, \\(\\lfloor x \\rfloor = 2\\). For \\(x\\) just above 3, \\(\\lfloor x \\rfloor = 3\\).',
                    solution: '\\(\\lim_{x \\to 3^-} \\lfloor x \\rfloor = 2\\) and \\(\\lim_{x \\to 3^+} \\lfloor x \\rfloor = 3\\). Since these differ, \\(\\lim_{x \\to 3} \\lfloor x \\rfloor\\) does not exist.'
                },
                {
                    question: 'If \\(\\lim_{x \\to 5^-} f(x) = 3\\) and \\(\\lim_{x \\to 5^+} f(x) = 3\\) but \\(f(5) = 7\\), does \\(\\lim_{x \\to 5} f(x)\\) exist? If so, what is it?',
                    hint: 'The limit depends on what happens near 5, not at 5.',
                    solution: 'Yes, \\(\\lim_{x \\to 5} f(x) = 3\\). The value \\(f(5) = 7\\) is irrelevant; the limit only depends on nearby values.'
                }
            ]
        },

        // ============================================================
        // Section 3: Limits at Infinity
        // ============================================================
        {
            id: 'limits-at-infinity',
            title: 'Limits at Infinity',
            content: `
<h2>Limits at Infinity</h2>

<p>What happens to \\(f(x)\\) as \\(x\\) grows without bound? This is the concept of a <strong>limit at infinity</strong>.</p>

<div class="env-block definition">
<div class="env-label">Definition 16.3 — Limit at Infinity</div>
<p>We write \\(\\lim_{x \\to \\infty} f(x) = L\\) if \\(f(x)\\) can be made as close to \\(L\\) as desired by taking \\(x\\) sufficiently large. Similarly for \\(\\lim_{x \\to -\\infty} f(x) = L\\).</p>
<p>If \\(\\lim_{x \\to \\infty} f(x) = L\\), the line \\(y = L\\) is a <strong>horizontal asymptote</strong>.</p>
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 16.3 — Key Limit at Infinity</div>
<p>For any positive integer \\(n\\):</p>
\\[\\lim_{x \\to \\infty} \\frac{1}{x^n} = 0, \\qquad \\lim_{x \\to -\\infty} \\frac{1}{x^n} = 0.\\]
</div>

<div class="env-block theorem">
<div class="env-label">Strategy — Rational Functions at Infinity</div>
<p>To evaluate \\(\\lim_{x \\to \\infty} \\frac{P(x)}{Q(x)}\\) where \\(P\\) and \\(Q\\) are polynomials, divide numerator and denominator by the highest power of \\(x\\) in the denominator.</p>
<ul>
<li>If \\(\\deg P < \\deg Q\\): limit is \\(0\\).</li>
<li>If \\(\\deg P = \\deg Q\\): limit is the ratio of leading coefficients.</li>
<li>If \\(\\deg P > \\deg Q\\): limit is \\(\\pm\\infty\\) (no horizontal asymptote).</li>
</ul>
</div>

<p>This three-case rule is easy to remember: the dominant term (highest power of \\(x\\)) wins the race to infinity. Lower-degree terms become negligible.</p>

<div class="env-block definition">
<div class="env-label">Definition 16.3b — Vertical Asymptote</div>
<p>The line \\(x = a\\) is a <strong>vertical asymptote</strong> of \\(f\\) if \\(f(x) \\to +\\infty\\) or \\(f(x) \\to -\\infty\\) as \\(x \\to a^+\\) or \\(x \\to a^-\\). Vertical asymptotes typically occur where the denominator of a rational function is zero while the numerator is nonzero.</p>
</div>

<div class="env-block example">
<div class="env-label">Example 16.5</div>
<p>\\(\\lim_{x \\to \\infty} \\frac{3x^2 + 1}{5x^2 - 2x} = \\frac{3}{5}\\) (divide top and bottom by \\(x^2\\)).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 16.6</div>
<p>\\(\\lim_{x \\to \\infty} \\frac{x + 1}{x^3 + 2} = 0\\) (degree of numerator < degree of denominator).</p>
</div>

<div class="viz-placeholder" data-viz="limits-infinity-viz"></div>
`,
            visualizations: [
                {
                    id: 'limits-infinity-viz',
                    title: 'Limits at Infinity: Horizontal Asymptotes',
                    description: 'Explore how \\(f(x) = \\frac{ax^2+b}{cx^2+d}\\) behaves as \\(x \\to \\pm\\infty\\). The horizontal asymptote at \\(y = a/c\\) is shown. Adjust \\(a\\) and \\(c\\) to change the limit.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 30, originX: 280, originY: 250
                        });
                        var a = 3, c = 5, b = 1, d = -2;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var limit = (Math.abs(c) > 0.01) ? a / c : NaN;

                            // Horizontal asymptote
                            if (isFinite(limit)) {
                                var limS = viz.toScreen(0, limit);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                ctx.moveTo(0, limS[1]);
                                ctx.lineTo(viz.width, limS[1]);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('y = ' + limit.toFixed(3), viz.width - 10, limS[1] - 14, viz.colors.orange, 12, 'right', 'bottom');
                            }

                            // Function
                            viz.drawFunction(function(x) {
                                var denom = c * x * x + d;
                                if (Math.abs(denom) < 0.01) return NaN;
                                return (a * x * x + b) / denom;
                            }, -9, 9, viz.colors.blue, 2.5);

                            // Epsilon band
                            if (isFinite(limit)) {
                                viz.drawEpsilonBand(limit, 0.3, viz.colors.green + '10');
                            }

                            viz.screenText('f(x) = (' + a.toFixed(0) + 'x\u00B2 + ' + b.toFixed(0) + ') / (' + c.toFixed(0) + 'x\u00B2 + (' + d.toFixed(0) + '))', 10, 16, viz.colors.blue, 12, 'left', 'top');
                            if (isFinite(limit)) {
                                viz.screenText('lim(x\u2192\u00B1\u221E) f(x) = a/c = ' + limit.toFixed(3), 10, 38, viz.colors.green, 13, 'left', 'top');
                            } else {
                                viz.screenText('c = 0: no finite limit', 10, 38, viz.colors.red, 13, 'left', 'top');
                            }
                        }

                        VizEngine.createSlider(controls, 'a', -5, 5, 3, 0.5, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'c', -5, 5, 5, 0.5, function(v) { c = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -5, 5, 1, 1, function(v) { b = v; draw(); });
                        VizEngine.createSlider(controls, 'd', -5, 5, -2, 1, function(v) { d = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Evaluate \\(\\lim_{x \\to \\infty} \\frac{4x^3 - x}{2x^3 + 5}\\).',
                    hint: 'Divide numerator and denominator by \\(x^3\\).',
                    solution: '\\(\\frac{4 - 1/x^2}{2 + 5/x^3} \\to \\frac{4}{2} = 2\\) as \\(x \\to \\infty\\).'
                },
                {
                    question: 'Find \\(\\lim_{x \\to \\infty} \\frac{2x + 1}{x^2 - 3}\\).',
                    hint: 'The degree of the numerator is less than the degree of the denominator.',
                    solution: 'Divide by \\(x^2\\): \\(\\frac{2/x + 1/x^2}{1 - 3/x^2} \\to \\frac{0}{1} = 0\\).'
                },
                {
                    question: 'Find all horizontal asymptotes of \\(f(x) = \\frac{x}{\\sqrt{x^2+1}}\\).',
                    hint: 'Consider both \\(x \\to +\\infty\\) and \\(x \\to -\\infty\\) separately. Note that \\(\\sqrt{x^2} = |x|\\).',
                    solution: 'For \\(x \\to +\\infty\\): \\(\\frac{x}{|x|\\sqrt{1+1/x^2}} = \\frac{x}{x \\cdot 1} = 1\\). For \\(x \\to -\\infty\\): \\(\\frac{x}{-x \\cdot 1} = -1\\). Horizontal asymptotes: \\(y = 1\\) and \\(y = -1\\).'
                },
                {
                    question: 'Evaluate \\(\\lim_{x \\to \\infty} (\\sqrt{x^2 + x} - x)\\).',
                    hint: 'Multiply and divide by \\(\\sqrt{x^2+x} + x\\).',
                    solution: '\\(\\frac{(x^2+x) - x^2}{\\sqrt{x^2+x} + x} = \\frac{x}{\\sqrt{x^2+x}+x} = \\frac{1}{\\sqrt{1+1/x}+1} \\to \\frac{1}{2}\\).'
                }
            ]
        },

        // ============================================================
        // Section 4: Continuity Preview
        // ============================================================
        {
            id: 'continuity-preview',
            title: 'Continuity Preview',
            content: `
<h2>Continuity Preview</h2>

<p>Limits lead directly to the important concept of <strong>continuity</strong>. A function is continuous at a point if there is no "break" in its graph there.</p>

<div class="env-block definition">
<div class="env-label">Definition 16.4 — Continuity at a Point</div>
<p>A function \\(f\\) is <strong>continuous at \\(x = a\\)</strong> if three conditions hold:</p>
<ol>
<li>\\(f(a)\\) is defined,</li>
<li>\\(\\lim_{x \\to a} f(x)\\) exists, and</li>
<li>\\(\\lim_{x \\to a} f(x) = f(a)\\).</li>
</ol>
<p>If any condition fails, \\(f\\) has a <strong>discontinuity</strong> at \\(a\\).</p>
</div>

<div class="env-block definition">
<div class="env-label">Definition 16.5 — Types of Discontinuity</div>
<ul>
<li><strong>Removable:</strong> The limit exists but \\(f(a)\\) is either undefined or \\(\\neq \\lim f\\). You can "fix" it by redefining \\(f(a)\\).</li>
<li><strong>Jump:</strong> Left and right limits both exist but are different.</li>
<li><strong>Infinite:</strong> The function blows up (\\(\\to \\pm\\infty\\)) near \\(a\\).</li>
</ul>
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 16.4 — Continuous Functions</div>
<p>The following are continuous on their domains:</p>
<ul>
<li>Polynomials (on all of \\(\\mathbb{R}\\))</li>
<li>Rational functions (wherever the denominator is nonzero)</li>
<li>\\(\\sqrt{x}\\), \\(|x|\\), \\(\\sin x\\), \\(\\cos x\\), \\(e^x\\), \\(\\ln x\\)</li>
</ul>
<p>Sums, products, quotients (with nonzero denominator), and compositions of continuous functions are continuous.</p>
</div>

<p>Informally: a function is continuous if you can draw its graph without lifting your pen. Any break, hole, or jump means a discontinuity.</p>

<div class="env-block example">
<div class="env-label">Example 16.7</div>
<p>Is \\(f(x) = \\frac{x^2-4}{x-2}\\) continuous at \\(x = 2\\)?</p>
<p>No, because \\(f(2)\\) is undefined (division by zero). However, \\(\\lim_{x \\to 2} f(x) = 4\\), so this is a removable discontinuity. Defining \\(f(2) = 4\\) makes the function continuous.</p>
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 16.5 — Intermediate Value Theorem (Preview)</div>
<p>If \\(f\\) is continuous on \\([a, b]\\) and \\(N\\) is any number between \\(f(a)\\) and \\(f(b)\\), then there exists \\(c \\in (a, b)\\) such that \\(f(c) = N\\).</p>
<p>Consequence: a continuous function that changes sign on an interval must have a zero somewhere in that interval. This powerful theorem is used to guarantee the existence of solutions to equations.</p>
</div>

<div class="viz-placeholder" data-viz="continuity-types-viz"></div>
`,
            visualizations: [
                {
                    id: 'continuity-types-viz',
                    title: 'Types of Discontinuity',
                    description: 'Toggle between different discontinuity types at \\(x = 2\\). The three conditions for continuity are checked in real time.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 45, originX: 150, originY: 280
                        });
                        var discType = 0; // 0 = continuous, 1 = removable, 2 = jump, 3 = infinite

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var a = 2;

                            if (discType === 0) {
                                // Continuous: f(x) = x^2 / 2
                                viz.drawFunction(function(x) { return x * x / 2; }, -2, 6, viz.colors.blue, 2.5);
                                viz.drawPoint(a, a * a / 2, viz.colors.teal, 'f(2)=2', 5);
                                viz.screenText('Continuous at x=2', 10, 16, viz.colors.green, 14, 'left', 'top');
                                viz.screenText('\u2713 f(2) is defined: f(2) = 2', 10, 40, viz.colors.green, 12, 'left', 'top');
                                viz.screenText('\u2713 lim f(x) exists: lim = 2', 10, 58, viz.colors.green, 12, 'left', 'top');
                                viz.screenText('\u2713 lim f(x) = f(2)', 10, 76, viz.colors.green, 12, 'left', 'top');
                            } else if (discType === 1) {
                                // Removable: hole at x=2
                                viz.drawFunction(function(x) {
                                    if (Math.abs(x - 2) < 0.02) return NaN;
                                    return (x * x - 4) / (x - 2);
                                }, -2, 6, viz.colors.blue, 2.5);
                                viz.drawOpenPoint(a, 4, viz.colors.blue, 6);
                                viz.drawPoint(a, 1, viz.colors.red, 'f(2)=1', 5);
                                viz.screenText('Removable discontinuity at x=2', 10, 16, viz.colors.orange, 14, 'left', 'top');
                                viz.screenText('\u2713 f(2) is defined: f(2) = 1', 10, 40, viz.colors.green, 12, 'left', 'top');
                                viz.screenText('\u2713 lim f(x) exists: lim = 4', 10, 58, viz.colors.green, 12, 'left', 'top');
                                viz.screenText('\u2717 lim f(x) \u2260 f(2)  (4 \u2260 1)', 10, 76, viz.colors.red, 12, 'left', 'top');
                            } else if (discType === 2) {
                                // Jump
                                viz.drawFunction(function(x) { return x < a ? x : NaN; }, -2, a - 0.01, viz.colors.blue, 2.5);
                                viz.drawFunction(function(x) { return x >= a ? x + 1 : NaN; }, a + 0.01, 6, viz.colors.blue, 2.5);
                                viz.drawPoint(a, a, viz.colors.blue, null, 5);
                                viz.drawOpenPoint(a, a + 1, viz.colors.blue, 5);
                                viz.screenText('Jump discontinuity at x=2', 10, 16, viz.colors.orange, 14, 'left', 'top');
                                viz.screenText('\u2713 f(2) is defined: f(2) = 2', 10, 40, viz.colors.green, 12, 'left', 'top');
                                viz.screenText('\u2717 lim f(x) DNE (left=2, right=3)', 10, 58, viz.colors.red, 12, 'left', 'top');
                            } else {
                                // Infinite
                                viz.drawFunction(function(x) {
                                    if (Math.abs(x - a) < 0.05) return NaN;
                                    return 1 / (x - a);
                                }, -2, 6, viz.colors.blue, 2.5);
                                // Vertical asymptote
                                var vx = viz.toScreen(a, 0);
                                ctx.strokeStyle = viz.colors.red + '66';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath(); ctx.moveTo(vx[0], 0); ctx.lineTo(vx[0], viz.height); ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('Infinite discontinuity at x=2', 10, 16, viz.colors.orange, 14, 'left', 'top');
                                viz.screenText('\u2717 f(2) is not defined', 10, 40, viz.colors.red, 12, 'left', 'top');
                                viz.screenText('\u2717 lim f(x) = \u00B1\u221E (does not exist as finite)', 10, 58, viz.colors.red, 12, 'left', 'top');
                            }
                        }

                        VizEngine.createSlider(controls, 'Type (0=cont, 1=rem, 2=jump, 3=inf)', 0, 3, 0, 1, function(v) { discType = Math.round(v); draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Classify the discontinuity (if any) at \\(x = 1\\) for \\(f(x) = \\frac{x^2-1}{x-1}\\).',
                    hint: 'The limit exists (cancel common factor), but \\(f(1)\\) is undefined.',
                    solution: '\\(\\lim_{x \\to 1} f(x) = 2\\), but \\(f(1)\\) is undefined. This is a <strong>removable discontinuity</strong>. We can "remove" it by defining \\(f(1) = 2\\).'
                },
                {
                    question: 'Is \\(f(x) = |x|\\) continuous at \\(x = 0\\)?',
                    hint: 'Check the three conditions: is \\(f(0)\\) defined? Does the limit exist? Do they match?',
                    solution: '\\(f(0) = 0\\). \\(\\lim_{x \\to 0^-} |x| = 0\\) and \\(\\lim_{x \\to 0^+} |x| = 0\\), so the limit is 0. Since \\(f(0) = \\lim = 0\\), \\(f\\) is continuous at 0.'
                },
                {
                    question: 'For what value of \\(k\\) is \\(g(x) = \\begin{cases} x^2 + 1 & x < 2 \\\\ kx - 1 & x \\ge 2 \\end{cases}\\) continuous at \\(x = 2\\)?',
                    hint: 'Set \\(\\lim_{x \\to 2^-} g(x) = g(2)\\).',
                    solution: '\\(\\lim_{x \\to 2^-} = 4 + 1 = 5\\). \\(g(2) = 2k - 1\\). For continuity: \\(2k - 1 = 5\\), so \\(k = 3\\).'
                },
                {
                    question: 'Use the Intermediate Value Theorem to show that \\(x^3 + x - 1 = 0\\) has a solution in \\((0, 1)\\).',
                    hint: 'Evaluate \\(f(0)\\) and \\(f(1)\\) and check for a sign change.',
                    solution: '\\(f(x) = x^3 + x - 1\\) is continuous. \\(f(0) = -1 < 0\\) and \\(f(1) = 1 > 0\\). By IVT, there exists \\(c \\in (0,1)\\) with \\(f(c) = 0\\).'
                }
            ]
        }
    ]
});
