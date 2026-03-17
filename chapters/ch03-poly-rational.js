// === Chapter 3: Polynomial & Rational Functions ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch03',
    number: 3,
    title: 'Polynomial & Rational Functions',
    subtitle: 'End behavior, roots, rational functions with asymptotes, and a preview of partial fractions',
    sections: [

        // ============================================================
        // SECTION 1: Polynomial End Behavior
        // ============================================================
        {
            id: 'ch03-sec01',
            title: 'Polynomial End Behavior',
            content: `
<h2>Polynomial End Behavior</h2>

<div class="env-block intuition">
<div class="env-title">What Happens Far Away?</div>
<div class="env-body"><p>"End behavior" describes what \\(f(x)\\) does as \\(x \\to +\\infty\\) and \\(x \\to -\\infty\\). For polynomials, the <strong>leading term</strong> (the term with the highest power) dominates everything else when \\(|x|\\) is large. All the lower-degree terms become negligible in comparison.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition (Polynomial)</div>
<div class="env-body"><p>A <strong>polynomial of degree \\(n\\)</strong> is a function of the form
\\[p(x) = a_n x^n + a_{n-1}x^{n-1} + \\cdots + a_1 x + a_0\\]
where \\(a_n \\neq 0\\). The term \\(a_n x^n\\) is the <strong>leading term</strong> and \\(a_n\\) is the <strong>leading coefficient</strong>.</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">End Behavior Rules</div>
<div class="env-body"><p>The end behavior depends on two things: the <strong>degree</strong> (even or odd) and the <strong>sign of the leading coefficient</strong>.</p>
<table style="width:100%;border-collapse:collapse;margin:0.5rem 0;">
<tr style="background:#1a1a40;">
<th style="padding:6px;border:1px solid #30363d;"></th>
<th style="padding:6px;border:1px solid #30363d;">\\(a_n > 0\\)</th>
<th style="padding:6px;border:1px solid #30363d;">\\(a_n < 0\\)</th>
</tr>
<tr>
<td style="padding:6px;border:1px solid #30363d;"><strong>Even degree</strong></td>
<td style="padding:6px;border:1px solid #30363d;">Both ends up</td>
<td style="padding:6px;border:1px solid #30363d;">Both ends down</td>
</tr>
<tr>
<td style="padding:6px;border:1px solid #30363d;"><strong>Odd degree</strong></td>
<td style="padding:6px;border:1px solid #30363d;">Left down, right up</td>
<td style="padding:6px;border:1px solid #30363d;">Left up, right down</td>
</tr>
</table></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>\\(p(x) = -2x^3 + 5x^2 - x + 1\\) has degree 3 (odd) and leading coefficient \\(-2 < 0\\). End behavior: as \\(x \\to -\\infty\\), \\(p(x) \\to +\\infty\\); as \\(x \\to +\\infty\\), \\(p(x) \\to -\\infty\\).</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Why Only the Leading Term Matters</div>
<div class="env-body"><p>For very large \\(|x|\\), lower-degree terms become negligible. Consider \\(p(x) = 3x^4 - 100x^3 + 5000x^2\\). At \\(x = 1000\\): the \\(3x^4\\) term contributes \\(3 \\times 10^{12}\\), while the \\(-100x^3\\) term contributes only \\(-10^{11}\\). The leading term dominates by a factor of 30.</p></div>
</div>

<h3>Turning Points</h3>
<p>A polynomial of degree \\(n\\) has at most \\(n - 1\\) <strong>turning points</strong> (local maxima or minima). For example, a cubic (degree 3) has at most 2 turning points; a quartic (degree 4) has at most 3.</p>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>The function \\(p(x) = x^4 - 4x^2\\) has degree 4 and indeed has 3 turning points (you can verify by graphing). The function \\(q(x) = x^4\\) has degree 4 but only 1 turning point (the vertex at the origin), showing that \\(n - 1\\) is a maximum, not an exact count.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-end-behavior"></div>
`,
            visualizations: [
                {
                    id: 'viz-end-behavior',
                    title: 'Polynomial End Behavior Explorer',
                    description: 'Adjust the degree and leading coefficient to see how end behavior changes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 25, height: 380 });
                        var degree = 2, leadCoeff = 1;

                        VizEngine.createSlider(controls, 'degree n', 1, 6, degree, 1, function(v) { degree = Math.round(v); });
                        VizEngine.createSlider(controls, 'leading coeff a_n', -2, 2, leadCoeff, 0.5, function(v) { leadCoeff = v; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            if (Math.abs(leadCoeff) < 0.01) { leadCoeff = 0.1; }

                            var fn = function(x) {
                                return leadCoeff * Math.pow(x, degree);
                            };

                            // Scale to keep visible
                            var yScale = Math.abs(leadCoeff) * Math.pow(4, degree);
                            var scaleFactor = yScale > 10 ? 10 / yScale : 1;

                            var scaledFn = function(x) {
                                return leadCoeff * Math.pow(x, degree) * scaleFactor;
                            };

                            viz.drawFunction(scaledFn, -7, 7, viz.colors.blue, 2.5);

                            // End behavior arrows
                            var leftEnd = leadCoeff * Math.pow(-5, degree) * scaleFactor;
                            var rightEnd = leadCoeff * Math.pow(5, degree) * scaleFactor;

                            ctx.fillStyle = viz.colors.green;
                            ctx.font = 'bold 20px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            // Left arrow
                            var leftArrow = leftEnd > 0 ? '\u2197' : '\u2198';
                            var leftSx = viz.originX - 5 * viz.scale;
                            ctx.fillText(leftArrow, leftSx, 30);
                            // Right arrow
                            var rightArrow = rightEnd > 0 ? '\u2197' : '\u2198';
                            var rightSx = viz.originX + 5 * viz.scale;
                            ctx.fillText(rightArrow, rightSx, 30);

                            // Descriptions
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var degType = degree % 2 === 0 ? 'Even' : 'Odd';
                            var signStr = leadCoeff > 0 ? 'positive' : 'negative';
                            ctx.fillText('Degree ' + degree + ' (' + degType + '), leading coeff ' + signStr, viz.width / 2, 20);

                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            var leftDesc = leftEnd > 0 ? 'x \u2192 -\u221E: f(x) \u2192 +\u221E' : 'x \u2192 -\u221E: f(x) \u2192 -\u221E';
                            var rightDesc = rightEnd > 0 ? 'x \u2192 +\u221E: f(x) \u2192 +\u221E' : 'x \u2192 +\u221E: f(x) \u2192 -\u221E';
                            ctx.fillText(leftDesc, viz.width / 4, viz.height - 15);
                            ctx.fillText(rightDesc, 3 * viz.width / 4, viz.height - 15);

                            if (scaleFactor < 1) {
                                ctx.fillStyle = viz.colors.yellow + '88';
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.fillText('(scaled for visibility)', viz.width / 2, viz.height - 35);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Determine the end behavior of \\(f(x) = 3x^4 - x^2 + 7\\).',
                    hint: 'Identify the degree (4, even) and leading coefficient (3, positive).',
                    solution: 'Degree 4 (even), leading coefficient \\(3 > 0\\). Both ends go up: as \\(x \\to \\pm\\infty\\), \\(f(x) \\to +\\infty\\).'
                },
                {
                    question: 'What is the end behavior of \\(g(x) = -x^5 + 2x^3 - x\\)?',
                    hint: 'Degree 5 (odd), leading coefficient \\(-1 < 0\\).',
                    solution: 'Odd degree with negative leading coefficient: as \\(x \\to -\\infty\\), \\(g(x) \\to +\\infty\\); as \\(x \\to +\\infty\\), \\(g(x) \\to -\\infty\\).'
                },
                {
                    question: 'A polynomial has the property: as \\(x \\to -\\infty\\), \\(p(x) \\to -\\infty\\), and as \\(x \\to +\\infty\\), \\(p(x) \\to -\\infty\\). What can you say about the degree and leading coefficient?',
                    hint: 'Both ends go in the same direction (down), so the degree must be...',
                    solution: 'Both ends go to \\(-\\infty\\), so the degree is even. Since both go down, the leading coefficient is negative.'
                },
                {
                    question: 'Can a polynomial of degree 3 have both ends going up? Explain.',
                    hint: 'What does "odd degree" force on the end behavior?',
                    solution: 'No. A degree-3 polynomial is odd, so the two ends always go in <strong>opposite</strong> directions (one up, one down). Both ends going the same direction requires even degree.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Roots & Factoring
        // ============================================================
        {
            id: 'ch03-sec02',
            title: 'Roots & Factoring',
            content: `
<h2>Roots & Factoring</h2>

<div class="env-block intuition">
<div class="env-title">Where Does the Graph Cross Zero?</div>
<div class="env-body"><p>The <strong>roots</strong> (or zeros) of a polynomial are the \\(x\\)-values where \\(p(x) = 0\\). Graphically, these are where the curve crosses or touches the \\(x\\)-axis. Finding roots is equivalent to factoring the polynomial.</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Fundamental Theorem of Algebra (Informal)</div>
<div class="env-body"><p>A polynomial of degree \\(n\\) has exactly \\(n\\) roots when counted with multiplicity (and including complex roots). Over the real numbers, a degree-\\(n\\) polynomial has at most \\(n\\) real roots.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition (Multiplicity)</div>
<div class="env-body"><p>If \\((x - r)^k\\) is a factor of \\(p(x)\\) but \\((x - r)^{k+1}\\) is not, then \\(r\\) is a root of <strong>multiplicity \\(k\\)</strong>.</p>
<ul>
<li>Odd multiplicity: the graph <strong>crosses</strong> the \\(x\\)-axis at \\(r\\)</li>
<li>Even multiplicity: the graph <strong>touches</strong> (bounces off) the \\(x\\)-axis at \\(r\\)</li>
</ul></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>\\(p(x) = (x + 1)^2(x - 2)\\) has roots \\(x = -1\\) (multiplicity 2, the graph bounces) and \\(x = 2\\) (multiplicity 1, the graph crosses).</p></div>
</div>

<h3>The Rational Root Theorem</h3>
<div class="env-block theorem">
<div class="env-title">Rational Root Theorem</div>
<div class="env-body"><p>If \\(p(x) = a_n x^n + \\cdots + a_0\\) has integer coefficients and \\(\\frac{p}{q}\\) is a rational root (in lowest terms), then:</p>
<ul>
<li>\\(p\\) divides \\(a_0\\) (the constant term)</li>
<li>\\(q\\) divides \\(a_n\\) (the leading coefficient)</li>
</ul>
<p>This gives a finite list of possible rational roots to test.</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Find the rational roots of \\(p(x) = 2x^3 - 3x^2 - 8x + 12\\).</p>
<p><strong>Solution.</strong> Possible rational roots: \\(\\pm\\{1, 2, 3, 4, 6, 12, 1/2, 3/2\\}\\). Test \\(x = 2\\): \\(p(2) = 16 - 12 - 16 + 12 = 0\\). \\(\\checkmark\\)</p>
<p>Factor out \\((x - 2)\\) by synthetic division: \\(p(x) = (x - 2)(2x^2 + x - 6) = (x - 2)(2x - 3)(x + 2)\\). Roots: \\(x = 2, \\frac{3}{2}, -2\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-roots-multiplicity"></div>
`,
            visualizations: [
                {
                    id: 'viz-roots-multiplicity',
                    title: 'Roots & Multiplicity Explorer',
                    description: 'Drag the roots r1, r2, r3 and toggle their multiplicities. See how the graph behaves at each root.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 380 });
                        var r1 = -2, r2 = 0, r3 = 2;
                        var m1 = 1, m2 = 2, m3 = 1;
                        var ptR1 = viz.addDraggable('r1', r1, 0, viz.colors.blue, 8);
                        var ptR2 = viz.addDraggable('r2', r2, 0, viz.colors.orange, 8);
                        var ptR3 = viz.addDraggable('r3', r3, 0, viz.colors.green, 8);

                        VizEngine.createSlider(controls, 'mult of r1', 1, 3, m1, 1, function(v) { m1 = Math.round(v); });
                        VizEngine.createSlider(controls, 'mult of r2', 1, 3, m2, 1, function(v) { m2 = Math.round(v); });
                        VizEngine.createSlider(controls, 'mult of r3', 1, 3, m3, 1, function(v) { m3 = Math.round(v); });

                        function draw() {
                            ptR1.y = 0; ptR2.y = 0; ptR3.y = 0;
                            ptR1.x = Math.max(-4, Math.min(4, Math.round(ptR1.x * 2) / 2));
                            ptR2.x = Math.max(-4, Math.min(4, Math.round(ptR2.x * 2) / 2));
                            ptR3.x = Math.max(-4, Math.min(4, Math.round(ptR3.x * 2) / 2));
                            r1 = ptR1.x; r2 = ptR2.x; r3 = ptR3.x;

                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var totalDeg = m1 + m2 + m3;
                            var poly = function(x) {
                                var val = Math.pow(x - r1, m1) * Math.pow(x - r2, m2) * Math.pow(x - r3, m3);
                                // Scale to fit
                                var maxVal = Math.max(1, Math.abs(Math.pow(4 - Math.min(r1,r2,r3), m1) * Math.pow(4, m2) * Math.pow(4, m3)));
                                return val / maxVal * 5;
                            };

                            viz.drawFunction(poly, -6, 6, viz.colors.purple, 2.5);

                            // Mark roots
                            var roots = [
                                { x: r1, m: m1, color: viz.colors.blue, label: 'r1' },
                                { x: r2, m: m2, color: viz.colors.orange, label: 'r2' },
                                { x: r3, m: m3, color: viz.colors.green, label: 'r3' }
                            ];
                            for (var i = 0; i < roots.length; i++) {
                                var rt = roots[i];
                                viz.drawPoint(rt.x, 0, rt.color, '', 6);
                                var behavior = rt.m % 2 === 0 ? 'bounce' : 'cross';
                                viz.drawText(rt.label + ' (m=' + rt.m + ', ' + behavior + ')', rt.x, -1.2 - i * 0.6, rt.color, 11);
                            }

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('p(x) = (x - r1)^' + m1 + '(x - r2)^' + m2 + '(x - r3)^' + m3 + '   (degree ' + totalDeg + ')', viz.width / 2, 20);
                        }

                        ptR1.onDrag = function(wx) { ptR1.x = wx; ptR1.y = 0; };
                        ptR2.onDrag = function(wx) { ptR2.x = wx; ptR2.y = 0; };
                        ptR3.onDrag = function(wx) { ptR3.x = wx; ptR3.y = 0; };
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Find all real roots of \\(p(x) = x^3 - 4x\\) and state each multiplicity.',
                    hint: 'Factor out \\(x\\) first, then factor the remaining quadratic.',
                    solution: '\\(p(x) = x(x^2 - 4) = x(x-2)(x+2)\\). Roots: \\(x = 0, 2, -2\\), each with multiplicity 1.'
                },
                {
                    question: 'The polynomial \\(p(x) = (x-1)^3(x+2)^2\\) has degree 5. At which roots does the graph cross the axis, and at which does it bounce?',
                    hint: 'Odd multiplicity means crossing; even multiplicity means bouncing.',
                    solution: 'At \\(x = 1\\) (multiplicity 3, odd): the graph <strong>crosses</strong>. At \\(x = -2\\) (multiplicity 2, even): the graph <strong>bounces</strong> (touches but does not cross).'
                },
                {
                    question: 'A degree-4 polynomial with positive leading coefficient has roots at \\(x = -1\\) and \\(x = 3\\), each of multiplicity 2. Sketch the end behavior and root behavior.',
                    hint: 'Degree 4 with positive leading coefficient: both ends up. Both roots have even multiplicity (bounce).',
                    solution: 'Both ends go to \\(+\\infty\\). The graph bounces off the \\(x\\)-axis at \\(x = -1\\) and \\(x = 3\\), staying above or on the \\(x\\)-axis everywhere. It looks like a W shape with the two troughs at the roots.'
                },
                {
                    question: 'Can a degree-3 polynomial have exactly 2 real roots? Explain.',
                    hint: 'Think about multiplicities. Can one root have multiplicity 2?',
                    solution: 'Yes! Example: \\(p(x) = (x-1)^2(x+2)\\) has degree 3, with \\(x=1\\) (multiplicity 2) and \\(x=-2\\) (multiplicity 1), for 2 distinct real roots. One root is "counted twice."'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Rational Functions & Asymptotes
        // ============================================================
        {
            id: 'ch03-sec03',
            title: 'Rational Functions & Asymptotes',
            content: `
<h2>Rational Functions & Asymptotes</h2>

<div class="env-block intuition">
<div class="env-title">When Polynomials Divide</div>
<div class="env-body"><p>A <strong>rational function</strong> is a ratio of two polynomials: \\(f(x) = \\frac{p(x)}{q(x)}\\). The interesting new feature is that the denominator can be zero, creating vertical asymptotes, and the ratio can approach a finite value as \\(x \\to \\pm\\infty\\), creating horizontal asymptotes.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition (Asymptotes)</div>
<div class="env-body">
<ul>
<li><strong>Vertical asymptote</strong> at \\(x = a\\): \\(q(a) = 0\\) but \\(p(a) \\neq 0\\). The graph shoots to \\(\\pm\\infty\\) near \\(x = a\\).</li>
<li><strong>Horizontal asymptote</strong> \\(y = L\\): \\(f(x) \\to L\\) as \\(x \\to \\pm\\infty\\).</li>
<li><strong>Hole</strong> at \\(x = a\\): both \\(p(a) = 0\\) and \\(q(a) = 0\\), and the common factor cancels.</li>
</ul></div>
</div>

<div class="env-block theorem">
<div class="env-title">Horizontal Asymptote Rules</div>
<div class="env-body"><p>For \\(f(x) = \\frac{a_n x^n + \\cdots}{b_m x^m + \\cdots}\\):</p>
<ul>
<li>If \\(n < m\\): HA is \\(y = 0\\)</li>
<li>If \\(n = m\\): HA is \\(y = \\frac{a_n}{b_m}\\)</li>
<li>If \\(n > m\\): no horizontal asymptote (there may be an oblique asymptote)</li>
</ul></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>\\(f(x) = \\frac{2x + 1}{x - 3}\\). Vertical asymptote: \\(x = 3\\). Since degrees are equal (both 1), HA: \\(y = \\frac{2}{1} = 2\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-rational"></div>

<h3>Behavior Near Asymptotes</h3>
<p>Near a vertical asymptote, the function goes to \\(+\\infty\\) or \\(-\\infty\\) on each side. A <strong>sign chart</strong> around the asymptote helps determine which direction.</p>

<div class="viz-placeholder" data-viz="viz-rational-behavior"></div>
`,
            visualizations: [
                {
                    id: 'viz-rational',
                    title: 'Rational Function Explorer',
                    description: 'Adjust the numerator and denominator roots. Watch the vertical asymptotes, horizontal asymptote, and holes update.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 400 });
                        var numA = 1, numB = 0; // numerator: numA*x + numB
                        var denA = 1, denC = -2; // denominator: denA*x + denC

                        VizEngine.createSlider(controls, 'num: ax + b, a', -3, 3, numA, 0.5, function(v) { numA = v; });
                        VizEngine.createSlider(controls, 'num: ax + b, b', -5, 5, numB, 1, function(v) { numB = v; });
                        VizEngine.createSlider(controls, 'den: cx + d, c', -3, 3, denA, 0.5, function(v) { denA = v; });
                        VizEngine.createSlider(controls, 'den: cx + d, d', -5, 5, denC, 1, function(v) { denC = v; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            if (Math.abs(denA) < 0.01) denA = 0.1;

                            var vaX = -denC / denA; // vertical asymptote
                            var ha = numA / denA;   // horizontal asymptote

                            var fn = function(x) {
                                var den = denA * x + denC;
                                if (Math.abs(den) < 0.08) return NaN;
                                return (numA * x + numB) / den;
                            };

                            // Draw HA
                            ctx.strokeStyle = viz.colors.red + '66'; ctx.lineWidth = 1;
                            ctx.setLineDash([6, 4]);
                            var syHA = viz.originY - ha * viz.scale;
                            ctx.beginPath(); ctx.moveTo(0, syHA); ctx.lineTo(viz.width, syHA); ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw VA
                            var sxVA = viz.originX + vaX * viz.scale;
                            ctx.strokeStyle = viz.colors.orange + '66'; ctx.lineWidth = 1;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(sxVA, 0); ctx.lineTo(sxVA, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw function
                            viz.drawFunction(fn, -8, vaX - 0.15, viz.colors.blue, 2.5);
                            viz.drawFunction(fn, vaX + 0.15, 8, viz.colors.blue, 2.5);

                            // x-intercept
                            if (Math.abs(numA) > 0.01) {
                                var xInt = -numB / numA;
                                if (Math.abs(xInt - vaX) > 0.2) {
                                    viz.drawPoint(xInt, 0, viz.colors.green, 'x-int: ' + xInt.toFixed(1), 5);
                                }
                            }

                            // y-intercept (if exists)
                            if (Math.abs(denC) > 0.01) {
                                var yInt = numB / denC;
                                viz.drawPoint(0, yInt, viz.colors.teal, 'y-int: ' + yInt.toFixed(1), 5);
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('f(x) = (' + numA.toFixed(1) + 'x + ' + numB.toFixed(0) + ') / (' + denA.toFixed(1) + 'x + ' + denC.toFixed(0) + ')', viz.width / 2, 20);

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('VA: x = ' + vaX.toFixed(2), viz.width / 2 - 100, 42);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('HA: y = ' + ha.toFixed(2), viz.width / 2 + 100, 42);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-rational-behavior',
                    title: 'Asymptote Behavior Analyzer',
                    description: 'Drag a point near the vertical asymptote to see f(x) blow up. Watch the sign change on each side.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 360 });
                        var pt = viz.addDraggable('p', 1, 0, viz.colors.yellow, 10);

                        // f(x) = (x+1)/((x-2)(x+3))
                        function f(x) {
                            var den = (x - 2) * (x + 3);
                            if (Math.abs(den) < 0.05) return NaN;
                            return (x + 1) / den;
                        }

                        function draw() {
                            pt.y = 0;
                            pt.x = Math.max(-5, Math.min(5, pt.x));
                            var x = pt.x;

                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // VAs at x = 2 and x = -3
                            var vas = [2, -3];
                            for (var v = 0; v < vas.length; v++) {
                                var sxVA = viz.originX + vas[v] * viz.scale;
                                ctx.strokeStyle = viz.colors.red + '55'; ctx.lineWidth = 1;
                                ctx.setLineDash([5, 4]);
                                ctx.beginPath(); ctx.moveTo(sxVA, 0); ctx.lineTo(sxVA, viz.height); ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = viz.colors.red;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('x = ' + vas[v], sxVA, viz.height - 8);
                            }

                            // HA at y = 0
                            ctx.strokeStyle = viz.colors.teal + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(0, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw function in pieces
                            viz.drawFunction(f, -7, -3.15, viz.colors.blue, 2.5);
                            viz.drawFunction(f, -2.85, 1.85, viz.colors.blue, 2.5);
                            viz.drawFunction(f, 2.15, 7, viz.colors.blue, 2.5);

                            // x-intercept at x = -1
                            viz.drawPoint(-1, 0, viz.colors.green, 'x = -1 (zero)', 5);

                            // Current point
                            var fx = f(x);
                            if (isFinite(fx) && Math.abs(fx) < 8) {
                                viz.drawPoint(x, fx, viz.colors.yellow, '', 7);
                                // Value display
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('f(' + x.toFixed(2) + ') = ' + fx.toFixed(4), viz.width / 2, 20);
                            } else {
                                ctx.fillStyle = viz.colors.red;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('f(' + x.toFixed(2) + ') \u2192 ' + (x > 0 ? (x < 2 ? '-\u221E' : '+\u221E') : (x > -3 ? '+\u221E' : '-\u221E')), viz.width / 2, 20);
                            }

                            // Sign chart at bottom
                            var ly = viz.height - 35;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var regions = [
                                { label: 'x < -3', test: -4, x: viz.originX + (-4.5) * viz.scale },
                                { label: '-3 < x < -1', test: -2, x: viz.originX + (-2) * viz.scale },
                                { label: '-1 < x < 2', test: 0, x: viz.originX + (0.5) * viz.scale },
                                { label: 'x > 2', test: 3, x: viz.originX + (3.5) * viz.scale }
                            ];
                            for (var ri = 0; ri < regions.length; ri++) {
                                var reg = regions[ri];
                                var val = f(reg.test);
                                var sign = val > 0 ? '+' : '-';
                                ctx.fillStyle = val > 0 ? viz.colors.green : viz.colors.red;
                                ctx.fillText(sign, reg.x, ly);
                            }

                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('f(x) = (x+1)/((x-2)(x+3))', viz.width / 2, 42);
                        }

                        pt.onDrag = function(wx) { pt.x = Math.max(-5, Math.min(5, wx)); pt.y = 0; };
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Find the vertical and horizontal asymptotes of \\(f(x) = \\frac{3x}{x - 5}\\).',
                    hint: 'VA: set denominator to 0. HA: compare degrees of numerator and denominator.',
                    solution: 'VA: \\(x - 5 = 0 \\Rightarrow x = 5\\). Degrees are equal (both 1), so HA: \\(y = \\frac{3}{1} = 3\\).'
                },
                {
                    question: 'Find all asymptotes of \\(g(x) = \\frac{x^2 - 1}{x^2 - 4}\\).',
                    hint: 'Factor both: \\(x^2 - 1 = (x-1)(x+1)\\), \\(x^2 - 4 = (x-2)(x+2)\\).',
                    solution: 'VA: \\(x = 2\\) and \\(x = -2\\) (denominator zeros that do not cancel). HA: degrees are equal, so \\(y = 1/1 = 1\\). No holes since no common factors.'
                },
                {
                    question: 'The function \\(h(x) = \\frac{x-3}{x^2 - 9}\\) appears to have VAs at \\(x = \\pm 3\\). But does it really? Simplify.',
                    hint: 'Factor the denominator: \\(x^2 - 9 = (x-3)(x+3)\\).',
                    solution: '\\(h(x) = \\frac{x-3}{(x-3)(x+3)} = \\frac{1}{x+3}\\) for \\(x \\neq 3\\). At \\(x = 3\\), there is a <strong>hole</strong> (not a VA). Only \\(x = -3\\) is a true VA.'
                },
                {
                    question: 'Does \\(f(x) = \\frac{x^3}{x + 1}\\) have a horizontal asymptote?',
                    hint: 'Compare the degree of the numerator (3) with the denominator (1).',
                    solution: 'No. The numerator degree (3) is greater than the denominator degree (1), so there is no horizontal asymptote. (There is an oblique/slant asymptote, found by polynomial long division.)'
                },
                {
                    question: 'Find the \\(x\\)-intercept(s), \\(y\\)-intercept, and asymptotes of \\(f(x) = \\frac{(x-1)(x+3)}{(x-2)(x+1)}\\).',
                    hint: 'x-intercepts: set numerator = 0. y-intercept: evaluate f(0). VAs: denominator zeros. HA: compare degrees.',
                    solution: 'x-intercepts: \\(x = 1\\) and \\(x = -3\\). y-intercept: \\(f(0) = \\frac{(-1)(3)}{(-2)(1)} = \\frac{-3}{-2} = \\frac{3}{2}\\). VAs: \\(x = 2\\) and \\(x = -1\\). HA: \\(y = 1\\) (degrees equal, leading coefficients both 1).'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Partial Fractions Preview
        // ============================================================
        {
            id: 'ch03-sec04',
            title: 'Partial Fractions Preview',
            content: `
<h2>Partial Fractions Preview</h2>

<div class="env-block intuition">
<div class="env-title">Breaking Fractions Apart</div>
<div class="env-body"><p>In arithmetic, we know how to add fractions: \\(\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}\\). <strong>Partial fraction decomposition</strong> does the reverse: it breaks a single complicated fraction into a sum of simpler ones. This technique is essential in calculus for integration, and it shows up in engineering and physics. Here we introduce the idea at a precalculus level.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Partial Fractions (Distinct Linear Factors)</div>
<div class="env-body"><p>If the denominator factors into distinct linear factors:
\\[\\frac{P(x)}{(x-a)(x-b)} = \\frac{A}{x-a} + \\frac{B}{x-b}\\]
where \\(A\\) and \\(B\\) are constants to be determined.</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Decompose \\(\\frac{5x+1}{(x+1)(x-2)}\\).</p>
<p><strong>Solution.</strong> Write \\(\\frac{5x+1}{(x+1)(x-2)} = \\frac{A}{x+1} + \\frac{B}{x-2}\\).</p>
<p>Multiply both sides by \\((x+1)(x-2)\\): \\(5x + 1 = A(x-2) + B(x+1)\\).</p>
<ul>
<li>Set \\(x = 2\\): \\(11 = 3B \\Rightarrow B = \\frac{11}{3}\\)</li>
<li>Set \\(x = -1\\): \\(-4 = -3A \\Rightarrow A = \\frac{4}{3}\\)</li>
</ul>
<p>So \\(\\frac{5x+1}{(x+1)(x-2)} = \\frac{4/3}{x+1} + \\frac{11/3}{x-2}\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-partial-fracs"></div>

<div class="env-block remark">
<div class="env-title">Why This Matters</div>
<div class="env-body"><p>In calculus, integrating \\(\\frac{5x+1}{(x+1)(x-2)}\\) directly is hard. But \\(\\frac{A}{x+1} + \\frac{B}{x-2}\\) is a sum of simple fractions, each of which integrates to a logarithm. Partial fractions turn a hard problem into two easy problems.</p></div>
</div>

<h3>Repeated Factors</h3>
<p>When the denominator has a repeated linear factor like \\((x - a)^2\\), we need two terms:</p>
\\[\\frac{P(x)}{(x-a)^2(x-b)} = \\frac{A}{x-a} + \\frac{B}{(x-a)^2} + \\frac{C}{x-b}\\]

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Decompose \\(\\frac{x+3}{(x-1)^2}\\).</p>
<p><strong>Solution.</strong> Write \\(\\frac{x+3}{(x-1)^2} = \\frac{A}{x-1} + \\frac{B}{(x-1)^2}\\).</p>
<p>Multiply by \\((x-1)^2\\): \\(x + 3 = A(x-1) + B\\).</p>
<p>Set \\(x = 1\\): \\(4 = B\\). Compare coefficients of \\(x\\): \\(1 = A\\). So \\(A = 1, B = 4\\).</p>
<p>Result: \\(\\frac{1}{x-1} + \\frac{4}{(x-1)^2}\\).</p></div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-partial-fracs',
                    title: 'Partial Fraction Decomposition Visualizer',
                    description: 'See how the original rational function equals the sum of two simpler fractions. Drag the slider to see the individual pieces.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 380 });
                        var showPieces = true;
                        var A = 4/3, B = 11/3;
                        var r1 = -1, r2 = 2;

                        VizEngine.createSlider(controls, 'root 1', -4, 0, r1, 0.5, function(v) { r1 = v; });
                        VizEngine.createSlider(controls, 'root 2', 0.5, 4, r2, 0.5, function(v) { r2 = v; });
                        VizEngine.createButton(controls, 'Toggle pieces', function() { showPieces = !showPieces; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Recompute A and B for f(x) = (5x+1)/((x-r1)(x-r2))
                            // 5x+1 = A(x-r2) + B(x-r1) at x=r1: A = (5r1+1)/(r1-r2), at x=r2: B = (5r2+1)/(r2-r1)
                            if (Math.abs(r1 - r2) < 0.3) r2 = r1 + 0.5;
                            A = (5 * r1 + 1) / (r1 - r2);
                            B = (5 * r2 + 1) / (r2 - r1);

                            var original = function(x) {
                                var den = (x - r1) * (x - r2);
                                if (Math.abs(den) < 0.08) return NaN;
                                return (5 * x + 1) / den;
                            };

                            var piece1 = function(x) {
                                if (Math.abs(x - r1) < 0.08) return NaN;
                                return A / (x - r1);
                            };
                            var piece2 = function(x) {
                                if (Math.abs(x - r2) < 0.08) return NaN;
                                return B / (x - r2);
                            };

                            // Draw pieces first if enabled
                            if (showPieces) {
                                // Piece 1 on each side of its VA
                                viz.drawFunction(piece1, -7, r1 - 0.15, viz.colors.teal + '88', 1.5);
                                viz.drawFunction(piece1, r1 + 0.15, 7, viz.colors.teal + '88', 1.5);
                                // Piece 2 on each side of its VA
                                viz.drawFunction(piece2, -7, r2 - 0.15, viz.colors.orange + '88', 1.5);
                                viz.drawFunction(piece2, r2 + 0.15, 7, viz.colors.orange + '88', 1.5);
                            }

                            // Draw original on each segment
                            var rMin = Math.min(r1, r2);
                            var rMax = Math.max(r1, r2);
                            viz.drawFunction(original, -7, rMin - 0.15, viz.colors.blue, 2.5);
                            viz.drawFunction(original, rMin + 0.15, rMax - 0.15, viz.colors.blue, 2.5);
                            viz.drawFunction(original, rMax + 0.15, 7, viz.colors.blue, 2.5);

                            // VAs
                            ctx.strokeStyle = viz.colors.red + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([5, 4]);
                            var sx1 = viz.originX + r1 * viz.scale;
                            var sx2 = viz.originX + r2 * viz.scale;
                            ctx.beginPath(); ctx.moveTo(sx1, 0); ctx.lineTo(sx1, viz.height); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(sx2, 0); ctx.lineTo(sx2, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('(5x+1) / ((x-(' + r1.toFixed(1) + '))(x-(' + r2.toFixed(1) + ')))', viz.width / 2, 20);

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('A/(x-r1), A=' + A.toFixed(2), viz.width / 4, viz.height - 15);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('B/(x-r2), B=' + B.toFixed(2), 3 * viz.width / 4, viz.height - 15);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Decompose \\(\\frac{7}{(x-1)(x+2)}\\) into partial fractions.',
                    hint: 'Write \\(\\frac{7}{(x-1)(x+2)} = \\frac{A}{x-1} + \\frac{B}{x+2}\\) and multiply both sides by the denominator.',
                    solution: '\\(7 = A(x+2) + B(x-1)\\). Set \\(x=1\\): \\(7 = 3A\\), so \\(A = 7/3\\). Set \\(x=-2\\): \\(7 = -3B\\), so \\(B = -7/3\\). Answer: \\(\\frac{7/3}{x-1} - \\frac{7/3}{x+2}\\).'
                },
                {
                    question: 'Decompose \\(\\frac{3x + 5}{x^2 + x - 6}\\).',
                    hint: 'First factor the denominator: \\(x^2 + x - 6 = (x+3)(x-2)\\).',
                    solution: 'Factor: \\(\\frac{3x+5}{(x+3)(x-2)} = \\frac{A}{x+3} + \\frac{B}{x-2}\\). \\(3x+5 = A(x-2) + B(x+3)\\). \\(x=2: 11=5B, B=11/5\\). \\(x=-3: -4=-5A, A=4/5\\). Result: \\(\\frac{4/5}{x+3} + \\frac{11/5}{x-2}\\).'
                },
                {
                    question: 'Verify that \\(\\frac{2}{x-1} + \\frac{3}{x+4} = \\frac{5x + 5}{(x-1)(x+4)}\\) by combining the left side.',
                    hint: 'Get a common denominator and add.',
                    solution: '\\(\\frac{2(x+4) + 3(x-1)}{(x-1)(x+4)} = \\frac{2x+8+3x-3}{(x-1)(x+4)} = \\frac{5x+5}{(x-1)(x+4)}\\). Verified.'
                },
                {
                    question: 'Why does partial fraction decomposition require the degree of the numerator to be less than the degree of the denominator?',
                    hint: 'What happens if the numerator degree is equal to or greater than the denominator degree? Think polynomial long division.',
                    solution: 'If the numerator degree \\(\\geq\\) the denominator degree, we must first perform polynomial long division to extract a polynomial part. The remainder (which has smaller degree) can then be decomposed. For example, \\(\\frac{x^2}{x-1} = x + 1 + \\frac{1}{x-1}\\).'
                }
            ]
        }
    ]
});
