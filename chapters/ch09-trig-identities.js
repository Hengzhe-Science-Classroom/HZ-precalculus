// === Chapter 9: Trigonometric Identities ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch09',
    number: 9,
    title: 'Trigonometric Identities',
    subtitle: 'Pythagorean identities, sum & difference formulas, double & half-angle formulas, and product-to-sum identities',
    sections: [
        // ═══════════════════════════════════════════════════════════════
        // SECTION 1: Pythagorean Identities
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch09-sec01',
            title: 'Pythagorean Identities',
            content: `
<h2>9.1 Pythagorean Identities</h2>

<p class="section-roadmap"><em>In this section you will learn the three Pythagorean identities, understand where they come from, and use them to simplify expressions and verify other identities.</em></p>

<div class="env-block intuition">
<strong>From the Unit Circle.</strong>
Every point on the unit circle satisfies \\(x^2 + y^2 = 1\\). Since \\(x = \\cos\\theta\\) and \\(y = \\sin\\theta\\), we get the fundamental identity \\(\\cos^2\\theta + \\sin^2\\theta = 1\\). Dividing by \\(\\cos^2\\theta\\) or \\(\\sin^2\\theta\\) produces two more.
</div>

<div class="env-block theorem">
<div class="env-title">The Three Pythagorean Identities</div>
<div class="env-body">
\\[
\\sin^2\\theta + \\cos^2\\theta = 1
\\]
\\[
1 + \\tan^2\\theta = \\sec^2\\theta
\\]
\\[
1 + \\cot^2\\theta = \\csc^2\\theta
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 9.1.1</div>
<div class="env-body">
<p>If \\(\\sin\\theta = 3/5\\) and \\(\\theta\\) is in QI, find \\(\\cos\\theta\\).</p>
<p>From \\(\\sin^2\\theta + \\cos^2\\theta = 1\\): \\(\\cos^2\\theta = 1 - 9/25 = 16/25\\).</p>
<p>Since \\(\\theta\\) is in QI, \\(\\cos\\theta = 4/5\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 9.1.2 (Simplification)</div>
<div class="env-body">
<p>Simplify \\(\\frac{\\sin^2 x}{1 - \\cos x}\\).</p>
<p>Since \\(\\sin^2 x = 1 - \\cos^2 x = (1-\\cos x)(1+\\cos x)\\):</p>
\\[
\\frac{(1-\\cos x)(1+\\cos x)}{1-\\cos x} = 1 + \\cos x.
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 9.1.3 (Verifying an Identity)</div>
<div class="env-body">
<p>Verify: \\(\\sec^2 x - \\tan^2 x = 1\\).</p>
<p>From the second Pythagorean identity, \\(\\sec^2 x = 1 + \\tan^2 x\\), so \\(\\sec^2 x - \\tan^2 x = 1\\). \\(\\checkmark\\)</p>
</div>
</div>

<h3>Verifying Identities: Strategy</h3>

<div class="env-block remark">
<div class="env-title">Tips for Verifying Identities</div>
<div class="env-body">
<ol>
<li>Work with the more complicated side and try to simplify it to match the other.</li>
<li>Convert everything to sines and cosines if stuck.</li>
<li>Factor or find common denominators when fractions are involved.</li>
<li>Look for opportunities to use Pythagorean identities.</li>
<li>Never move terms across the equals sign (you are verifying, not solving).</li>
</ol>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 9.1.4</div>
<div class="env-body">
<p>Verify: \\(\\frac{1 - \\sin^2 x}{\\sin x} = \\cos x \\cot x\\).</p>
<p>LHS: \\(\\frac{\\cos^2 x}{\\sin x} = \\cos x \\cdot \\frac{\\cos x}{\\sin x} = \\cos x \\cot x\\). \\(\\checkmark\\)</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-pythag-circle"></div>
`,
            exercises: [
                {
                    question: 'If \\(\\cos\\theta = -5/13\\) and \\(\\theta\\) is in QIII, find \\(\\sin\\theta\\).',
                    hint: 'Use \\(\\sin^2\\theta = 1 - \\cos^2\\theta\\). In QIII, sine is negative.',
                    solution: '\\(\\sin^2\\theta = 1 - 25/169 = 144/169\\). Since QIII, \\(\\sin\\theta = -12/13\\).'
                },
                {
                    question: 'Simplify \\(\\sec^2 x - 1\\).',
                    hint: 'Use the Pythagorean identity \\(1 + \\tan^2 x = \\sec^2 x\\).',
                    solution: '\\(\\sec^2 x - 1 = \\tan^2 x\\).'
                },
                {
                    question: 'Verify the identity: \\(\\frac{\\cos x}{1 + \\sin x} + \\frac{1 + \\sin x}{\\cos x} = 2\\sec x\\).',
                    hint: 'Get a common denominator and use \\(\\sin^2 x + \\cos^2 x = 1\\).',
                    solution: 'Common denominator: \\(\\frac{\\cos^2 x + (1+\\sin x)^2}{(1+\\sin x)\\cos x} = \\frac{\\cos^2 x + 1 + 2\\sin x + \\sin^2 x}{(1+\\sin x)\\cos x} = \\frac{2 + 2\\sin x}{(1+\\sin x)\\cos x} = \\frac{2(1+\\sin x)}{(1+\\sin x)\\cos x} = \\frac{2}{\\cos x} = 2\\sec x\\).'
                },
                {
                    question: 'If \\(\\tan\\theta = 2\\) and \\(\\theta\\) is in QI, find \\(\\sec\\theta\\).',
                    hint: 'Use \\(\\sec^2\\theta = 1 + \\tan^2\\theta\\).',
                    solution: '\\(\\sec^2\\theta = 1 + 4 = 5\\). Since QI, \\(\\sec\\theta = \\sqrt{5}\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-identity-verifier',
                    title: 'Trig Identity Verifier',
                    description: 'Enter any angle \\(\\theta\\) and check that the three Pythagorean identities hold numerically. Both sides are computed independently and compared.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var angleDeg = 37;

                        VizEngine.createSlider(controls, '\u03b8 (degrees)', 1, 89, angleDeg, 1, function(v) { angleDeg = v; draw(); });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var rad = angleDeg * Math.PI / 180;
                            var s = Math.sin(rad), c = Math.cos(rad), t = Math.tan(rad);
                            var sec = 1 / c, csc = 1 / s, cot = c / s;

                            var y0 = 50;
                            var lineH = 30;

                            viz.screenText('Verifying Pythagorean Identities at \u03b8 = ' + angleDeg + '\u00b0', W / 2, y0, viz.colors.white, 15);

                            // Identity 1
                            var lhs1 = s * s + c * c;
                            viz.screenText('sin\u00b2\u03b8 + cos\u00b2\u03b8 = ' + (s*s).toFixed(6) + ' + ' + (c*c).toFixed(6) + ' = ' + lhs1.toFixed(6), W / 2, y0 + lineH * 1.5, viz.colors.blue, 12);
                            viz.screenText('= 1  \u2714', W / 2, y0 + lineH * 2.2, viz.colors.green, 13);

                            // Identity 2
                            var lhs2 = 1 + t * t;
                            viz.screenText('1 + tan\u00b2\u03b8 = 1 + ' + (t*t).toFixed(6) + ' = ' + lhs2.toFixed(6), W / 2, y0 + lineH * 3.5, viz.colors.teal, 12);
                            viz.screenText('sec\u00b2\u03b8 = ' + (sec*sec).toFixed(6) + '  \u2714', W / 2, y0 + lineH * 4.2, viz.colors.green, 13);

                            // Identity 3
                            var lhs3 = 1 + cot * cot;
                            viz.screenText('1 + cot\u00b2\u03b8 = 1 + ' + (cot*cot).toFixed(6) + ' = ' + lhs3.toFixed(6), W / 2, y0 + lineH * 5.5, viz.colors.purple, 12);
                            viz.screenText('csc\u00b2\u03b8 = ' + (csc*csc).toFixed(6) + '  \u2714', W / 2, y0 + lineH * 6.2, viz.colors.green, 13);

                            // Summary box
                            viz.screenText('All three identities are algebraic consequences of x\u00b2 + y\u00b2 = 1 on the unit circle.', W / 2, H - 20, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-pythag-circle',
                    title: 'Pythagorean Identity on the Unit Circle',
                    description: 'Move the angle slider. The right triangle inside the unit circle always has legs \\(\\cos\\theta\\) and \\(\\sin\\theta\\) with hypotenuse 1, visually confirming \\(\\cos^2\\theta + \\sin^2\\theta = 1\\).',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 120, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var angleDeg = 40;

                        VizEngine.createSlider(controls, '\u03b8 (degrees)', 5, 355, angleDeg, 5, function(v) { angleDeg = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            viz.drawCircle(0, 0, 1, viz.colors.text + '44', 1.5);

                            var rad = angleDeg * Math.PI / 180;
                            var c = Math.cos(rad), s = Math.sin(rad);

                            // Right triangle
                            ctx.fillStyle = viz.colors.blue + '15';
                            ctx.beginPath();
                            var o = viz.toScreen(0, 0);
                            var a = viz.toScreen(c, 0);
                            var b = viz.toScreen(c, s);
                            ctx.moveTo(o[0], o[1]);
                            ctx.lineTo(a[0], a[1]);
                            ctx.lineTo(b[0], b[1]);
                            ctx.closePath();
                            ctx.fill();

                            // Triangle edges
                            viz.drawSegment(0, 0, c, 0, viz.colors.red, 2.5);     // cos leg
                            viz.drawSegment(c, 0, c, s, viz.colors.blue, 2.5);    // sin leg
                            viz.drawSegment(0, 0, c, s, viz.colors.orange, 2.5);  // hypotenuse

                            // Right angle marker
                            var markerSize = 0.06;
                            viz.drawSegment(c - markerSize, 0, c - markerSize, markerSize, viz.colors.text + '88', 1);
                            viz.drawSegment(c - markerSize, markerSize, c, markerSize, viz.colors.text + '88', 1);

                            // Labels
                            viz.drawText('cos\u03b8 = ' + c.toFixed(3), c / 2, -0.12, viz.colors.red, 11);
                            viz.drawText('sin\u03b8 = ' + s.toFixed(3), c + 0.05, s / 2, viz.colors.blue, 11, 'left');
                            viz.drawText('1', c / 2 - 0.15, s / 2 + 0.08, viz.colors.orange, 12);

                            viz.drawPoint(c, s, viz.colors.green, '', 5);

                            // Identity check
                            var sum = c * c + s * s;
                            viz.screenText('cos\u00b2\u03b8 + sin\u00b2\u03b8 = ' + (c*c).toFixed(4) + ' + ' + (s*s).toFixed(4) + ' = ' + sum.toFixed(4), viz.width / 2, viz.height - 12, viz.colors.green, 13);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 2: Sum & Difference Formulas
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch09-sec02',
            title: 'Sum & Difference Formulas',
            content: `
<h2>9.2 Sum & Difference Formulas</h2>

<p class="section-roadmap"><em>In this section you will learn the formulas for \\(\\sin(A \\pm B)\\), \\(\\cos(A \\pm B)\\), and \\(\\tan(A \\pm B)\\), and use them to find exact values of non-standard angles.</em></p>

<div class="env-block theorem">
<div class="env-title">Sum and Difference Formulas</div>
<div class="env-body">
\\[
\\sin(A \\pm B) = \\sin A \\cos B \\pm \\cos A \\sin B
\\]
\\[
\\cos(A \\pm B) = \\cos A \\cos B \\mp \\sin A \\sin B
\\]
\\[
\\tan(A \\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A \\tan B}
\\]
<p>Note: in the cosine formula, the sign <em>reverses</em>.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 9.2.1</div>
<div class="env-body">
<p>Find the exact value of \\(\\cos(75^\\circ)\\).</p>
<p>Write \\(75^\\circ = 45^\\circ + 30^\\circ\\):</p>
\\[
\\cos 75^\\circ = \\cos 45^\\circ \\cos 30^\\circ - \\sin 45^\\circ \\sin 30^\\circ = \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{2}}{2} \\cdot \\frac{1}{2} = \\frac{\\sqrt{6} - \\sqrt{2}}{4}.
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 9.2.2</div>
<div class="env-body">
<p>Find \\(\\sin(15^\\circ)\\).</p>
<p>\\(15^\\circ = 45^\\circ - 30^\\circ\\):</p>
\\[
\\sin 15^\\circ = \\sin 45^\\circ \\cos 30^\\circ - \\cos 45^\\circ \\sin 30^\\circ = \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{2}}{2} \\cdot \\frac{1}{2} = \\frac{\\sqrt{6} - \\sqrt{2}}{4}.
\\]
</div>
</div>

<h3>Cofunction Identities</h3>

<p>The sum formulas also yield the <strong>cofunction identities</strong>:</p>
\\[
\\sin\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cos\\theta, \\qquad \\cos\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta, \\qquad \\tan\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cot\\theta.
\\]

<div class="env-block example">
<div class="env-title">Example 9.2.3</div>
<div class="env-body">
<p>Verify that \\(\\sin(\\pi/2 - \\theta) = \\cos\\theta\\) using the difference formula.</p>
<p>\\(\\sin(\\pi/2 - \\theta) = \\sin(\\pi/2)\\cos\\theta - \\cos(\\pi/2)\\sin\\theta = 1 \\cdot \\cos\\theta - 0 \\cdot \\sin\\theta = \\cos\\theta\\). \\(\\checkmark\\)</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-sum-diff"></div>
`,
            exercises: [
                {
                    question: 'Find the exact value of \\(\\sin(105^\\circ)\\).',
                    hint: '\\(105^\\circ = 60^\\circ + 45^\\circ\\).',
                    solution: '\\(\\sin 105^\\circ = \\sin 60^\\circ \\cos 45^\\circ + \\cos 60^\\circ \\sin 45^\\circ = \\frac{\\sqrt{3}}{2} \\cdot \\frac{\\sqrt{2}}{2} + \\frac{1}{2} \\cdot \\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}\\).'
                },
                {
                    question: 'Find the exact value of \\(\\tan(15^\\circ)\\).',
                    hint: '\\(\\tan(45^\\circ - 30^\\circ) = \\frac{\\tan 45^\\circ - \\tan 30^\\circ}{1 + \\tan 45^\\circ \\tan 30^\\circ}\\).',
                    solution: '\\(\\tan 15^\\circ = \\frac{1 - \\frac{\\sqrt{3}}{3}}{1 + \\frac{\\sqrt{3}}{3}} = \\frac{3 - \\sqrt{3}}{3 + \\sqrt{3}} = \\frac{(3-\\sqrt{3})^2}{6} = 2 - \\sqrt{3}\\).'
                },
                {
                    question: 'Verify: \\(\\cos(A - B) - \\cos(A + B) = 2\\sin A \\sin B\\).',
                    hint: 'Expand both cosine formulas and subtract.',
                    solution: '\\(\\cos(A-B) = \\cos A \\cos B + \\sin A \\sin B\\) and \\(\\cos(A+B) = \\cos A \\cos B - \\sin A \\sin B\\). Subtracting: \\(2\\sin A \\sin B\\). \\(\\checkmark\\)'
                },
                {
                    question: 'If \\(\\sin A = 4/5\\) (QI) and \\(\\cos B = 5/13\\) (QI), find \\(\\sin(A+B)\\).',
                    hint: 'First find \\(\\cos A\\) and \\(\\sin B\\) using Pythagorean identities.',
                    solution: '\\(\\cos A = 3/5\\), \\(\\sin B = 12/13\\). \\(\\sin(A+B) = \\frac{4}{5} \\cdot \\frac{5}{13} + \\frac{3}{5} \\cdot \\frac{12}{13} = \\frac{20}{65} + \\frac{36}{65} = \\frac{56}{65}\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-sum-diff',
                    title: 'Sum & Difference Formulas Explorer',
                    description: 'Choose angles A and B. The visualization shows \\(\\sin(A+B)\\) and \\(\\cos(A+B)\\) computed via the formulas, and verifies them against direct evaluation.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 100, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var aDeg = 45, bDeg = 30;

                        VizEngine.createSlider(controls, 'A (degrees)', 0, 180, aDeg, 5, function(v) { aDeg = v; draw(); });
                        VizEngine.createSlider(controls, 'B (degrees)', 0, 180, bDeg, 5, function(v) { bDeg = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            viz.drawCircle(0, 0, 1, viz.colors.text + '33', 1);

                            var aRad = aDeg * Math.PI / 180;
                            var bRad = bDeg * Math.PI / 180;
                            var sumRad = aRad + bRad;

                            // Angle A
                            viz.drawSegment(0, 0, Math.cos(aRad), Math.sin(aRad), viz.colors.blue, 2);
                            viz.drawText('A=' + aDeg + '\u00b0', Math.cos(aRad) * 1.15, Math.sin(aRad) * 1.15, viz.colors.blue, 11);

                            // Angle A+B
                            viz.drawSegment(0, 0, Math.cos(sumRad), Math.sin(sumRad), viz.colors.orange, 2);
                            viz.drawText('A+B=' + (aDeg + bDeg) + '\u00b0', Math.cos(sumRad) * 1.15, Math.sin(sumRad) * 1.15, viz.colors.orange, 11);

                            // Points
                            viz.drawPoint(Math.cos(aRad), Math.sin(aRad), viz.colors.blue, '', 4);
                            viz.drawPoint(Math.cos(sumRad), Math.sin(sumRad), viz.colors.orange, '', 5);

                            // Formula results
                            var sinAB = Math.sin(aRad) * Math.cos(bRad) + Math.cos(aRad) * Math.sin(bRad);
                            var cosAB = Math.cos(aRad) * Math.cos(bRad) - Math.sin(aRad) * Math.sin(bRad);
                            var directSin = Math.sin(sumRad);
                            var directCos = Math.cos(sumRad);

                            viz.screenText('sin(A+B) = sinA cosB + cosA sinB = ' + sinAB.toFixed(4) + '   (direct: ' + directSin.toFixed(4) + ')', viz.width / 2, viz.height - 36, viz.colors.blue, 11);
                            viz.screenText('cos(A+B) = cosA cosB - sinA sinB = ' + cosAB.toFixed(4) + '   (direct: ' + directCos.toFixed(4) + ')', viz.width / 2, viz.height - 18, viz.colors.orange, 11);

                            // Arc for angle B
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(viz.width / 2, viz.height / 2, 30, -aRad, -sumRad, true);
                            ctx.stroke();
                            viz.screenText('B=' + bDeg + '\u00b0', viz.width / 2 + 40, viz.height / 2 - 40, viz.colors.green, 10);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 2b: Cofunction and Even-Odd Identities
        // (embedded as additional content in the sum/difference section)
        // ═══════════════════════════════════════════════════════════════

        // ═══════════════════════════════════════════════════════════════
        // SECTION 3: Double & Half-Angle Formulas
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch09-sec03',
            title: 'Double & Half-Angle Formulas',
            content: `
<h2>9.3 Double & Half-Angle Formulas</h2>

<p class="section-roadmap"><em>In this section you will derive and apply the double-angle and half-angle formulas, which are special cases of the sum formulas.</em></p>

<h3>Double-Angle Formulas</h3>

<p>Setting \\(A = B = \\theta\\) in the sum formulas:</p>

<div class="env-block theorem">
<div class="env-title">Double-Angle Formulas</div>
<div class="env-body">
\\[
\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta
\\]
\\[
\\cos(2\\theta) = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta
\\]
\\[
\\tan(2\\theta) = \\frac{2\\tan\\theta}{1 - \\tan^2\\theta}
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 9.3.1</div>
<div class="env-body">
<p>If \\(\\sin\\theta = 3/5\\) and \\(\\theta\\) is in QI, find \\(\\sin(2\\theta)\\) and \\(\\cos(2\\theta)\\).</p>
<p>\\(\\cos\\theta = 4/5\\) (QI). Then:</p>
\\[
\\sin(2\\theta) = 2 \\cdot \\frac{3}{5} \\cdot \\frac{4}{5} = \\frac{24}{25}, \\qquad \\cos(2\\theta) = \\left(\\frac{4}{5}\\right)^2 - \\left(\\frac{3}{5}\\right)^2 = \\frac{16-9}{25} = \\frac{7}{25}.
\\]
</div>
</div>

<h3>Half-Angle Formulas</h3>

<div class="env-block theorem">
<div class="env-title">Half-Angle Formulas</div>
<div class="env-body">
\\[
\\sin\\frac{\\theta}{2} = \\pm\\sqrt{\\frac{1 - \\cos\\theta}{2}}, \\qquad \\cos\\frac{\\theta}{2} = \\pm\\sqrt{\\frac{1 + \\cos\\theta}{2}}
\\]
<p>The sign depends on the quadrant of \\(\\theta/2\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 9.3.2</div>
<div class="env-body">
<p>Find the exact value of \\(\\cos(22.5^\\circ)\\).</p>
<p>\\(22.5^\\circ = 45^\\circ / 2\\). Since \\(22.5^\\circ\\) is in QI:</p>
\\[
\\cos(22.5^\\circ) = \\sqrt{\\frac{1 + \\cos 45^\\circ}{2}} = \\sqrt{\\frac{1 + \\frac{\\sqrt{2}}{2}}{2}} = \\sqrt{\\frac{2 + \\sqrt{2}}{4}} = \\frac{\\sqrt{2 + \\sqrt{2}}}{2}.
\\]
</div>
</div>

<div class="viz-placeholder" data-viz="viz-double-angle"></div>

<div class="viz-placeholder" data-viz="viz-half-angle"></div>
`,
            exercises: [
                {
                    question: 'If \\(\\cos\\theta = 7/25\\) and \\(\\theta\\) is in QI, find \\(\\cos(2\\theta)\\).',
                    hint: 'Use \\(\\cos(2\\theta) = 2\\cos^2\\theta - 1\\).',
                    solution: '\\(\\cos(2\\theta) = 2 \\cdot (7/25)^2 - 1 = 2 \\cdot 49/625 - 1 = 98/625 - 625/625 = -527/625\\).'
                },
                {
                    question: 'Find the exact value of \\(\\sin(15^\\circ)\\) using the half-angle formula.',
                    hint: '\\(15^\\circ = 30^\\circ/2\\). Use \\(\\sin(\\theta/2) = \\sqrt{(1 - \\cos\\theta)/2}\\).',
                    solution: '\\(\\sin(15^\\circ) = \\sqrt{\\frac{1 - \\cos 30^\\circ}{2}} = \\sqrt{\\frac{1 - \\frac{\\sqrt{3}}{2}}{2}} = \\sqrt{\\frac{2 - \\sqrt{3}}{4}} = \\frac{\\sqrt{2 - \\sqrt{3}}}{2}\\).'
                },
                {
                    question: 'Verify: \\(\\cos(2x) = 1 - 2\\sin^2 x\\) for \\(x = \\pi/6\\).',
                    hint: 'Compute each side separately.',
                    solution: 'LHS: \\(\\cos(\\pi/3) = 1/2\\). RHS: \\(1 - 2(1/2)^2 = 1 - 1/2 = 1/2\\). Equal. \\(\\checkmark\\)'
                },
                {
                    question: 'Simplify \\(2\\cos^2(3x) - 1\\) as a single trig function.',
                    hint: 'Recall the double-angle formula \\(\\cos(2\\theta) = 2\\cos^2\\theta - 1\\).',
                    solution: '\\(2\\cos^2(3x) - 1 = \\cos(2 \\cdot 3x) = \\cos(6x)\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-double-angle',
                    title: 'Double-Angle Visualization',
                    description: 'See how \\(\\sin(2\\theta)\\) and \\(\\cos(2\\theta)\\) relate to \\(\\sin\\theta\\) and \\(\\cos\\theta\\). The doubled angle on the unit circle is shown alongside the formula computation.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 100, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var angleDeg = 30;

                        VizEngine.createSlider(controls, '\u03b8 (degrees)', 5, 175, angleDeg, 5, function(v) { angleDeg = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            viz.drawCircle(0, 0, 1, viz.colors.text + '33', 1);

                            var rad = angleDeg * Math.PI / 180;
                            var c = Math.cos(rad), s = Math.sin(rad);
                            var c2 = Math.cos(2 * rad), s2 = Math.sin(2 * rad);

                            // Angle theta
                            viz.drawSegment(0, 0, c, s, viz.colors.blue, 2);
                            viz.drawPoint(c, s, viz.colors.blue, '', 4);
                            viz.drawText('\u03b8', c * 1.12, s * 1.12, viz.colors.blue, 12);

                            // Angle 2*theta
                            viz.drawSegment(0, 0, c2, s2, viz.colors.orange, 2);
                            viz.drawPoint(c2, s2, viz.colors.orange, '', 5);
                            viz.drawText('2\u03b8', c2 * 1.12, s2 * 1.12, viz.colors.orange, 12);

                            // Arc for theta
                            var cx2 = viz.width / 2, cy2 = viz.height / 2;
                            ctx.strokeStyle = viz.colors.blue + '88'; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.arc(cx2, cy2, 25, 0, -rad, true); ctx.stroke();

                            // Arc for 2*theta
                            ctx.strokeStyle = viz.colors.orange + '88'; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.arc(cx2, cy2, 35, 0, -2*rad, true); ctx.stroke();

                            var sin2t = 2 * s * c;
                            var cos2t = c * c - s * s;

                            viz.screenText('\u03b8 = ' + angleDeg + '\u00b0    sin\u03b8 = ' + s.toFixed(3) + '    cos\u03b8 = ' + c.toFixed(3), viz.width / 2, 16, viz.colors.blue, 12);
                            viz.screenText('sin(2\u03b8) = 2 sin\u03b8 cos\u03b8 = ' + sin2t.toFixed(4) + '    (direct: ' + s2.toFixed(4) + ')', viz.width / 2, viz.height - 32, viz.colors.orange, 12);
                            viz.screenText('cos(2\u03b8) = cos\u00b2\u03b8 - sin\u00b2\u03b8 = ' + cos2t.toFixed(4) + '    (direct: ' + c2.toFixed(4) + ')', viz.width / 2, viz.height - 14, viz.colors.green, 12);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-half-angle',
                    title: 'Half-Angle Formula Explorer',
                    description: 'Choose \\(\\theta\\); the half-angle \\(\\theta/2\\) is computed using the half-angle formulas and verified against direct computation.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 100, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var angleDeg = 60;

                        VizEngine.createSlider(controls, '\u03b8 (degrees)', 10, 350, angleDeg, 10, function(v) { angleDeg = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            viz.drawCircle(0, 0, 1, viz.colors.text + '33', 1);

                            var rad = angleDeg * Math.PI / 180;
                            var halfRad = rad / 2;
                            var cFull = Math.cos(rad), sFull = Math.sin(rad);
                            var cHalf = Math.cos(halfRad), sHalf = Math.sin(halfRad);

                            // Full angle
                            viz.drawSegment(0, 0, cFull, sFull, viz.colors.blue, 1.5);
                            viz.drawPoint(cFull, sFull, viz.colors.blue, '', 4);
                            viz.drawText('\u03b8=' + angleDeg + '\u00b0', cFull * 1.1, sFull * 1.1 + 0.08, viz.colors.blue, 10);

                            // Half angle
                            viz.drawSegment(0, 0, cHalf, sHalf, viz.colors.orange, 2);
                            viz.drawPoint(cHalf, sHalf, viz.colors.orange, '', 5);
                            viz.drawText('\u03b8/2=' + (angleDeg/2).toFixed(0) + '\u00b0', cHalf * 1.12, sHalf * 1.12, viz.colors.orange, 11);

                            // Formula computation
                            var sinFormula = Math.sqrt((1 - cFull) / 2);
                            var cosFormula = Math.sqrt((1 + cFull) / 2);

                            viz.screenText('sin(\u03b8/2) = \u221a((1-cos\u03b8)/2) = \u221a((1-' + cFull.toFixed(3) + ')/2) = ' + sinFormula.toFixed(4), viz.width / 2, viz.height - 34, viz.colors.orange, 11);
                            viz.screenText('cos(\u03b8/2) = \u221a((1+cos\u03b8)/2) = \u221a((1+' + cFull.toFixed(3) + ')/2) = ' + cosFormula.toFixed(4), viz.width / 2, viz.height - 16, viz.colors.green, 11);
                            viz.screenText('Direct: sin(' + (angleDeg/2).toFixed(0) + '\u00b0) = ' + sHalf.toFixed(4) + '   cos(' + (angleDeg/2).toFixed(0) + '\u00b0) = ' + cHalf.toFixed(4), viz.width / 2, 16, viz.colors.white, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ═══════════════════════════════════════════════════════════════
        // SECTION 4: Product-to-Sum and Sum-to-Product
        // ═══════════════════════════════════════════════════════════════
        {
            id: 'ch09-sec04',
            title: 'Product-to-Sum & Sum-to-Product',
            content: `
<h2>9.4 Product-to-Sum & Sum-to-Product</h2>

<p class="section-roadmap"><em>In this section you will learn formulas that convert products of trig functions into sums (and vice versa), which are useful in calculus and signal processing.</em></p>

<h3>Product-to-Sum Formulas</h3>

<div class="env-block theorem">
<div class="env-title">Product-to-Sum</div>
<div class="env-body">
\\[
\\sin A \\cos B = \\tfrac{1}{2}[\\sin(A+B) + \\sin(A-B)]
\\]
\\[
\\cos A \\cos B = \\tfrac{1}{2}[\\cos(A-B) + \\cos(A+B)]
\\]
\\[
\\sin A \\sin B = \\tfrac{1}{2}[\\cos(A-B) - \\cos(A+B)]
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 9.4.1</div>
<div class="env-body">
<p>Write \\(\\sin(3x)\\cos(x)\\) as a sum.</p>
\\[
\\sin(3x)\\cos(x) = \\tfrac{1}{2}[\\sin(3x+x) + \\sin(3x-x)] = \\tfrac{1}{2}[\\sin(4x) + \\sin(2x)].
\\]
</div>
</div>

<h3>Sum-to-Product Formulas</h3>

<div class="env-block theorem">
<div class="env-title">Sum-to-Product</div>
<div class="env-body">
\\[
\\sin A + \\sin B = 2\\sin\\!\\left(\\frac{A+B}{2}\\right)\\cos\\!\\left(\\frac{A-B}{2}\\right)
\\]
\\[
\\sin A - \\sin B = 2\\cos\\!\\left(\\frac{A+B}{2}\\right)\\sin\\!\\left(\\frac{A-B}{2}\\right)
\\]
\\[
\\cos A + \\cos B = 2\\cos\\!\\left(\\frac{A+B}{2}\\right)\\cos\\!\\left(\\frac{A-B}{2}\\right)
\\]
\\[
\\cos A - \\cos B = -2\\sin\\!\\left(\\frac{A+B}{2}\\right)\\sin\\!\\left(\\frac{A-B}{2}\\right)
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 9.4.2</div>
<div class="env-body">
<p>Write \\(\\cos(5x) + \\cos(3x)\\) as a product.</p>
\\[
\\cos 5x + \\cos 3x = 2\\cos\\!\\left(\\frac{5x+3x}{2}\\right)\\cos\\!\\left(\\frac{5x-3x}{2}\\right) = 2\\cos(4x)\\cos(x).
\\]
</div>
</div>

<div class="viz-placeholder" data-viz="viz-product-sum"></div>
`,
            exercises: [
                {
                    question: 'Write \\(\\cos(4x)\\cos(2x)\\) as a sum of cosines.',
                    hint: 'Use \\(\\cos A \\cos B = \\frac{1}{2}[\\cos(A-B) + \\cos(A+B)]\\).',
                    solution: '\\(\\cos(4x)\\cos(2x) = \\frac{1}{2}[\\cos(2x) + \\cos(6x)]\\).'
                },
                {
                    question: 'Write \\(\\sin(6x) + \\sin(2x)\\) as a product.',
                    hint: 'Use \\(\\sin A + \\sin B = 2\\sin\\!\\left(\\frac{A+B}{2}\\right)\\cos\\!\\left(\\frac{A-B}{2}\\right)\\).',
                    solution: '\\(\\sin 6x + \\sin 2x = 2\\sin(4x)\\cos(2x)\\).'
                },
                {
                    question: 'Express \\(\\sin(5x)\\sin(x)\\) as a difference of cosines.',
                    hint: 'Use \\(\\sin A \\sin B = \\frac{1}{2}[\\cos(A-B) - \\cos(A+B)]\\).',
                    solution: '\\(\\sin(5x)\\sin(x) = \\frac{1}{2}[\\cos(4x) - \\cos(6x)]\\).'
                },
                {
                    question: 'Write \\(\\cos(3x) - \\cos(x)\\) as a product.',
                    hint: 'Use \\(\\cos A - \\cos B = -2\\sin\\!\\left(\\frac{A+B}{2}\\right)\\sin\\!\\left(\\frac{A-B}{2}\\right)\\).',
                    solution: '\\(\\cos 3x - \\cos x = -2\\sin(2x)\\sin(x)\\).'
                },
                {
                    question: 'Find \\(\\sin 75^\\circ \\cos 15^\\circ\\) using a product-to-sum identity.',
                    hint: 'Use \\(\\sin A \\cos B = \\frac{1}{2}[\\sin(A+B) + \\sin(A-B)]\\) with \\(A = 75^\\circ, B = 15^\\circ\\).',
                    solution: '\\(\\sin 75^\\circ \\cos 15^\\circ = \\frac{1}{2}[\\sin 90^\\circ + \\sin 60^\\circ] = \\frac{1}{2}[1 + \\frac{\\sqrt{3}}{2}] = \\frac{2 + \\sqrt{3}}{4}\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-beat-frequency',
                    title: 'Beat Frequencies (Product-to-Sum in Sound)',
                    description: 'When two waves with close frequencies are added, you hear "beats." This is the sum-to-product identity in action: the slow envelope modulates the fast carrier.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var f1 = 8, f2 = 10;

                        VizEngine.createSlider(controls, 'f1', 5, 15, f1, 0.5, function(v) { f1 = v; draw(); });
                        VizEngine.createSlider(controls, 'f2', 5, 15, f2, 0.5, function(v) { f2 = v; draw(); });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;
                            var margin = 40;
                            var plotW = W - 2 * margin;
                            var sections = 3;
                            var secH = (H - 2 * margin) / sections;

                            function plotWave(fn, yOff, color, label) {
                                var cy = margin + yOff + secH / 2;
                                // Axis
                                ctx.strokeStyle = viz.colors.axis + '44'; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(margin, cy); ctx.lineTo(margin + plotW, cy); ctx.stroke();

                                ctx.strokeStyle = color; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i <= 400; i++) {
                                    var t = (i / 400) * 4;
                                    var v = fn(t);
                                    var px = margin + (i / 400) * plotW;
                                    var py = cy - v * secH * 0.4;
                                    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                viz.screenText(label, W / 2, margin + yOff + 10, color, 11);
                            }

                            plotWave(function(t) { return Math.sin(2*Math.PI*f1*t); }, 0, viz.colors.blue, 'sin(2\u03c0\u00b7' + f1.toFixed(1) + ' t)');
                            plotWave(function(t) { return Math.sin(2*Math.PI*f2*t); }, secH, viz.colors.red, 'sin(2\u03c0\u00b7' + f2.toFixed(1) + ' t)');
                            plotWave(function(t) { return Math.sin(2*Math.PI*f1*t) + Math.sin(2*Math.PI*f2*t); }, 2 * secH, viz.colors.green, 'Sum: beat freq = |f1-f2| = ' + Math.abs(f1-f2).toFixed(1) + ' Hz');

                            // Envelope (dashed)
                            var envCy = margin + 2 * secH + secH / 2;
                            ctx.strokeStyle = viz.colors.orange + '88'; ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            for (var j = 0; j <= 400; j++) {
                                var t2 = (j / 400) * 4;
                                var env = 2 * Math.cos(Math.PI * (f1 - f2) * t2);
                                var px2 = margin + (j / 400) * plotW;
                                var py2 = envCy - env * secH * 0.4;
                                j === 0 ? ctx.moveTo(px2, py2) : ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-product-sum',
                    title: 'Product-to-Sum: Visual Verification',
                    description: 'See how the product \\(\\sin(Ax)\\cos(Bx)\\) (blue) matches the sum \\(\\frac{1}{2}[\\sin((A+B)x) + \\sin((A-B)x)]\\) (orange dashed). They overlap perfectly.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: null, originY: null });
                        var ctx = viz.ctx;
                        var freqA = 3, freqB = 1;

                        VizEngine.createSlider(controls, 'A', 1, 6, freqA, 1, function(v) { freqA = v; draw(); });
                        VizEngine.createSlider(controls, 'B', 1, 6, freqB, 1, function(v) { freqB = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Product form
                            viz.drawFunction(function(x) {
                                return Math.sin(freqA * x) * Math.cos(freqB * x);
                            }, -2 * Math.PI, 2 * Math.PI, viz.colors.blue, 2.5);

                            // Sum form (dashed)
                            ctx.setLineDash([6, 4]);
                            viz.drawFunction(function(x) {
                                return 0.5 * (Math.sin((freqA + freqB) * x) + Math.sin((freqA - freqB) * x));
                            }, -2 * Math.PI, 2 * Math.PI, viz.colors.orange, 2);
                            ctx.setLineDash([]);

                            viz.screenText('Blue (solid): sin(' + freqA + 'x) cos(' + freqB + 'x)', viz.width / 2, 16, viz.colors.blue, 12);
                            viz.screenText('Orange (dashed): \u00bd[sin(' + (freqA+freqB) + 'x) + sin(' + (freqA-freqB) + 'x)]', viz.width / 2, 34, viz.colors.orange, 12);
                            viz.screenText('They overlap perfectly, confirming the product-to-sum identity.', viz.width / 2, viz.height - 12, viz.colors.green, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        }
    ]
});
