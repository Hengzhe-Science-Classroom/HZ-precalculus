// === Chapter 5: Logarithmic Functions ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch05',
    number: 5,
    title: 'Logarithmic Functions',
    subtitle: 'Log definition and properties, change of base, log graphs, and the natural logarithm',
    sections: [

        // ============================================================
        // SECTION 1: Log Definition & Properties
        // ============================================================
        {
            id: 'ch05-sec01',
            title: 'Log Definition & Properties',
            content: `
<h2>Logarithm Definition & Properties</h2>

<div class="env-block intuition">
<div class="env-title">Logarithm = "What Exponent?"</div>
<div class="env-body"><p>A logarithm answers the question: <strong>"What power do I raise the base to in order to get this number?"</strong> If \\(2^3 = 8\\), then \\(\\log_2 8 = 3\\). The logarithm is the inverse of exponentiation, just as subtraction is the inverse of addition and division is the inverse of multiplication.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition (Logarithm)</div>
<div class="env-body"><p>For \\(b > 0\\), \\(b \\neq 1\\), and \\(x > 0\\):
\\[\\log_b x = y \\quad \\Longleftrightarrow \\quad b^y = x\\]
We read \\(\\log_b x\\) as "log base \\(b\\) of \\(x\\)." The number \\(y\\) is the exponent to which \\(b\\) must be raised to produce \\(x\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example (Converting Between Forms)</div>
<div class="env-body">
<table style="width:100%;border-collapse:collapse;">
<tr style="background:#1a1a40;">
<th style="padding:6px;border:1px solid #30363d;">Exponential Form</th>
<th style="padding:6px;border:1px solid #30363d;">Logarithmic Form</th>
</tr>
<tr><td style="padding:6px;border:1px solid #30363d;">\\(2^5 = 32\\)</td><td style="padding:6px;border:1px solid #30363d;">\\(\\log_2 32 = 5\\)</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">\\(10^3 = 1000\\)</td><td style="padding:6px;border:1px solid #30363d;">\\(\\log_{10} 1000 = 3\\)</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">\\(5^{-1} = 0.2\\)</td><td style="padding:6px;border:1px solid #30363d;">\\(\\log_5 0.2 = -1\\)</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">\\(b^0 = 1\\)</td><td style="padding:6px;border:1px solid #30363d;">\\(\\log_b 1 = 0\\) (always)</td></tr>
</table></div>
</div>

<h3>Properties of Logarithms</h3>

<div class="env-block theorem">
<div class="env-title">Logarithm Laws</div>
<div class="env-body"><p>For \\(b > 0, b \\neq 1\\), and \\(M, N > 0\\):</p>
<ol>
<li><strong>Product rule:</strong> \\(\\log_b(MN) = \\log_b M + \\log_b N\\)</li>
<li><strong>Quotient rule:</strong> \\(\\log_b\\!\\left(\\frac{M}{N}\\right) = \\log_b M - \\log_b N\\)</li>
<li><strong>Power rule:</strong> \\(\\log_b(M^p) = p \\cdot \\log_b M\\)</li>
<li><strong>Identity:</strong> \\(\\log_b b = 1\\) and \\(\\log_b 1 = 0\\)</li>
<li><strong>Inverse:</strong> \\(b^{\\log_b x} = x\\) and \\(\\log_b(b^x) = x\\)</li>
</ol></div>
</div>

<div class="env-block warning">
<div class="env-title">Common Mistakes</div>
<div class="env-body"><p>There is no rule for \\(\\log_b(M + N)\\)! It does NOT equal \\(\\log_b M + \\log_b N\\). Also, \\(\\frac{\\log M}{\\log N} \\neq \\log(M - N)\\). These are very common errors; stay alert!</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example (Expanding a Logarithm)</div>
<div class="env-body"><p>Expand \\(\\log_2\\!\\left(\\frac{8x^3}{y}\\right)\\).</p>
<p><strong>Solution.</strong> \\(= \\log_2 8 + \\log_2 x^3 - \\log_2 y = 3 + 3\\log_2 x - \\log_2 y\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example (Condensing Logarithms)</div>
<div class="env-body"><p>Write as a single log: \\(\\frac{1}{2}\\log_3 x - 2\\log_3 y + \\log_3 z\\).</p>
<p><strong>Solution.</strong> \\(= \\log_3 x^{1/2} - \\log_3 y^2 + \\log_3 z = \\log_3\\!\\left(\\frac{z\\sqrt{x}}{y^2}\\right)\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-log-definition"></div>
`,
            visualizations: [
                {
                    id: 'viz-log-definition',
                    title: 'Logarithm as Inverse of Exponentiation',
                    description: 'Drag the point on the exponential curve to see the corresponding logarithm value. The exponential and log are reflections across y = x.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35, height: 380 });
                        var pt = viz.addDraggable('p', 2, 0, viz.colors.blue, 10);
                        var base = 2;

                        VizEngine.createSlider(controls, 'base b', 1.5, 5, base, 0.5, function(v) { base = v; });

                        function draw() {
                            pt.y = 0;
                            pt.x = Math.max(-3, Math.min(4, pt.x));
                            var x = pt.x;

                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // y = x line
                            viz.drawLine(0, 0, 1, 1, viz.colors.text + '33', 1, true);

                            // Draw b^x
                            viz.drawFunction(function(t) { return Math.pow(base, t); }, -4, 4, viz.colors.blue, 2.5);

                            // Draw log_b(x)
                            viz.drawFunction(function(t) { return t > 0 ? Math.log(t) / Math.log(base) : NaN; }, 0.01, 8, viz.colors.orange, 2.5);

                            // Point on exponential
                            var expY = Math.pow(base, x);
                            if (expY < 10) {
                                viz.drawPoint(x, expY, viz.colors.blue, '', 6);
                                // Corresponding point on log
                                viz.drawPoint(expY, x, viz.colors.orange, '', 6);
                                // Connection
                                viz.drawSegment(x, expY, expY, x, viz.colors.yellow + '55', 1, true);
                            }

                            // Info panel
                            ctx.fillStyle = viz.colors.bg + 'dd';
                            ctx.fillRect(10, 5, 280, 75);
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.strokeRect(10, 5, 280, 75);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('base b = ' + base.toFixed(1), 20, 25);

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Exponential: ' + base.toFixed(1) + '^(' + x.toFixed(2) + ') = ' + expY.toFixed(3), 20, 45);
                            ctx.fillStyle = viz.colors.orange;
                            if (expY > 0) {
                                ctx.fillText('Logarithm: log_' + base.toFixed(1) + '(' + expY.toFixed(3) + ') = ' + x.toFixed(2), 20, 65);
                            }

                            // Legend
                            ctx.textAlign = 'right';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('b^x', viz.width - 15, viz.height - 30);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('log_b(x)', viz.width - 15, viz.height - 15);
                        }

                        pt.onDrag = function(wx) { pt.x = Math.max(-3, Math.min(4, wx)); pt.y = 0; };
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Evaluate without a calculator: (a) \\(\\log_2 64\\), (b) \\(\\log_3 \\frac{1}{9}\\), (c) \\(\\log_{10} 0.01\\).',
                    hint: 'Ask: "\\(b\\) raised to what power gives this number?"',
                    solution: '(a) \\(2^6 = 64\\), so \\(\\log_2 64 = 6\\). (b) \\(3^{-2} = 1/9\\), so \\(\\log_3(1/9) = -2\\). (c) \\(10^{-2} = 0.01\\), so \\(\\log_{10} 0.01 = -2\\).'
                },
                {
                    question: 'Use log laws to expand \\(\\log_b\\!\\left(\\frac{x^3 \\sqrt{y}}{z^2}\\right)\\).',
                    hint: 'Apply quotient, product, and power rules in sequence.',
                    solution: '\\(= \\log_b(x^3) + \\log_b(\\sqrt{y}) - \\log_b(z^2) = 3\\log_b x + \\frac{1}{2}\\log_b y - 2\\log_b z\\).'
                },
                {
                    question: 'Condense into a single logarithm: \\(2\\log_5 x - \\log_5(x+1) + 3\\log_5 y\\).',
                    hint: 'Power rule first (move coefficients into exponents), then product/quotient rules.',
                    solution: '\\(= \\log_5 x^2 - \\log_5(x+1) + \\log_5 y^3 = \\log_5\\!\\left(\\frac{x^2 y^3}{x+1}\\right)\\).'
                },
                {
                    question: 'True or false: \\(\\log_2(8 + 8) = \\log_2 8 + \\log_2 8\\).',
                    hint: 'Compute each side. The left is \\(\\log_2 16\\), the right is \\(3 + 3\\).',
                    solution: 'False. Left: \\(\\log_2 16 = 4\\). Right: \\(3 + 3 = 6\\). \\(4 \\neq 6\\). There is no log rule for \\(\\log(a+b)\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Change of Base
        // ============================================================
        {
            id: 'ch05-sec02',
            title: 'Change of Base',
            content: `
<h2>Change of Base</h2>

<div class="env-block intuition">
<div class="env-title">Any Base You Want</div>
<div class="env-body"><p>Calculators typically have two log buttons: \\(\\log\\) (base 10) and \\(\\ln\\) (base \\(e\\)). But what if you need \\(\\log_3 17\\) or \\(\\log_7 50\\)? The <strong>change of base formula</strong> lets you convert any logarithm to a base your calculator understands.</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Change of Base Formula</div>
<div class="env-body"><p>For any valid bases \\(a\\) and \\(b\\):
\\[\\log_b x = \\frac{\\log_a x}{\\log_a b} = \\frac{\\ln x}{\\ln b} = \\frac{\\log x}{\\log b}\\]</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Evaluate \\(\\log_3 20\\) using a calculator.</p>
<p><strong>Solution.</strong> \\(\\log_3 20 = \\frac{\\ln 20}{\\ln 3} = \\frac{2.9957}{1.0986} \\approx 2.727\\).</p>
<p>Check: \\(3^{2.727} \\approx 20\\). \\(\\checkmark\\)</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Why It Works</div>
<div class="env-body"><p>Let \\(y = \\log_b x\\). Then \\(b^y = x\\). Taking \\(\\log_a\\) of both sides: \\(y \\cdot \\log_a b = \\log_a x\\), so \\(y = \\frac{\\log_a x}{\\log_a b}\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example (Application)</div>
<div class="env-body"><p>How many times must you fold a piece of paper to get at least 1000 layers?</p>
<p><strong>Solution.</strong> Each fold doubles the layers: after \\(n\\) folds, you have \\(2^n\\) layers. We need \\(2^n \\geq 1000\\).</p>
<p>\\(n \\geq \\log_2 1000 = \\frac{\\ln 1000}{\\ln 2} = \\frac{6.908}{0.693} \\approx 9.97\\). So you need at least <strong>10 folds</strong>.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-change-base"></div>
`,
            visualizations: [
                {
                    id: 'viz-change-base',
                    title: 'Change of Base Calculator',
                    description: 'Enter a base and argument. See the log computed via change of base using both ln and log10.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 320 });
                        var base = 3, arg = 20;

                        VizEngine.createSlider(controls, 'base b', 2, 10, base, 1, function(v) { base = Math.round(v); });
                        VizEngine.createSlider(controls, 'argument x', 0.5, 100, arg, 0.5, function(v) { arg = v; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            if (arg <= 0) arg = 0.5;

                            var logBX = Math.log(arg) / Math.log(base);
                            var lnX = Math.log(arg);
                            var lnB = Math.log(base);
                            var log10X = Math.log10(arg);
                            var log10B = Math.log10(base);

                            // Display panel
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, 0, W, H);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 20px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('log_' + base + '(' + arg.toFixed(1) + ') = ' + logBX.toFixed(5), W / 2, 40);

                            // Method 1: via ln
                            ctx.font = '15px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Via ln: ln(' + arg.toFixed(1) + ') / ln(' + base + ')', W / 2, 80);
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('= ' + lnX.toFixed(5) + ' / ' + lnB.toFixed(5) + ' = ' + (lnX / lnB).toFixed(5), W / 2, 100);

                            // Method 2: via log10
                            ctx.font = '15px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Via log10: log(' + arg.toFixed(1) + ') / log(' + base + ')', W / 2, 140);
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('= ' + log10X.toFixed(5) + ' / ' + log10B.toFixed(5) + ' = ' + (log10X / log10B).toFixed(5), W / 2, 160);

                            // Verification
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.green;
                            var verify = Math.pow(base, logBX);
                            ctx.fillText('Check: ' + base + '^(' + logBX.toFixed(4) + ') = ' + verify.toFixed(4) + (Math.abs(verify - arg) < 0.01 ? '  \u2713' : ''), W / 2, 200);

                            // Visual: show on a number line where log_b(x) falls among integers
                            var ly = H - 50;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(40, ly); ctx.lineTo(W - 40, ly); ctx.stroke();

                            var minPow = Math.floor(logBX) - 1;
                            var maxPow = Math.ceil(logBX) + 1;
                            var powRange = maxPow - minPow;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var p = minPow; p <= maxPow; p++) {
                                var px = 40 + (p - minPow) / powRange * (W - 80);
                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(px, ly - 5); ctx.lineTo(px, ly + 5); ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(p + ' (' + base + '^' + p + '=' + Math.pow(base, p).toFixed(0) + ')', px, ly + 18);
                            }

                            // Mark log_b(x)
                            var logPx = 40 + (logBX - minPow) / powRange * (W - 80);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.beginPath(); ctx.arc(logPx, ly, 7, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('log_' + base + '(' + arg.toFixed(1) + ')', logPx, ly - 15);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Evaluate \\(\\log_5 40\\) using the change of base formula. Round to 3 decimal places.',
                    hint: '\\(\\log_5 40 = \\frac{\\ln 40}{\\ln 5}\\).',
                    solution: '\\(\\log_5 40 = \\frac{\\ln 40}{\\ln 5} = \\frac{3.6889}{1.6094} \\approx 2.292\\).'
                },
                {
                    question: 'Show that \\(\\log_a b \\cdot \\log_b a = 1\\).',
                    hint: 'Use change of base on one of the factors.',
                    solution: '\\(\\log_a b = \\frac{\\ln b}{\\ln a}\\) and \\(\\log_b a = \\frac{\\ln a}{\\ln b}\\). Their product is \\(\\frac{\\ln b}{\\ln a} \\cdot \\frac{\\ln a}{\\ln b} = 1\\).'
                },
                {
                    question: 'Rewrite \\(\\log_2 x\\) in terms of natural logarithms.',
                    hint: 'Apply the change of base formula with \\(a = e\\).',
                    solution: '\\(\\log_2 x = \\frac{\\ln x}{\\ln 2} \\approx \\frac{\\ln x}{0.6931} \\approx 1.4427 \\ln x\\).'
                },
                {
                    question: 'Without a calculator, determine which is larger: \\(\\log_2 10\\) or \\(\\log_3 20\\).',
                    hint: 'Estimate each. \\(2^3 = 8\\) and \\(2^4 = 16\\), so \\(\\log_2 10\\) is between 3 and 4. Similarly for \\(\\log_3 20\\).',
                    solution: '\\(\\log_2 10\\): since \\(2^3 = 8 < 10 < 16 = 2^4\\), it is between 3 and 4 (closer to 3.32). \\(\\log_3 20\\): since \\(3^2 = 9 < 20 < 27 = 3^3\\), it is between 2 and 3 (closer to 2.73). So \\(\\log_2 10 > \\log_3 20\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Log Graphs & Transformations
        // ============================================================
        {
            id: 'ch05-sec03',
            title: 'Log Graphs & Transformations',
            content: `
<h2>Log Graphs & Transformations</h2>

<div class="env-block intuition">
<div class="env-title">The Shape of a Log</div>
<div class="env-body"><p>Since \\(\\log_b x\\) is the inverse of \\(b^x\\), its graph is the reflection of the exponential across the line \\(y = x\\). While exponentials grow without bound, logarithms grow very slowly. While exponentials have a horizontal asymptote, logarithms have a <strong>vertical asymptote</strong>.</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Properties of \\(y = \\log_b x\\) (\\(b > 1\\))</div>
<div class="env-body">
<ul>
<li>Domain: \\((0, +\\infty)\\), Range: \\((-\\infty, +\\infty)\\)</li>
<li>Passes through \\((1, 0)\\) always (because \\(\\log_b 1 = 0\\))</li>
<li>Passes through \\((b, 1)\\) (because \\(\\log_b b = 1\\))</li>
<li>Vertical asymptote: \\(x = 0\\) (the \\(y\\)-axis)</li>
<li>Increasing (for \\(b > 1\\)); concave down</li>
</ul></div>
</div>

<h3>Transformations of Log Graphs</h3>
<p>All the transformation rules from Chapter 2 apply:</p>
<ul>
<li>\\(y = \\log_b(x - h) + k\\): shift right \\(h\\), up \\(k\\). The VA moves to \\(x = h\\).</li>
<li>\\(y = a \\cdot \\log_b(x)\\): vertical stretch by \\(|a|\\), reflect if \\(a < 0\\).</li>
</ul>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Graph \\(y = \\log_2(x - 3) + 1\\). The parent function \\(y = \\log_2 x\\) is shifted right 3 and up 1.</p>
<ul>
<li>VA: \\(x = 3\\) (shifted from \\(x = 0\\))</li>
<li>Key point: \\((1, 0)\\) on the parent becomes \\((4, 1)\\)</li>
<li>Domain: \\((3, +\\infty)\\)</li>
</ul></div>
</div>

<h3>Comparing Logarithmic Growth to Other Functions</h3>
<p>Logarithmic functions grow <strong>very slowly</strong> compared to polynomial or exponential functions. In fact, \\(\\log_b x\\) grows more slowly than any positive power of \\(x\\), no matter how small the exponent:</p>
\\[\\lim_{x \\to \\infty} \\frac{\\ln x}{x^{0.001}} = 0\\]

<div class="env-block remark">
<div class="env-title">Logarithmic Scales in Science</div>
<div class="env-body"><p>Because of this slow growth, logarithmic scales are used to compress wide-ranging data:</p>
<ul>
<li><strong>Richter scale</strong>: earthquake magnitude (each unit = 10x energy)</li>
<li><strong>Decibels</strong>: sound intensity (each 10 dB = 10x intensity)</li>
<li><strong>pH</strong>: acidity (each unit = 10x hydrogen ion concentration)</li>
</ul>
<p>All of these use \\(\\log_{10}\\) to turn multiplicative relationships into additive ones.</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example (pH Scale)</div>
<div class="env-body"><p>The pH of a solution is \\(\\text{pH} = -\\log_{10}[\\text{H}^+]\\), where \\([\\text{H}^+]\\) is the hydrogen ion concentration in moles per liter.</p>
<p>If \\([\\text{H}^+] = 3.2 \\times 10^{-4}\\), then \\(\\text{pH} = -\\log(3.2 \\times 10^{-4}) = -(\\log 3.2 + \\log 10^{-4}) = -(0.505 - 4) = 3.495\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example (Decibel Scale)</div>
<div class="env-body"><p>Sound intensity is measured in decibels: \\(\\text{dB} = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)\\), where \\(I_0 = 10^{-12}\\) W/m\\(^2\\) is the threshold of hearing.</p>
<p>A sound with intensity \\(I = 10^{-5}\\) W/m\\(^2\\) has \\(\\text{dB} = 10\\log\\left(\\frac{10^{-5}}{10^{-12}}\\right) = 10\\log(10^7) = 70\\) dB (approximately normal conversation).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-log-transform"></div>
`,
            visualizations: [
                {
                    id: 'viz-log-transform',
                    title: 'Log Graph Transformation Lab',
                    description: 'Apply shifts (h, k), vertical scale (a), and change the base. Watch the vertical asymptote and key points move.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35, height: 380 });
                        var h = 0, k = 0, a = 1, base = 2;

                        VizEngine.createSlider(controls, 'h (right shift)', -4, 4, h, 0.5, function(v) { h = v; });
                        VizEngine.createSlider(controls, 'k (up shift)', -4, 4, k, 0.5, function(v) { k = v; });
                        VizEngine.createSlider(controls, 'a (vert scale)', -3, 3, a, 0.5, function(v) { a = v; });
                        VizEngine.createSlider(controls, 'base b', 1.5, 10, base, 0.5, function(v) { base = v; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            if (Math.abs(a) < 0.1) a = 0.1;

                            // Parent log (gray)
                            viz.drawFunction(function(x) {
                                return x > 0.01 ? Math.log(x) / Math.log(base) : NaN;
                            }, 0.01, 8, viz.colors.text + '44', 1.5);

                            // Transformed log
                            var logFn = function(x) {
                                var inner = x - h;
                                if (inner <= 0.01) return NaN;
                                return a * Math.log(inner) / Math.log(base) + k;
                            };
                            viz.drawFunction(logFn, h + 0.01, 10, viz.colors.blue, 2.5);

                            // VA
                            var sxVA = viz.originX + h * viz.scale;
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(sxVA, 0); ctx.lineTo(sxVA, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Key points
                            // (1,0) on parent becomes (1+h, a*0+k) = (1+h, k)
                            viz.drawPoint(1 + h, k, viz.colors.yellow, '(' + (1+h).toFixed(1) + ', ' + k.toFixed(1) + ')', 5);
                            // (b,1) on parent becomes (b+h, a*1+k)
                            viz.drawPoint(base + h, a + k, viz.colors.green, '(' + (base+h).toFixed(1) + ', ' + (a+k).toFixed(1) + ')', 5);

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var eqn = 'y = ' + a.toFixed(1) + ' log_' + base.toFixed(1) + '(x - ' + h.toFixed(1) + ') + ' + k.toFixed(1);
                            ctx.fillText(eqn, viz.width / 2, 20);

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('VA: x = ' + h.toFixed(1), viz.width / 2 - 130, 42);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Domain: (' + h.toFixed(1) + ', +\u221E)', viz.width / 2 + 100, 42);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Find the domain and vertical asymptote of \\(f(x) = \\log_3(x + 5)\\).',
                    hint: 'The argument of the log must be positive: \\(x + 5 > 0\\). The VA is where the argument equals zero.',
                    solution: '\\(x + 5 > 0 \\Rightarrow x > -5\\). Domain: \\((-5, +\\infty)\\). VA: \\(x = -5\\).'
                },
                {
                    question: 'Describe the transformations to get from \\(y = \\ln x\\) to \\(y = -2\\ln(x - 1) + 3\\).',
                    hint: 'Identify h, k, a, and think about what each does.',
                    solution: 'Shift right 1 (\\(h = 1\\)), vertical stretch by 2, reflect across the \\(x\\)-axis (\\(a = -2\\)), shift up 3 (\\(k = 3\\)). VA moves from \\(x = 0\\) to \\(x = 1\\).'
                },
                {
                    question: 'Find the \\(x\\)-intercept of \\(y = \\log_2(x - 4) - 3\\).',
                    hint: 'Set \\(y = 0\\) and solve for \\(x\\).',
                    solution: '\\(0 = \\log_2(x-4) - 3 \\Rightarrow \\log_2(x-4) = 3 \\Rightarrow x-4 = 2^3 = 8 \\Rightarrow x = 12\\). The \\(x\\)-intercept is \\((12, 0)\\).'
                },
                {
                    question: 'True or false: \\(\\log_b x\\) can produce negative outputs.',
                    hint: 'What happens when \\(0 < x < 1\\)?',
                    solution: 'True. For \\(b > 1\\) and \\(0 < x < 1\\), \\(\\log_b x < 0\\). For example, \\(\\log_2(1/4) = -2\\). The range of \\(\\log_b x\\) is all of \\(\\mathbb{R}\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Natural Logarithm
        // ============================================================
        {
            id: 'ch05-sec04',
            title: 'Natural Logarithm',
            content: `
<h2>The Natural Logarithm</h2>

<div class="env-block intuition">
<div class="env-title">The Logarithm That Calculus Loves</div>
<div class="env-body"><p>The <strong>natural logarithm</strong> \\(\\ln x = \\log_e x\\) uses base \\(e \\approx 2.71828\\). It is the most important logarithm in mathematics because it pairs naturally with the exponential function \\(e^x\\). In calculus, \\(\\frac{d}{dx}\\ln x = \\frac{1}{x}\\) and \\(\\int \\frac{1}{x}dx = \\ln|x| + C\\), making \\(\\ln\\) the simplest log to work with.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition</div>
<div class="env-body"><p>\\[\\ln x = \\log_e x\\]
This means: \\(\\ln x = y\\) if and only if \\(e^y = x\\).</p>
<p>Key values:</p>
<ul>
<li>\\(\\ln 1 = 0\\) (since \\(e^0 = 1\\))</li>
<li>\\(\\ln e = 1\\) (since \\(e^1 = e\\))</li>
<li>\\(\\ln e^x = x\\) and \\(e^{\\ln x} = x\\) (inverse properties)</li>
</ul></div>
</div>

<h3>Solving Exponential Equations with \\(\\ln\\)</h3>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Solve \\(5^x = 20\\).</p>
<p><strong>Solution.</strong> Take \\(\\ln\\) of both sides: \\(x \\ln 5 = \\ln 20\\). So \\(x = \\frac{\\ln 20}{\\ln 5} = \\frac{2.9957}{1.6094} \\approx 1.861\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Solve \\(100e^{0.05t} = 300\\).</p>
<p><strong>Solution.</strong> Divide: \\(e^{0.05t} = 3\\). Take \\(\\ln\\): \\(0.05t = \\ln 3 \\approx 1.0986\\). So \\(t \\approx 21.97\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-ln-solver"></div>

<div class="env-block remark">
<div class="env-title">\\(\\ln\\) vs \\(\\log\\)</div>
<div class="env-body"><p>In most precalculus/calculus textbooks, \\(\\ln\\) always means base \\(e\\) and \\(\\log\\) means base 10. In advanced mathematics and many science fields, \\(\\log\\) without a subscript often means the <strong>natural</strong> logarithm. Context matters!</p></div>
</div>

<h3>Strategy for Solving Exponential Equations</h3>
<ol>
<li><strong>Isolate the exponential expression</strong> on one side</li>
<li><strong>Take the logarithm</strong> of both sides (use \\(\\ln\\) for base \\(e\\), or \\(\\log\\) for any base)</li>
<li><strong>Use log properties</strong> to bring the variable out of the exponent</li>
<li><strong>Solve the resulting linear or quadratic equation</strong></li>
</ol>

<div class="env-block example">
<div class="env-title">Example (Quadratic in Disguise)</div>
<div class="env-body"><p>Solve \\(e^{2x} - 3e^x + 2 = 0\\).</p>
<p><strong>Solution.</strong> Let \\(u = e^x\\), so \\(u^2 - 3u + 2 = 0\\). Factor: \\((u-1)(u-2) = 0\\). So \\(u = 1\\) or \\(u = 2\\).</p>
<ul>
<li>\\(e^x = 1 \\Rightarrow x = 0\\)</li>
<li>\\(e^x = 2 \\Rightarrow x = \\ln 2 \\approx 0.693\\)</li>
</ul></div>
</div>

<h3>Solving Logarithmic Equations</h3>
<p>The strategy reverses: isolate the log, then exponentiate.</p>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Solve \\(\\log_2(x - 1) + \\log_2(x + 3) = 5\\).</p>
<p><strong>Solution.</strong> Combine: \\(\\log_2[(x-1)(x+3)] = 5\\). Exponentiate: \\((x-1)(x+3) = 2^5 = 32\\).</p>
<p>Expand: \\(x^2 + 2x - 3 = 32\\), so \\(x^2 + 2x - 35 = 0\\). Factor: \\((x+7)(x-5) = 0\\).</p>
<p>\\(x = -7\\) or \\(x = 5\\). Check domains: \\(x - 1 > 0\\) and \\(x + 3 > 0\\) require \\(x > 1\\). So \\(x = -7\\) is extraneous. Answer: \\(x = 5\\).</p></div>
</div>

<div class="env-block warning">
<div class="env-title">Always Check for Extraneous Solutions</div>
<div class="env-body"><p>When solving log equations, squaring or combining logs can introduce solutions that are not in the domain of the original equation. Always substitute back and verify that all arguments of logarithms are positive.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-exp-equation-solver"></div>
`,
            visualizations: [
                {
                    id: 'viz-ln-solver',
                    title: 'Natural Log Explorer',
                    description: 'Drag a point along the x-axis to see ln(x) computed. Observe that ln is the inverse of e^x.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, height: 360 });
                        var pt = viz.addDraggable('p', 2.718, 0, viz.colors.green, 10);

                        function draw() {
                            pt.y = 0;
                            pt.x = Math.max(0.1, Math.min(8, pt.x));
                            var x = pt.x;

                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Draw ln(x)
                            viz.drawFunction(function(t) { return t > 0.01 ? Math.log(t) : NaN; }, 0.01, 8, viz.colors.green, 2.5);

                            // Draw e^x for reference
                            viz.drawFunction(function(t) { return Math.exp(t); }, -4, 3, viz.colors.blue + '66', 1.5);

                            // y = x mirror
                            viz.drawLine(0, 0, 1, 1, viz.colors.text + '22', 1, true);

                            // Current point
                            var lnX = Math.log(x);
                            viz.drawPoint(x, lnX, viz.colors.green, '', 7);

                            // Horizontal line to y-axis
                            viz.drawSegment(x, lnX, 0, lnX, viz.colors.green + '44', 1, true);
                            // Vertical line to x-axis
                            viz.drawSegment(x, 0, x, lnX, viz.colors.green + '44', 1, true);

                            // Mark e
                            viz.drawPoint(Math.E, 1, viz.colors.yellow, 'e \u2248 2.718', 4);

                            // Info
                            ctx.fillStyle = viz.colors.bg + 'dd';
                            ctx.fillRect(10, 5, 260, 70);
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.strokeRect(10, 5, 260, 70);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('x = ' + x.toFixed(3), 20, 25);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('ln(' + x.toFixed(3) + ') = ' + lnX.toFixed(5), 20, 47);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Check: e^(' + lnX.toFixed(3) + ') = ' + Math.exp(lnX).toFixed(3), 20, 65);
                        }

                        pt.onDrag = function(wx) { pt.x = Math.max(0.1, Math.min(8, wx)); pt.y = 0; };
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-exp-equation-solver',
                    title: 'Exponential Equation Solver',
                    description: 'Adjust a, b, and target C in the equation a \u00B7 b^x = C. Watch the graphical solution and see the ln-based algebra.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 25, height: 360 });
                        var aVal = 2, bVal = 3, cVal = 50;

                        VizEngine.createSlider(controls, 'a (coeff)', 0.5, 10, aVal, 0.5, function(v) { aVal = v; });
                        VizEngine.createSlider(controls, 'b (base)', 1.5, 5, bVal, 0.5, function(v) { bVal = v; });
                        VizEngine.createSlider(controls, 'C (target)', 1, 200, cVal, 5, function(v) { cVal = v; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            // Custom plot area
                            var plotL = 70, plotR = W - 20, plotB = H - 50, plotT = 80;
                            var plotW2 = plotR - plotL, plotH2 = plotB - plotT;

                            var xMin = -2, xMax = 6;
                            var yMax = Math.max(cVal * 1.5, aVal * Math.pow(bVal, 4));
                            yMax = Math.min(yMax, 500);

                            function sx(x) { return plotL + ((x - xMin) / (xMax - xMin)) * plotW2; }
                            function sy(y) { return plotB - (y / yMax) * plotH2; }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotB); ctx.lineTo(plotR, plotB); ctx.stroke();

                            // Grid
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var xi = Math.ceil(xMin); xi <= xMax; xi++) {
                                ctx.fillText(xi, sx(xi), plotB + 12);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.4;
                                ctx.beginPath(); ctx.moveTo(sx(xi), plotB); ctx.lineTo(sx(xi), plotT); ctx.stroke();
                            }

                            // Draw a * b^x
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var xx = xMin + (xMax - xMin) * i / 300;
                                var yy = aVal * Math.pow(bVal, xx);
                                if (yy > yMax * 1.5) { started = false; continue; }
                                var px = sx(xx), py = sy(yy);
                                if (!started) { ctx.moveTo(px, py); started = true; }
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Draw y = C
                            var syC = sy(cVal);
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(plotL, syC); ctx.lineTo(plotR, syC); ctx.stroke();
                            ctx.setLineDash([]);

                            // Solution
                            var xSol = Math.log(cVal / aVal) / Math.log(bVal);
                            if (isFinite(xSol) && cVal / aVal > 0) {
                                var sxSol = sx(xSol);
                                // Mark intersection
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.beginPath(); ctx.arc(sxSol, syC, 6, 0, Math.PI * 2); ctx.fill();

                                // Drop line
                                ctx.strokeStyle = viz.colors.yellow + '66'; ctx.lineWidth = 1;
                                ctx.setLineDash([3, 3]);
                                ctx.beginPath(); ctx.moveTo(sxSol, syC); ctx.lineTo(sxSol, plotB); ctx.stroke();
                                ctx.setLineDash([]);

                                ctx.fillStyle = viz.colors.yellow; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('x = ' + xSol.toFixed(3), sxSol, plotB + 25);
                            }

                            // Equation display
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Solve: ' + aVal.toFixed(1) + ' \u00B7 ' + bVal.toFixed(1) + '^x = ' + cVal.toFixed(0), W / 2, 20);

                            if (cVal / aVal > 0) {
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(bVal.toFixed(1) + '^x = ' + (cVal / aVal).toFixed(2) + '  \u2192  x = ln(' + (cVal / aVal).toFixed(2) + ') / ln(' + bVal.toFixed(1) + ')', W / 2, 42);
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('x = ' + xSol.toFixed(5), W / 2, 62);
                            } else {
                                ctx.fillStyle = viz.colors.red; ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('No solution (C/a must be positive)', W / 2, 42);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Evaluate: (a) \\(\\ln e^5\\), (b) \\(e^{\\ln 7}\\), (c) \\(\\ln 1\\).',
                    hint: 'Use the inverse properties: \\(\\ln e^x = x\\) and \\(e^{\\ln x} = x\\).',
                    solution: '(a) \\(\\ln e^5 = 5\\). (b) \\(e^{\\ln 7} = 7\\). (c) \\(\\ln 1 = 0\\) (since \\(e^0 = 1\\)).'
                },
                {
                    question: 'Solve \\(50e^{-0.1t} = 10\\).',
                    hint: 'Isolate the exponential first: \\(e^{-0.1t} = 0.2\\).',
                    solution: '\\(e^{-0.1t} = 0.2\\). Take \\(\\ln\\): \\(-0.1t = \\ln 0.2 \\approx -1.6094\\). So \\(t \\approx 16.09\\).'
                },
                {
                    question: 'Solve \\(2^{x+1} = 5^{x-2}\\).',
                    hint: 'Take \\(\\ln\\) of both sides and use properties to isolate \\(x\\).',
                    solution: '\\((x+1)\\ln 2 = (x-2)\\ln 5\\). Expand: \\(x\\ln 2 + \\ln 2 = x\\ln 5 - 2\\ln 5\\). Collect: \\(x(\\ln 2 - \\ln 5) = -2\\ln 5 - \\ln 2\\). So \\(x = \\frac{2\\ln 5 + \\ln 2}{\\ln 5 - \\ln 2} \\approx \\frac{3.912}{0.916} \\approx 4.27\\).'
                }
            ]
        }
    ]
});
