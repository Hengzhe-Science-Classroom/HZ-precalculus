// === Chapter 14: Sequences & Series ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch14',
    number: 14,
    title: 'Sequences & Series',
    subtitle: 'Patterns in numbers: arithmetic and geometric progressions, partial sums, and infinite series',
    sections: [
        // ============================================================
        // Section 1: Arithmetic Sequences
        // ============================================================
        {
            id: 'arithmetic-sequences',
            title: 'Arithmetic Sequences',
            content: `
<h2>Arithmetic Sequences</h2>

<p>An <strong>arithmetic sequence</strong> is a list of numbers where you add the same value each time to get the next term. That constant step is called the <strong>common difference</strong>.</p>

<div class="env-block definition">
<div class="env-label">Definition 14.1 — Arithmetic Sequence</div>
<p>A sequence \\(a_1, a_2, a_3, \\ldots\\) is <strong>arithmetic</strong> if there exists a constant \\(d\\) such that</p>
\\[a_{n+1} = a_n + d \\quad \\text{for all } n \\ge 1.\\]
<p>The constant \\(d = a_{n+1} - a_n\\) is the <strong>common difference</strong>.</p>
</div>

<div class="env-block theorem">
<div class="env-label">Formula 14.1 — nth Term</div>
<p>The \\(n\\)th term of an arithmetic sequence with first term \\(a_1\\) and common difference \\(d\\) is</p>
\\[a_n = a_1 + (n - 1)d.\\]
</div>

<p>This is a linear function of \\(n\\). If you plot the terms of an arithmetic sequence, the points lie on a straight line. The graph of \\(a_n\\) vs. \\(n\\) has slope \\(d\\) and "\\(y\\)-intercept" \\(a_1 - d\\).</p>

<div class="env-block theorem">
<div class="env-label">Property — Arithmetic Mean</div>
<p>In an arithmetic sequence, every term is the <strong>arithmetic mean</strong> (average) of its two neighbors:</p>
\\[a_n = \\frac{a_{n-1} + a_{n+1}}{2}.\\]
<p>This follows directly from \\(a_{n-1} = a_n - d\\) and \\(a_{n+1} = a_n + d\\).</p>
</div>

<div class="env-block theorem">
<div class="env-label">Formula 14.2 — Sum of an Arithmetic Series</div>
<p>The sum of the first \\(n\\) terms is</p>
\\[S_n = \\frac{n}{2}(a_1 + a_n) = \\frac{n}{2}[2a_1 + (n-1)d].\\]
</div>

<p>The idea: pair the first term with the last, the second with the second-to-last. Each pair sums to \\(a_1 + a_n\\), and there are \\(n/2\\) such pairs.</p>

<div class="env-block example">
<div class="env-label">Example 14.1</div>
<p>The sequence \\(3, 7, 11, 15, 19, \\ldots\\) has \\(a_1 = 3\\) and \\(d = 4\\). The 100th term is \\(a_{100} = 3 + 99 \\cdot 4 = 399\\). The sum of the first 100 terms is \\(S_{100} = \\frac{100}{2}(3 + 399) = 20{,}100\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 14.2</div>
<p>Find \\(2 + 5 + 8 + 11 + \\cdots + 302\\).</p>
<p>Here \\(a_1 = 2\\), \\(d = 3\\). Solving \\(302 = 2 + (n-1)(3)\\) gives \\(n = 101\\). Then \\(S_{101} = \\frac{101}{2}(2 + 302) = 15{,}352\\).</p>
</div>

<div class="viz-placeholder" data-viz="arith-seq-viz"></div>
`,
            visualizations: [
                {
                    id: 'arith-seq-viz',
                    title: 'Arithmetic Sequence Visualizer',
                    description: 'Adjust \\(a_1\\) and \\(d\\) to see the terms plotted as a sequence. The dashed line shows the linear trend.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 380,
                            scale: 25, originX: 50, originY: 300
                        });
                        var a1 = 2, d = 3;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var nTerms = 15;
                            var terms = [];
                            for (var n = 1; n <= nTerms; n++) {
                                terms.push(a1 + (n - 1) * d);
                            }
                            var maxVal = Math.max.apply(null, terms.map(function(t) { return Math.abs(t); }));
                            if (maxVal < 1) maxVal = 1;
                            var yScale = (viz.originY - 50) / (maxVal * 1.1);
                            var xStep = (viz.width - 80) / nTerms;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(40, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(40, 10); ctx.lineTo(40, viz.height - 20); ctx.stroke();

                            // Trend line
                            ctx.strokeStyle = viz.colors.orange + '66'; ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            var tx1 = 40 + xStep * 0.5;
                            var ty1 = viz.originY - terms[0] * yScale;
                            var tx2 = 40 + xStep * (nTerms - 0.5);
                            var ty2 = viz.originY - terms[nTerms - 1] * yScale;
                            ctx.moveTo(tx1, ty1);
                            ctx.lineTo(tx2, ty2);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Bars and points
                            for (var n = 0; n < nTerms; n++) {
                                var val = terms[n];
                                var bx = 40 + n * xStep + xStep * 0.5;
                                var by = viz.originY - val * yScale;

                                // Bar
                                var barW = xStep * 0.5;
                                var bh = val * yScale;
                                var barColor = val >= 0 ? viz.colors.blue : viz.colors.red;
                                ctx.fillStyle = barColor + '88';
                                ctx.fillRect(bx - barW / 2, Math.min(viz.originY, by), barW, Math.abs(bh));

                                // Point
                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath(); ctx.arc(bx, by, 4, 0, Math.PI * 2); ctx.fill();

                                // Label
                                ctx.fillStyle = viz.colors.text; ctx.font = '9px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText(n + 1, bx, viz.originY + 5);
                            }

                            // Zero line if needed
                            if (terms[0] * terms[nTerms - 1] < 0) {
                                ctx.strokeStyle = viz.colors.axis + '44'; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(40, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();
                            }

                            // Info
                            var Sn = nTerms / 2 * (2 * a1 + (nTerms - 1) * d);
                            ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('a\u2081 = ' + a1.toFixed(1) + ',  d = ' + d.toFixed(1), 50, 12);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('S\u2081\u2085 = ' + Sn.toFixed(1), 50, 30);
                        }

                        VizEngine.createSlider(controls, 'a\u2081', -5, 10, 2, 0.5, function(v) { a1 = v; draw(); });
                        VizEngine.createSlider(controls, 'd', -4, 6, 3, 0.5, function(v) { d = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'An arithmetic sequence has \\(a_3 = 11\\) and \\(a_7 = 27\\). Find \\(a_1\\), \\(d\\), and \\(a_{20}\\).',
                    hint: 'Use \\(a_7 - a_3 = 4d\\) to find \\(d\\), then back-solve for \\(a_1\\).',
                    solution: '\\(a_7 - a_3 = 4d = 16\\), so \\(d = 4\\). Then \\(a_3 = a_1 + 2(4) = 11\\) gives \\(a_1 = 3\\). Finally \\(a_{20} = 3 + 19(4) = 79\\).'
                },
                {
                    question: 'Find the sum of the first 50 positive odd numbers.',
                    hint: 'The odd numbers form an arithmetic sequence: \\(1, 3, 5, \\ldots\\) with \\(d = 2\\).',
                    solution: '\\(a_{50} = 1 + 49(2) = 99\\). \\(S_{50} = \\frac{50}{2}(1 + 99) = 2500\\). (The sum of the first \\(n\\) odd numbers is always \\(n^2\\).)'
                },
                {
                    question: 'If \\(S_n = 3n^2 + 2n\\) for an arithmetic series, find \\(d\\) and \\(a_1\\).',
                    hint: '\\(a_1 = S_1\\) and \\(a_n = S_n - S_{n-1}\\).',
                    solution: '\\(a_1 = S_1 = 5\\). \\(a_n = (3n^2 + 2n) - (3(n-1)^2 + 2(n-1)) = 6n - 1\\). So \\(d = a_2 - a_1 = 11 - 5 = 6\\).'
                },
                {
                    question: 'The 8th term of an arithmetic sequence is 5 and the 20th term is 53. Find the first term and the common difference.',
                    hint: '\\(a_{20} - a_8 = 12d\\).',
                    solution: '\\(12d = 53 - 5 = 48\\), so \\(d = 4\\). Then \\(a_8 = a_1 + 7(4) = 5\\) gives \\(a_1 = -23\\).'
                }
            ]
        },

        // ============================================================
        // Section 2: Geometric Sequences
        // ============================================================
        {
            id: 'geometric-sequences',
            title: 'Geometric Sequences',
            content: `
<h2>Geometric Sequences</h2>

<p>While arithmetic sequences grow by <em>adding</em>, geometric sequences grow by <em>multiplying</em>. This leads to exponential growth or decay.</p>

<div class="env-block definition">
<div class="env-label">Definition 14.2 — Geometric Sequence</div>
<p>A sequence is <strong>geometric</strong> if there exists a constant \\(r \\neq 0\\) such that</p>
\\[a_{n+1} = a_n \\cdot r \\quad \\text{for all } n \\ge 1.\\]
<p>The constant \\(r = a_{n+1}/a_n\\) is the <strong>common ratio</strong>.</p>
</div>

<div class="env-block theorem">
<div class="env-label">Formula 14.3 — nth Term</div>
\\[a_n = a_1 \\cdot r^{n-1}.\\]
</div>

<div class="env-block theorem">
<div class="env-label">Formula 14.4 — Finite Geometric Sum</div>
<p>For \\(r \\neq 1\\):</p>
\\[S_n = a_1 \\cdot \\frac{1 - r^n}{1 - r}.\\]
</div>

<div class="env-block example">
<div class="env-label">Example 14.3</div>
<p>The sequence \\(5, 15, 45, 135, \\ldots\\) has \\(r = 3\\). The 8th term is \\(a_8 = 5 \\cdot 3^7 = 10{,}935\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 14.4</div>
<p>Find \\(S_6\\) for the sequence \\(2, 6, 18, 54, \\ldots\\)</p>
<p>\\(S_6 = 2 \\cdot \\frac{1 - 3^6}{1 - 3} = 2 \\cdot \\frac{-728}{-2} = 728\\).</p>
</div>

<div class="env-block theorem">
<div class="env-label">Property — Geometric Mean</div>
<p>In a geometric sequence with positive terms, every term is the <strong>geometric mean</strong> of its two neighbors:</p>
\\[a_n = \\sqrt{a_{n-1} \\cdot a_{n+1}}.\\]
<p>This is the multiplicative analogue of the arithmetic mean property.</p>
</div>

<p>Geometric sequences model many real-world phenomena: compound interest (\\(A = P(1 + r)^n\\)), radioactive decay (\\(N = N_0 \\cdot (1/2)^{t/T}\\)), and population growth.</p>

<div class="viz-placeholder" data-viz="geom-seq-viz"></div>
`,
            visualizations: [
                {
                    id: 'geom-seq-viz',
                    title: 'Geometric Sequence: Exponential Growth/Decay',
                    description: 'Adjust \\(a_1\\) and \\(r\\) to see exponential growth (\\(|r| > 1\\)) or decay (\\(|r| < 1\\)). Uses \\(\\texttt{drawSequence}\\) for the points.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 380,
                            scale: 20, originX: 30, originY: 300
                        });
                        var a1 = 2, r = 1.5;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Compute terms for axis scaling
                            var nTerms = 12;
                            var terms = [];
                            for (var n = 1; n <= nTerms; n++) {
                                terms.push(a1 * Math.pow(r, n - 1));
                            }
                            var absMax = Math.max.apply(null, terms.map(function(t) { return Math.abs(t); }));
                            if (absMax < 1) absMax = 1;

                            // Rescale viz for good display
                            var needed = absMax * 1.2;
                            var newScale = (viz.originY - 40) / needed;
                            viz.scale = Math.min(newScale, 30);

                            viz.drawGrid(Math.pow(10, Math.floor(Math.log10(absMax))));
                            viz.drawAxes();

                            // Use drawSequence
                            viz.drawSequence(function(n) { return a1 * Math.pow(r, n - 1); }, nTerms, viz.colors.blue, 5);

                            // Envelope curve
                            viz.drawFunction(function(x) { return a1 * Math.pow(r, x - 1); }, 0.5, nTerms + 0.5, viz.colors.orange + '66', 1.5);

                            // Info
                            var Sn = Math.abs(r - 1) < 0.001 ? a1 * nTerms : a1 * (1 - Math.pow(r, nTerms)) / (1 - r);
                            viz.screenText('a\u2081 = ' + a1.toFixed(1) + ',  r = ' + r.toFixed(2), 50, 12, viz.colors.white, 13, 'left', 'top');
                            viz.screenText('S\u2081\u2082 = ' + (Math.abs(Sn) > 9999 ? Sn.toExponential(2) : Sn.toFixed(2)), 50, 30, viz.colors.teal, 12, 'left', 'top');
                        }

                        VizEngine.createSlider(controls, 'a\u2081', 0.5, 5, 2, 0.5, function(v) { a1 = v; draw(); });
                        VizEngine.createSlider(controls, 'r', -2, 3, 1.5, 0.1, function(v) { r = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A geometric sequence has \\(a_2 = 12\\) and \\(a_5 = 324\\). Find \\(r\\) and \\(a_1\\).',
                    hint: '\\(a_5 = a_2 \\cdot r^3\\).',
                    solution: '\\(r^3 = 324/12 = 27\\), so \\(r = 3\\). Then \\(a_2 = a_1 \\cdot 3 = 12\\) gives \\(a_1 = 4\\).'
                },
                {
                    question: 'Find \\(1 + 2 + 4 + 8 + \\cdots + 2^{10}\\).',
                    hint: 'Geometric series with \\(a_1 = 1\\), \\(r = 2\\), and 11 terms.',
                    solution: '\\(S_{11} = 1 \\cdot \\frac{1 - 2^{11}}{1 - 2} = \\frac{-2047}{-1} = 2047\\).'
                },
                {
                    question: 'A ball bounces to \\(\\frac{3}{5}\\) of its previous height. Dropped from 10 m, what is the total distance traveled after 5 bounces (up and down)?',
                    hint: 'Initial drop: 10 m. Each bounce has an up and a down trip.',
                    solution: 'Bounce heights: \\(6, 3.6, 2.16, 1.296, 0.7776\\). Total = \\(10 + 2(6 + 3.6 + 2.16 + 1.296 + 0.7776) = 10 + 2(13.8336) \\approx 37.67\\) m.'
                },
                {
                    question: 'If the sum of the first 3 terms of a geometric series is 21 and the common ratio is 2, find \\(a_1\\).',
                    hint: '\\(S_3 = a_1(1 + 2 + 4) = 7a_1 = 21\\).',
                    solution: '\\(S_3 = a_1 \\cdot \\frac{1 - 8}{1 - 2} = 7a_1 = 21\\), so \\(a_1 = 3\\).'
                }
            ]
        },

        // ============================================================
        // Section 3: Partial Sums
        // ============================================================
        {
            id: 'partial-sums',
            title: 'Partial Sums & Sigma Notation',
            content: `
<h2>Partial Sums & Sigma Notation</h2>

<p><strong>Sigma notation</strong> provides a compact way to write sums.</p>

<div class="env-block definition">
<div class="env-label">Definition 14.3 — Sigma Notation</div>
\\[\\sum_{k=m}^{n} a_k = a_m + a_{m+1} + \\cdots + a_n.\\]
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 14.1 — Useful Summation Formulas</div>
<ol>
<li>\\(\\displaystyle\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}\\)</li>
<li>\\(\\displaystyle\\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}\\)</li>
<li>\\(\\displaystyle\\sum_{k=1}^{n} k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2\\)</li>
</ol>
</div>

<div class="env-block definition">
<div class="env-label">Definition 14.4 — Partial Sum</div>
<p>The <strong>\\(N\\)th partial sum</strong> of a sequence \\((a_n)\\) is \\(S_N = \\sum_{k=1}^{N} a_k\\). The sequence of partial sums \\((S_1, S_2, S_3, \\ldots)\\) tells us how the total accumulates.</p>
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 14.1b — Properties of Summation</div>
<ol>
<li>\\(\\displaystyle\\sum_{k=m}^{n} c \\cdot a_k = c \\sum_{k=m}^{n} a_k\\) (constant multiple)</li>
<li>\\(\\displaystyle\\sum_{k=m}^{n}(a_k \\pm b_k) = \\sum_{k=m}^{n} a_k \\pm \\sum_{k=m}^{n} b_k\\) (splitting sums)</li>
<li>\\(\\displaystyle\\sum_{k=m}^{n} c = c \\cdot (n - m + 1)\\) (summing a constant)</li>
</ol>
</div>

<div class="env-block definition">
<div class="env-label">Definition 14.5 — Telescoping Sum</div>
<p>A sum \\(\\sum_{k=1}^{n}(b_k - b_{k+1})\\) telescopes: most terms cancel, leaving \\(b_1 - b_{n+1}\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 14.5</div>
<p>\\(\\displaystyle\\sum_{k=1}^{100} \\frac{1}{k(k+1)} = \\sum_{k=1}^{100}\\left(\\frac{1}{k} - \\frac{1}{k+1}\\right) = 1 - \\frac{1}{101} = \\frac{100}{101}\\).</p>
</div>

<p>Telescoping sums rely on <strong>partial fractions</strong>: expressing a complicated fraction as a difference of simpler ones so that cancellation occurs.</p>

<div class="viz-placeholder" data-viz="partial-sum-viz"></div>
<div class="viz-placeholder" data-viz="sigma-builder-viz"></div>
`,
            visualizations: [
                {
                    id: 'partial-sum-viz',
                    title: 'Partial Sums Visualizer',
                    description: 'Choose a sequence formula and watch the partial sums accumulate. Both individual terms and running totals are shown.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 380,
                            scale: 20, originX: 55, originY: 310
                        });
                        var nTerms = 10;
                        var formulaChoice = 0;
                        var formulas = [
                            { name: 'k', fn: function(k) { return k; }, label: '\u03A3 k' },
                            { name: 'k\u00B2', fn: function(k) { return k * k; }, label: '\u03A3 k\u00B2' },
                            { name: '1/k', fn: function(k) { return 1 / k; }, label: '\u03A3 1/k' },
                            { name: '(-1)^k/k', fn: function(k) { return Math.pow(-1, k + 1) / k; }, label: '\u03A3 (-1)^(k+1)/k' }
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var f = formulas[formulaChoice];
                            var terms = [], partials = [], running = 0;
                            for (var k = 1; k <= nTerms; k++) {
                                var val = f.fn(k);
                                terms.push(val);
                                running += val;
                                partials.push(running);
                            }

                            var allVals = terms.concat(partials).concat([0]);
                            var absMax = Math.max.apply(null, allVals.map(function(v) { return Math.abs(v); }));
                            if (absMax < 0.5) absMax = 1;
                            var yScale = (viz.originY - 60) / (absMax * 1.2);
                            var colW = (viz.width - 70) / nTerms;

                            // Axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(55, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();

                            for (var i = 0; i < nTerms; i++) {
                                var barW = (colW - 10) / 2;
                                var bx = 55 + i * colW + 5;

                                // Term bar
                                var val = terms[i];
                                var bh = val * yScale;
                                var by = viz.originY - Math.max(bh, 0);
                                var tColor = val >= 0 ? viz.colors.blue : viz.colors.red;
                                ctx.fillStyle = tColor + '88';
                                ctx.fillRect(bx, by, barW, Math.abs(bh));

                                // Partial sum bar
                                var sVal = partials[i];
                                var sh = sVal * yScale;
                                var sby = viz.originY - Math.max(sh, 0);
                                var sColor = sVal >= 0 ? viz.colors.teal : viz.colors.orange;
                                ctx.fillStyle = sColor + '88';
                                ctx.fillRect(bx + barW + 2, sby, barW, Math.abs(sh));

                                // n label
                                ctx.fillStyle = viz.colors.text; ctx.font = '9px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText(i + 1, bx + colW / 2 - 2, viz.originY + 4);
                            }

                            // Connect partials
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i < nTerms; i++) {
                                var px = 55 + i * colW + 5 + (colW - 10) * 0.75;
                                var py = viz.originY - partials[i] * yScale;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Legend
                            ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText(f.label + ',  N = ' + nTerms, 60, 10);
                            ctx.fillStyle = viz.colors.blue; ctx.fillText('Term', 60, 30);
                            ctx.fillStyle = viz.colors.teal; ctx.fillText('Partial sum', 120, 30);
                            ctx.fillStyle = viz.colors.green; ctx.fillText('S_N = ' + partials[nTerms - 1].toFixed(4), 280, 10);
                        }

                        VizEngine.createSlider(controls, 'N (terms)', 1, 20, 10, 1, function(v) { nTerms = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'Formula', 0, 3, 0, 1, function(v) { formulaChoice = Math.round(v); draw(); });
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'sigma-builder-viz',
                    title: 'Gauss Pairing: Sum of 1 to N',
                    description: 'Visualize the famous trick: pair \\(k\\) with \\(N+1-k\\). Each pair sums to \\(N+1\\), and there are \\(N/2\\) pairs.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 340,
                            scale: 20, originX: 40, originY: 280
                        });
                        var N = 10;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var barW = (viz.width - 60) / N;
                            var yScale = (viz.originY - 50) / (N + 1);

                            // Axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(30, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();

                            for (var k = 1; k <= N; k++) {
                                var bx = 30 + (k - 1) * barW + 3;
                                var bw = barW - 6;
                                var h1 = k * yScale;
                                var h2 = (N + 1 - k) * yScale;

                                // Bottom bar (k)
                                ctx.fillStyle = viz.colors.blue + 'aa';
                                ctx.fillRect(bx, viz.originY - h1, bw, h1);

                                // Top bar (N+1-k)
                                ctx.fillStyle = viz.colors.orange + 'aa';
                                ctx.fillRect(bx, viz.originY - h1 - h2, bw, h2);

                                // k label
                                ctx.fillStyle = viz.colors.text; ctx.font = '9px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText(k, bx + bw / 2, viz.originY + 3);
                            }

                            // Total height line
                            var totalH = (N + 1) * yScale;
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(30, viz.originY - totalH);
                            ctx.lineTo(viz.width, viz.originY - totalH);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Info
                            var sum = N * (N + 1) / 2;
                            ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('N = ' + N + ':  each pair sums to ' + (N + 1), 40, 10);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('S = N(N+1)/2 = ' + sum, 40, 30);
                        }

                        VizEngine.createSlider(controls, 'N', 2, 20, 10, 1, function(v) { N = Math.round(v); draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Evaluate \\(\\displaystyle\\sum_{k=1}^{5} (2k^2 - 1)\\).',
                    hint: 'Substitute \\(k = 1, 2, 3, 4, 5\\) and add.',
                    solution: '\\((2-1) + (8-1) + (18-1) + (32-1) + (50-1) = 1 + 7 + 17 + 31 + 49 = 105\\).'
                },
                {
                    question: 'Use the formula \\(\\sum_{k=1}^n k = \\frac{n(n+1)}{2}\\) to find \\(\\sum_{k=1}^{100}(3k+2)\\).',
                    hint: 'Split: \\(3\\sum k + \\sum 2\\).',
                    solution: '\\(3 \\cdot \\frac{100 \\cdot 101}{2} + 2(100) = 15{,}150 + 200 = 15{,}350\\).'
                },
                {
                    question: 'Evaluate the telescoping sum \\(\\sum_{k=1}^{50}\\left(\\frac{1}{k} - \\frac{1}{k+1}\\right)\\).',
                    hint: 'Most terms cancel. What survives?',
                    solution: '\\(1 - \\frac{1}{51} = \\frac{50}{51}\\).'
                },
                {
                    question: 'Express \\(1 \\cdot 2 + 2 \\cdot 3 + 3 \\cdot 4 + \\cdots + n(n+1)\\) in sigma notation and find a closed form.',
                    hint: '\\(k(k+1) = k^2 + k\\). Use the formulas for \\(\\sum k^2\\) and \\(\\sum k\\).',
                    solution: '\\(\\sum_{k=1}^n k(k+1) = \\sum k^2 + \\sum k = \\frac{n(n+1)(2n+1)}{6} + \\frac{n(n+1)}{2} = \\frac{n(n+1)(n+2)}{3}\\).'
                }
            ]
        },

        // ============================================================
        // Section 4: Infinite Geometric Series
        // ============================================================
        {
            id: 'infinite-geometric-series',
            title: 'Infinite Geometric Series',
            content: `
<h2>Infinite Geometric Series</h2>

<p>Can we add infinitely many numbers and get a finite result? For geometric series with \\(|r| < 1\\), the answer is yes.</p>

<div class="env-block theorem">
<div class="env-label">Theorem 14.2 — Infinite Geometric Series</div>
<p>The series \\(\\sum_{n=1}^{\\infty} a_1 r^{n-1}\\) converges if and only if \\(|r| < 1\\), and</p>
\\[\\sum_{n=1}^{\\infty} a_1 r^{n-1} = \\frac{a_1}{1 - r}.\\]
<p>If \\(|r| \\ge 1\\), the series diverges.</p>
</div>

<div class="env-block example">
<div class="env-label">Example 14.6</div>
<p>\\(\\sum_{n=0}^{\\infty} \\frac{1}{2^n} = \\frac{1}{1 - 1/2} = 2\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 14.7</div>
<p>Express \\(0.\\overline{36} = 0.363636\\ldots\\) as a fraction.</p>
<p>\\(0.\\overline{36} = \\frac{36}{100} + \\frac{36}{10000} + \\cdots = \\frac{36/100}{1 - 1/100} = \\frac{36}{99} = \\frac{4}{11}\\).</p>
</div>

<h3>Why Does It Converge?</h3>

<p>Intuitively, when \\(|r| < 1\\), each successive term is smaller than the previous by a factor of \\(|r|\\). The terms shrink toward zero fast enough that the total remains bounded. For \\(r = 1/2\\):</p>
\\[1 + \\tfrac{1}{2} + \\tfrac{1}{4} + \\tfrac{1}{8} + \\cdots\\]
<p>Each term fills half the remaining gap to 2, so the sum approaches 2 but never exceeds it.</p>

<p>When \\(|r| \\ge 1\\), the terms do not shrink. With \\(r = 1\\), the partial sums grow without bound; with \\(r = -1\\), they oscillate forever between two values.</p>

<div class="env-block example">
<div class="env-label">Example 14.8 — Application: Drug Dosing</div>
<p>A patient takes 100 mg of a drug every day, and each day the body eliminates 40% of the drug present. After many days, the steady-state amount just before each dose is</p>
\\[\\text{Residual} = 100(0.6) + 100(0.6)^2 + \\cdots = \\frac{100(0.6)}{1 - 0.6} = 150 \\text{ mg}.\\]
<p>Total just after taking the dose: \\(100 + 150 = 250\\) mg.</p>
</div>

<div class="viz-placeholder" data-viz="infinite-series-viz"></div>
`,
            visualizations: [
                {
                    id: 'infinite-series-viz',
                    title: 'Convergence of Infinite Geometric Series',
                    description: 'Watch partial sums approach the limit \\(\\frac{a_1}{1-r}\\) when \\(|r| < 1\\). The epsilon band shows how close \\(S_N\\) gets to the limit.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 20, originX: 55, originY: 330
                        });
                        var a1 = 1, r = 0.5;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var maxN = 25;
                            var sums = [], s = 0;
                            for (var n = 1; n <= maxN; n++) {
                                s += a1 * Math.pow(r, n - 1);
                                sums.push(s);
                            }
                            var converges = Math.abs(r) < 1;
                            var limit = converges ? a1 / (1 - r) : null;

                            var yVals = sums.slice();
                            if (limit !== null) yVals.push(limit);
                            yVals.push(0);
                            var yMin = Math.min.apply(null, yVals);
                            var yMax = Math.max.apply(null, yVals);
                            var yRange = yMax - yMin || 1;
                            var plotH = viz.originY - 60;
                            var yScale = plotH / (yRange * 1.2);
                            var yOff = viz.originY;
                            var yBase = yMin - yRange * 0.1;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= maxN; gx += 5) {
                                var sx = 55 + gx * (viz.width - 70) / maxN;
                                ctx.beginPath(); ctx.moveTo(sx, 30); ctx.lineTo(sx, viz.height - 20); ctx.stroke();
                            }

                            // Axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(55, yOff); ctx.lineTo(viz.width, yOff); ctx.stroke();

                            // Epsilon band around limit
                            if (converges && limit !== null) {
                                var eps = Math.abs(limit) * 0.05;
                                var bandTop = yOff - (limit + eps - yBase) * yScale;
                                var bandBot = yOff - (limit - eps - yBase) * yScale;
                                ctx.fillStyle = viz.colors.green + '18';
                                ctx.fillRect(55, bandTop, viz.width - 55, bandBot - bandTop);

                                // Limit line
                                var limY = yOff - (limit - yBase) * yScale;
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath(); ctx.moveTo(55, limY); ctx.lineTo(viz.width, limY); ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = viz.colors.orange; ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
                                ctx.fillText('L = ' + limit.toFixed(4), viz.width - 10, limY - 4);
                            }

                            // Plot partial sums
                            var prev = null;
                            for (var n = 0; n < maxN; n++) {
                                var px = 55 + (n + 1) * (viz.width - 70) / maxN;
                                var py = yOff - (sums[n] - yBase) * yScale;
                                py = Math.max(25, Math.min(viz.height - 25, py));

                                if (prev) {
                                    ctx.strokeStyle = viz.colors.blue + '55'; ctx.lineWidth = 1;
                                    ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(px, py); ctx.stroke();
                                }
                                ctx.fillStyle = converges ? viz.colors.blue : viz.colors.red;
                                ctx.beginPath(); ctx.arc(px, py, 3.5, 0, Math.PI * 2); ctx.fill();
                                prev = [px, py];
                            }

                            // n-axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var lx = 5; lx <= maxN; lx += 5) {
                                ctx.fillText(lx, 55 + lx * (viz.width - 70) / maxN, yOff + 4);
                            }

                            // Info
                            ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('a\u2081 = ' + a1.toFixed(1) + ',  r = ' + r.toFixed(2), 60, 10);
                            ctx.fillStyle = converges ? viz.colors.green : viz.colors.red;
                            ctx.fillText(converges ? 'CONVERGES' : 'DIVERGES', 60, 30);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('S\u2082\u2085 = ' + sums[maxN - 1].toFixed(6), 200, 30);
                        }

                        VizEngine.createSlider(controls, 'a\u2081', 0.5, 5, 1, 0.5, function(v) { a1 = v; draw(); });
                        VizEngine.createSlider(controls, 'r', -1.2, 1.2, 0.5, 0.05, function(v) { r = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Does \\(\\sum_{n=1}^{\\infty} 3 \\cdot (2/5)^{n-1}\\) converge? If so, find its sum.',
                    hint: 'Check if \\(|r| < 1\\).',
                    solution: '\\(|r| = 2/5 < 1\\), so it converges. \\(S = \\frac{3}{1 - 2/5} = \\frac{3}{3/5} = 5\\).'
                },
                {
                    question: 'Express \\(0.\\overline{7} = 0.7777\\ldots\\) as a fraction.',
                    hint: 'Write it as \\(\\frac{7}{10} + \\frac{7}{100} + \\cdots\\).',
                    solution: 'Geometric series with \\(a_1 = 7/10\\), \\(r = 1/10\\). \\(S = \\frac{7/10}{9/10} = \\frac{7}{9}\\).'
                },
                {
                    question: 'A ball dropped from height \\(h\\) bounces to \\(3/4\\) of its previous height, forever. Show the total distance is \\(7h\\).',
                    hint: 'Total = \\(h + 2\\sum_{n=1}^\\infty h(3/4)^n\\).',
                    solution: 'Bounce heights form a geometric series: \\(\\sum_{n=1}^\\infty \\frac{3h}{4} \\cdot (3/4)^{n-1} = \\frac{3h/4}{1/4} = 3h\\). Total = \\(h + 2(3h) = 7h\\).'
                },
                {
                    question: 'For what values of \\(x\\) does \\(\\sum_{n=0}^\\infty (2x)^n\\) converge? Find the sum.',
                    hint: 'This is a geometric series with \\(r = 2x\\). Need \\(|2x| < 1\\).',
                    solution: 'Converges when \\(|x| < 1/2\\). Sum = \\(\\frac{1}{1 - 2x}\\).'
                }
            ]
        }
    ]
});
