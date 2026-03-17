// === Chapter 4: Exponential Functions ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch04',
    number: 4,
    title: 'Exponential Functions',
    subtitle: 'Exponential growth and decay, the number e, compound interest, and real-world applications',
    sections: [

        // ============================================================
        // SECTION 1: Exponential Growth & Decay
        // ============================================================
        {
            id: 'ch04-sec01',
            title: 'Exponential Growth & Decay',
            content: `
<h2>Exponential Growth & Decay</h2>

<div class="env-block intuition">
<div class="env-title">A Fundamentally Different Kind of Growth</div>
<div class="env-body"><p>In a linear function, you add a fixed amount each step. In an exponential function, you <strong>multiply</strong> by a fixed amount each step. This seemingly small change produces dramatically different behavior: exponential growth starts slow, then accelerates explosively. Exponential functions model populations, radioactive decay, viral spread, and compound interest.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition (Exponential Function)</div>
<div class="env-body"><p>An <strong>exponential function</strong> has the form
\\[f(x) = a \\cdot b^x\\]
where \\(a \\neq 0\\), \\(b > 0\\), and \\(b \\neq 1\\). The constant \\(b\\) is the <strong>base</strong> (growth/decay factor) and \\(a = f(0)\\) is the <strong>initial value</strong>.</p>
<ul>
<li>\\(b > 1\\): <strong>exponential growth</strong></li>
<li>\\(0 < b < 1\\): <strong>exponential decay</strong></li>
</ul></div>
</div>

<div class="env-block theorem">
<div class="env-title">Key Properties</div>
<div class="env-body"><p>For \\(f(x) = a \\cdot b^x\\) with \\(a > 0\\):</p>
<ul>
<li>Domain: \\((-\\infty, +\\infty)\\), Range: \\((0, +\\infty)\\)</li>
<li>The \\(y\\)-intercept is always \\((0, a)\\)</li>
<li>The \\(x\\)-axis (\\(y = 0\\)) is a horizontal asymptote</li>
<li>The function is always positive (never touches zero)</li>
<li>If \\(b > 1\\): increasing; if \\(0 < b < 1\\): decreasing</li>
</ul></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>A bacterial colony starts with 500 cells and triples every hour. Write a model.</p>
<p><strong>Solution.</strong> Initial value \\(a = 500\\), growth factor \\(b = 3\\): \\(P(t) = 500 \\cdot 3^t\\). After 4 hours: \\(P(4) = 500 \\cdot 81 = 40{,}500\\) cells.</p></div>
</div>

<h3>Growth Rate vs. Growth Factor</h3>
<p>If a quantity grows by \\(r \\cdot 100\\%\\) per period, then \\(b = 1 + r\\). For example, 5% growth means \\(b = 1.05\\); 12% decay means \\(b = 1 - 0.12 = 0.88\\).</p>

<h3>Half-Life and Doubling Time</h3>
<div class="env-block definition">
<div class="env-title">Definition</div>
<div class="env-body"><p>The <strong>doubling time</strong> is the time for a growing quantity to double: \\(f(t) = a \\cdot 2^{t/T_d}\\).</p>
<p>The <strong>half-life</strong> is the time for a decaying quantity to halve: \\(f(t) = a \\cdot \\left(\\frac{1}{2}\\right)^{t/T_h}\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Strontium-90 has a half-life of 29 years. If a nuclear accident releases 400 grams of Strontium-90, how much remains after 100 years?</p>
<p><strong>Solution.</strong> \\(f(t) = 400 \\cdot (1/2)^{t/29}\\). At \\(t = 100\\): \\(f(100) = 400 \\cdot (1/2)^{100/29} = 400 \\cdot (1/2)^{3.448} \\approx 400 \\cdot 0.0917 \\approx 36.7\\) grams.</p></div>
</div>

<h3>Exponential vs. Linear: A Comparison</h3>
<p>Linear functions add a constant amount per step; exponential functions multiply by a constant amount per step. Over short intervals, they can look similar. Over long intervals, exponential growth (or decay) always dominates.</p>

<div class="env-block remark">
<div class="env-title">The Chessboard Parable</div>
<div class="env-body"><p>Legend has it that the inventor of chess asked the king for rice: 1 grain on the first square, 2 on the second, 4 on the third, doubling each time. On square 64 alone, that is \\(2^{63} \\approx 9.2 \\times 10^{18}\\) grains, more than all the rice ever grown on Earth. This is the power of exponential growth.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-exp-growth"></div>
`,
            visualizations: [
                {
                    id: 'viz-exp-growth',
                    title: 'Exponential Growth & Decay',
                    description: 'Adjust the base b and initial value a. See the difference between growth (b > 1) and decay (0 < b < 1).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: 80, originY: 320, height: 380 });
                        var base = 2, initVal = 1;

                        VizEngine.createSlider(controls, 'base b', 0.2, 3.0, base, 0.1, function(v) { base = v; });
                        VizEngine.createSlider(controls, 'initial a', 0.5, 5, initVal, 0.5, function(v) { initVal = v; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var tMax = 6, yMax = 10;
                            var plotW = W - 100, plotH = H - 70;

                            function sx(t) { return 80 + (t / tMax) * plotW; }
                            function sy(y) { return (H - 50) - (y / yMax) * plotH; }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(80, H - 50); ctx.lineTo(W - 10, H - 50); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(80, 20); ctx.lineTo(80, H - 50); ctx.stroke();

                            // Grid
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var t = 0; t <= tMax; t++) {
                                ctx.fillStyle = viz.colors.text; ctx.fillText(t, sx(t), H - 35);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(sx(t), H - 50); ctx.lineTo(sx(t), 20); ctx.stroke();
                            }
                            ctx.textAlign = 'right';
                            for (var y = 0; y <= yMax; y += 2) {
                                ctx.fillStyle = viz.colors.text; ctx.fillText(y, 74, sy(y) + 4);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(80, sy(y)); ctx.lineTo(W - 10, sy(y)); ctx.stroke();
                            }

                            // Curve
                            var color = base > 1 ? viz.colors.green : (base < 1 ? viz.colors.orange : viz.colors.text);
                            ctx.strokeStyle = color; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var ti = tMax * i / 300;
                                var yi = initVal * Math.pow(base, ti);
                                if (yi > yMax * 1.5) break;
                                var px = sx(ti), py = sy(yi);
                                if (!started) { ctx.moveTo(px, py); started = true; }
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Also show linear comparison: y = initVal * (1 + (base-1)*t)
                            ctx.strokeStyle = viz.colors.text + '55'; ctx.lineWidth = 1;
                            ctx.setLineDash([5, 4]);
                            ctx.beginPath();
                            for (var j = 0; j <= 200; j++) {
                                var tj = tMax * j / 200;
                                var yj = initVal * (1 + (base - 1) * tj);
                                if (yj > yMax * 1.5 || yj < -1) break;
                                var px2 = sx(tj), py2 = sy(yj);
                                j === 0 ? ctx.moveTo(px2, py2) : ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Starting point
                            ctx.fillStyle = viz.colors.teal;
                            ctx.beginPath(); ctx.arc(sx(0), sy(initVal), 5, 0, Math.PI * 2); ctx.fill();

                            // HA
                            ctx.strokeStyle = viz.colors.red + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(80, sy(0)); ctx.lineTo(W - 10, sy(0)); ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            ctx.textAlign = 'center';
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('f(t) = ' + initVal.toFixed(1) + ' \u00B7 ' + base.toFixed(1) + '^t', W / 2, 18);
                            var label = base > 1 ? 'GROWTH (b > 1)' : (base < 1 ? 'DECAY (0 < b < 1)' : 'CONSTANT (b = 1)');
                            ctx.fillStyle = color; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.fillText(label, W / 2, 38);
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('Dashed line = linear comparison', W / 2, H - 8);
                            ctx.fillText('t', W / 2, H - 22);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'A town has 8,000 people and grows at 4% per year. Write an exponential model and find the population after 10 years.',
                    hint: 'Growth rate \\(r = 0.04\\), so \\(b = 1.04\\).',
                    solution: '\\(P(t) = 8000(1.04)^t\\). After 10 years: \\(P(10) = 8000(1.04)^{10} \\approx 8000 \\times 1.4802 \\approx 11{,}842\\).'
                },
                {
                    question: 'A car depreciates 18% per year from an initial value of $30,000. Write a model and find its value after 5 years.',
                    hint: 'Depreciation of 18% means \\(b = 1 - 0.18 = 0.82\\).',
                    solution: '\\(V(t) = 30000(0.82)^t\\). \\(V(5) = 30000(0.82)^5 \\approx 30000 \\times 0.3707 \\approx \\$11{,}122\\).'
                },
                {
                    question: 'A radioactive substance has a half-life of 8 hours. If you start with 200 grams, how much remains after 24 hours?',
                    hint: 'Half-life formula: \\(f(t) = 200 \\cdot (1/2)^{t/8}\\).',
                    solution: '\\(f(24) = 200 \\cdot (1/2)^{24/8} = 200 \\cdot (1/2)^3 = 200 \\cdot 1/8 = 25\\) grams.'
                },
                {
                    question: 'Compare \\(f(x) = 2^x\\) and \\(g(x) = 3^x\\) at \\(x = 0, 1, 5\\). Which grows faster?',
                    hint: 'Evaluate both at each point. A larger base grows faster.',
                    solution: 'At \\(x=0\\): both equal 1. At \\(x=1\\): \\(f=2, g=3\\). At \\(x=5\\): \\(f=32, g=243\\). \\(g(x) = 3^x\\) grows faster because 3 > 2.'
                },
                {
                    question: 'True or false: \\(2^x\\) can ever equal zero. Explain.',
                    hint: 'Think about what \\(b^x\\) approaches as \\(x \\to -\\infty\\).',
                    solution: 'False. \\(2^x > 0\\) for all real \\(x\\). As \\(x \\to -\\infty\\), \\(2^x \\to 0\\) but never actually reaches 0. The horizontal asymptote is approached but never crossed.'
                },
                {
                    question: 'A quantity triples every 4 hours. Write an exponential model and find the quantity after 10 hours if it starts at 50.',
                    hint: 'The growth factor per 4-hour period is 3, so \\(f(t) = 50 \\cdot 3^{t/4}\\).',
                    solution: '\\(f(t) = 50 \\cdot 3^{t/4}\\). At \\(t = 10\\): \\(f(10) = 50 \\cdot 3^{2.5} = 50 \\cdot 15.588 \\approx 779\\).'
                },
                {
                    question: 'Determine whether each function represents exponential growth or decay: (a) \\(f(x) = 3(0.7)^x\\), (b) \\(g(x) = 0.5(4)^x\\), (c) \\(h(x) = 2e^{-x}\\).',
                    hint: 'Growth: base > 1 (or positive exponent coefficient). Decay: 0 < base < 1 (or negative exponent coefficient).',
                    solution: '(a) Decay (\\(b = 0.7 < 1\\)). (b) Growth (\\(b = 4 > 1\\)). (c) Decay (\\(e^{-x} = (1/e)^x\\) with base \\(1/e \\approx 0.368 < 1\\)).'
                },
                {
                    question: 'Find the effective annual rate for 5% compounded daily.',
                    hint: 'Use the EAR formula: \\(\\text{EAR} = (1 + r/n)^n - 1\\) with \\(r = 0.05\\) and \\(n = 365\\).',
                    solution: '\\(\\text{EAR} = (1 + 0.05/365)^{365} - 1 = (1.000137)^{365} - 1 \\approx 0.05127 = 5.127\\%\\). Daily compounding at 5% nominal yields slightly more than 5%.'
                },
                {
                    question: 'You need $100,000 in 20 years. Which is better: 4% compounded quarterly, or 3.9% compounded continuously?',
                    hint: 'Compute the present value under each option. The lower present value means the option is better (you invest less to get the same result).',
                    solution: 'Option A: \\(P = 100000/(1.01)^{80} \\approx 100000/2.2167 \\approx \\$45{,}112\\). Option B: \\(P = 100000 \\cdot e^{-0.039 \\times 20} = 100000 \\cdot e^{-0.78} \\approx \\$45{,}841\\). Option A requires less money ($45,112 < $45,841), so 4% quarterly is better.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: The Number e
        // ============================================================
        {
            id: 'ch04-sec02',
            title: 'The Number e',
            content: `
<h2>The Number \\(e\\)</h2>

<div class="env-block intuition">
<div class="env-title">The "Natural" Base</div>
<div class="env-body"><p>Among all possible bases for exponential functions, one stands out: \\(e \\approx 2.71828\\ldots\\) This irrational number arises naturally when you compound interest more and more frequently. It is called the "natural" base because calculus works most cleanly with base \\(e\\). The function \\(e^x\\) is its own derivative, a remarkable property.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition</div>
<div class="env-body"><p>\\[e = \\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n \\approx 2.71828182845\\ldots\\]
Equivalently, \\(e\\) is the unique number such that the area under \\(y = 1/t\\) from \\(t = 1\\) to \\(t = e\\) equals 1.</p></div>
</div>

<table style="width:100%;border-collapse:collapse;margin:0.5rem 0;">
<tr style="background:#1a1a40;">
<th style="padding:6px;border:1px solid #30363d;">\\(n\\)</th>
<th style="padding:6px;border:1px solid #30363d;">1</th>
<th style="padding:6px;border:1px solid #30363d;">10</th>
<th style="padding:6px;border:1px solid #30363d;">100</th>
<th style="padding:6px;border:1px solid #30363d;">1,000</th>
<th style="padding:6px;border:1px solid #30363d;">10,000</th>
<th style="padding:6px;border:1px solid #30363d;">\\(\\to \\infty\\)</th>
</tr>
<tr>
<td style="padding:6px;border:1px solid #30363d;">\\(\\left(1 + \\frac{1}{n}\\right)^n\\)</td>
<td style="padding:6px;border:1px solid #30363d;">2.000</td>
<td style="padding:6px;border:1px solid #30363d;">2.594</td>
<td style="padding:6px;border:1px solid #30363d;">2.705</td>
<td style="padding:6px;border:1px solid #30363d;">2.717</td>
<td style="padding:6px;border:1px solid #30363d;">2.71815</td>
<td style="padding:6px;border:1px solid #30363d;">\\(e \\approx 2.71828\\)</td>
</tr>
</table>

<div class="viz-placeholder" data-viz="viz-number-e"></div>

<div class="env-block remark">
<div class="env-title">Memorizing \\(e\\)</div>
<div class="env-body"><p>A useful mnemonic: \\(e \\approx 2.718281828\\ldots\\) The digits "1828" repeat once (though this is a coincidence, not a pattern that continues). Key powers to know:</p>
<ul>
<li>\\(e^1 \\approx 2.718\\)</li>
<li>\\(e^2 \\approx 7.389\\)</li>
<li>\\(e^{-1} \\approx 0.368\\)</li>
<li>\\(e^{0.5} \\approx 1.649\\)</li>
</ul></div>
</div>

<div class="env-block theorem">
<div class="env-title">Properties of \\(e^x\\)</div>
<div class="env-body"><p>The function \\(f(x) = e^x\\) has the following properties:</p>
<ul>
<li>Domain: \\((-\\infty, +\\infty)\\), Range: \\((0, +\\infty)\\)</li>
<li>Always positive: \\(e^x > 0\\) for all \\(x\\)</li>
<li>Always increasing: if \\(a < b\\), then \\(e^a < e^b\\)</li>
<li>\\(e^0 = 1\\) (the \\(y\\)-intercept is \\((0, 1)\\))</li>
<li>\\(e^{a+b} = e^a \\cdot e^b\\) (exponent addition law)</li>
<li>\\(e^{a-b} = e^a / e^b\\) (exponent subtraction law)</li>
</ul></div>
</div>

<h3>Continuous Growth/Decay</h3>
<p>When growth or decay happens <em>continuously</em> (not in discrete steps), we use the model:</p>
\\[f(t) = a \\cdot e^{kt}\\]
<p>where \\(k > 0\\) gives growth and \\(k < 0\\) gives decay. The constant \\(k\\) is the <strong>continuous rate</strong>.</p>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>A bacteria population grows continuously at rate \\(k = 0.3\\) per hour, starting from 100. Find the population after 5 hours.</p>
<p><strong>Solution.</strong> \\(P(t) = 100e^{0.3t}\\). \\(P(5) = 100e^{1.5} \\approx 100 \\times 4.4817 \\approx 448\\).</p></div>
</div>

<h3>Comparing Discrete and Continuous Models</h3>
<p>The relationship between discrete and continuous growth is:</p>
\\[a \\cdot b^t = a \\cdot e^{(\\ln b) \\cdot t}\\]
<p>So the continuous rate is \\(k = \\ln b\\). For example, doubling each period (\\(b = 2\\)) corresponds to a continuous rate of \\(k = \\ln 2 \\approx 0.693\\).</p>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Convert the discrete model \\(P(t) = 500 \\cdot (1.08)^t\\) to continuous form.</p>
<p><strong>Solution.</strong> \\(k = \\ln(1.08) \\approx 0.0770\\). So \\(P(t) = 500e^{0.0770t}\\). The continuous rate is about 7.70%, slightly less than the discrete 8% because compounding happens continuously rather than once per period.</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Why \\(e\\) Appears Everywhere</div>
<div class="env-body"><p>Beyond finance, \\(e\\) appears in: radioactive decay, Newton's law of cooling, population ecology (logistic growth), probability (the normal distribution), and even in the arrangement of sunflower seeds (related to the golden ratio). It is a fundamental constant of nature alongside \\(\\pi\\).</p></div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-number-e',
                    title: 'Discovering e Through Compound Interest',
                    description: 'Increase n (compounding frequency) and watch (1 + 1/n)^n converge to e.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 360 });
                        var nVal = 1;

                        VizEngine.createSlider(controls, 'n (compoundings)', 1, 100, nVal, 1, function(v) { nVal = Math.round(v); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var barW = Math.max(2, Math.min(30, (W - 120) / Math.min(nVal, 50)));

                            // Compute (1 + 1/n)^n for various n values
                            var values = [];
                            var maxN = Math.min(nVal, 50);
                            for (var i = 1; i <= maxN; i++) {
                                var n = Math.round(i * nVal / maxN) || 1;
                                values.push({ n: n, val: Math.pow(1 + 1 / n, n) });
                            }

                            // Bar chart
                            var plotL = 60, plotR = W - 20, plotB = H - 50, plotT = 60;
                            var plotW2 = plotR - plotL, plotH2 = plotB - plotT;
                            var yMin = 1.8, yMax = 3.0;

                            // y-axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotB); ctx.lineTo(plotR, plotB); ctx.stroke();

                            // y-labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            for (var yl = 2.0; yl <= 3.0; yl += 0.2) {
                                var pyy = plotB - ((yl - yMin) / (yMax - yMin)) * plotH2;
                                ctx.fillText(yl.toFixed(1), plotL - 5, pyy + 4);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(plotL, pyy); ctx.lineTo(plotR, pyy); ctx.stroke();
                            }

                            // e line
                            var eY = plotB - ((Math.E - yMin) / (yMax - yMin)) * plotH2;
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(plotL, eY); ctx.lineTo(plotR, eY); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.red; ctx.textAlign = 'left';
                            ctx.fillText('e \u2248 2.71828', plotR - 90, eY - 8);

                            // Bars
                            var totalBarSpace = plotW2 - 10;
                            var barStep = totalBarSpace / values.length;
                            var bw = Math.min(barStep * 0.8, 40);

                            for (var j = 0; j < values.length; j++) {
                                var v = values[j];
                                var bx = plotL + 5 + j * barStep + (barStep - bw) / 2;
                                var by = plotB - ((v.val - yMin) / (yMax - yMin)) * plotH2;
                                var bh = plotB - by;

                                var closeness = Math.abs(v.val - Math.E);
                                var barColor = closeness < 0.01 ? viz.colors.green : (closeness < 0.1 ? viz.colors.teal : viz.colors.blue);
                                ctx.fillStyle = barColor;
                                ctx.fillRect(bx, by, bw, bh);
                            }

                            // Current value display
                            var currentVal = Math.pow(1 + 1 / nVal, nVal);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('n = ' + nVal + ':  (1 + 1/' + nVal + ')^' + nVal + ' = ' + currentVal.toFixed(6), W / 2, 25);

                            var diff = Math.abs(currentVal - Math.E);
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = diff < 0.001 ? viz.colors.green : viz.colors.yellow;
                            ctx.fillText('Difference from e: ' + diff.toFixed(6), W / 2, 48);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Evaluate \\(\\left(1 + \\frac{1}{n}\\right)^n\\) for \\(n = 1, 10, 100\\). What value does it approach?',
                    hint: 'Compute each directly. The limit is a famous number.',
                    solution: '\\(n=1\\): 2. \\(n=10\\): \\((1.1)^{10} \\approx 2.594\\). \\(n=100\\): \\((1.01)^{100} \\approx 2.705\\). It approaches \\(e \\approx 2.71828\\).'
                },
                {
                    question: 'A population grows continuously at rate \\(k = 0.05\\) per year from 1000. Find the population after 20 years.',
                    hint: 'Use \\(P(t) = 1000e^{0.05t}\\).',
                    solution: '\\(P(20) = 1000e^{0.05 \\cdot 20} = 1000e^1 \\approx 1000 \\times 2.718 \\approx 2718\\).'
                },
                {
                    question: 'Is \\(e\\) rational or irrational? Can it be written as a fraction?',
                    hint: 'Like \\(\\pi\\), the number \\(e\\) has a decimal expansion that never terminates or repeats.',
                    solution: '\\(e\\) is irrational. It cannot be written as a fraction of integers. Its decimal expansion is non-terminating and non-repeating.'
                },
                {
                    question: 'Compare: which is larger, \\(e^2\\) or \\(2^e\\)?',
                    hint: 'Compute both numerically. \\(e \\approx 2.718\\).',
                    solution: '\\(e^2 \\approx 7.389\\). \\(2^e \\approx 2^{2.718} \\approx 6.581\\). So \\(e^2 > 2^e\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Compound Interest & Applications
        // ============================================================
        {
            id: 'ch04-sec03',
            title: 'Compound Interest & Applications',
            content: `
<h2>Compound Interest & Applications</h2>

<div class="env-block intuition">
<div class="env-title">Money Growing on Money</div>
<div class="env-body"><p>Compound interest is perhaps the most practical application of exponential functions. Unlike simple interest (which is linear), compound interest earns "interest on interest," creating exponential growth. Albert Einstein reportedly called compound interest "the eighth wonder of the world."</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Compound Interest Formulas</div>
<div class="env-body">
<p><strong>Periodic compounding</strong> (\\(n\\) times per year):
\\[A = P\\left(1 + \\frac{r}{n}\\right)^{nt}\\]</p>
<p><strong>Continuous compounding</strong>:
\\[A = Pe^{rt}\\]</p>
<p>Where \\(P\\) = principal, \\(r\\) = annual rate, \\(t\\) = time in years, \\(n\\) = compounding frequency.</p></div>
</div>

<h3>Compounding Frequency Comparison</h3>
<table style="width:100%;border-collapse:collapse;margin:0.5rem 0;">
<tr style="background:#1a1a40;">
<th style="padding:6px;border:1px solid #30363d;">Compounding</th>
<th style="padding:6px;border:1px solid #30363d;">\\(n\\)</th>
<th style="padding:6px;border:1px solid #30363d;">Description</th>
</tr>
<tr><td style="padding:6px;border:1px solid #30363d;">Annually</td><td style="padding:6px;border:1px solid #30363d;">1</td><td style="padding:6px;border:1px solid #30363d;">Once per year</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">Semiannually</td><td style="padding:6px;border:1px solid #30363d;">2</td><td style="padding:6px;border:1px solid #30363d;">Twice per year</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">Quarterly</td><td style="padding:6px;border:1px solid #30363d;">4</td><td style="padding:6px;border:1px solid #30363d;">Four times per year</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">Monthly</td><td style="padding:6px;border:1px solid #30363d;">12</td><td style="padding:6px;border:1px solid #30363d;">Twelve times per year</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">Daily</td><td style="padding:6px;border:1px solid #30363d;">365</td><td style="padding:6px;border:1px solid #30363d;">Every day</td></tr>
<tr><td style="padding:6px;border:1px solid #30363d;">Continuously</td><td style="padding:6px;border:1px solid #30363d;">\\(\\to \\infty\\)</td><td style="padding:6px;border:1px solid #30363d;">Use \\(Pe^{rt}\\)</td></tr>
</table>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Invest $5,000 at 6% annual interest for 10 years. Compare monthly vs. continuous compounding.</p>
<p><strong>Solution.</strong></p>
<ul>
<li>Monthly (\\(n=12\\)): \\(A = 5000\\left(1 + \\frac{0.06}{12}\\right)^{120} = 5000(1.005)^{120} \\approx \\$9{,}096.98\\)</li>
<li>Continuous: \\(A = 5000e^{0.06 \\cdot 10} = 5000e^{0.6} \\approx \\$9{,}110.59\\)</li>
</ul>
<p>Continuous compounding gives about $14 more over 10 years. The difference is small!</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-compound-interest"></div>

<h3>Doubling Time</h3>
<div class="env-block definition">
<div class="env-title">Rule of 72</div>
<div class="env-body"><p>A quick estimate: at \\(r\\%\\) annual interest, money roughly doubles in \\(72/r\\) years. For example, at 6%, doubling takes about \\(72/6 = 12\\) years.</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Why 72?</div>
<div class="env-body"><p>The exact doubling time is \\(t = \\frac{\\ln 2}{\\ln(1 + r)} \\approx \\frac{0.693}{r}\\) for small \\(r\\). Multiplying numerator and denominator by 100 gives \\(\\frac{69.3}{r\\%}\\). The number 72 is used instead of 69.3 because it has more divisors (making mental math easier) and provides a slight correction for larger rates.</p></div>
</div>

<h3>Present Value</h3>
<p>The <strong>present value</strong> is the amount you need to invest now to reach a target amount in the future. Rearranging the compound interest formula:</p>
\\[P = \\frac{A}{\\left(1 + \\frac{r}{n}\\right)^{nt}} \\quad \\text{or} \\quad P = Ae^{-rt} \\text{ (continuous)}\\]

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>You want $50,000 in 18 years for college tuition. If you earn 5% compounded annually, how much should you invest now?</p>
<p><strong>Solution.</strong> \\(P = \\frac{50000}{(1.05)^{18}} = \\frac{50000}{2.4066} \\approx \\$20{,}777\\).</p></div>
</div>

<h3>Effective Annual Rate (EAR)</h3>
<p>Different compounding frequencies at the same nominal rate produce different actual yields. The <strong>effective annual rate</strong> tells you the true annual return:</p>
\\[\\text{EAR} = \\left(1 + \\frac{r}{n}\\right)^n - 1\\]

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Compare: 6% compounded monthly vs. 5.9% compounded daily. Which gives a higher effective annual rate?</p>
<p><strong>Solution.</strong></p>
<ul>
<li>6% monthly: EAR \\(= (1 + 0.06/12)^{12} - 1 = (1.005)^{12} - 1 \\approx 0.0617 = 6.17\\%\\)</li>
<li>5.9% daily: EAR \\(= (1 + 0.059/365)^{365} - 1 \\approx 0.0608 = 6.08\\%\\)</li>
</ul>
<p>The 6% monthly rate gives a higher effective annual rate.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-doubling-time"></div>
`,
            visualizations: [
                {
                    id: 'viz-compound-interest',
                    title: 'Compound Interest Calculator',
                    description: 'Adjust principal, rate, and compounding frequency. Compare different compounding methods side by side.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 380 });
                        var P = 1000, r = 0.06, n = 12;

                        VizEngine.createSlider(controls, 'rate r (%)', 1, 15, r * 100, 1, function(v) { r = v / 100; });
                        VizEngine.createSlider(controls, 'compound/yr n', 1, 365, n, 1, function(v) { n = Math.round(v); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var tMax = 30;
                            var plotL = 70, plotR = W - 20, plotB = H - 50, plotT = 60;
                            var plotW2 = plotR - plotL, plotH2 = plotB - plotT;

                            // Compute max y
                            var yMaxVal = P * Math.exp(r * tMax);
                            var yMax = Math.ceil(yMaxVal / 1000) * 1000;

                            function sx(t) { return plotL + (t / tMax) * plotW2; }
                            function sy(y) { return plotB - (y / yMax) * plotH2; }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotB); ctx.lineTo(plotR, plotB); ctx.stroke();

                            // Grid
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var t = 0; t <= tMax; t += 5) {
                                ctx.fillText(t + 'yr', sx(t), plotB + 15);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.4;
                                ctx.beginPath(); ctx.moveTo(sx(t), plotB); ctx.lineTo(sx(t), plotT); ctx.stroke();
                            }
                            ctx.textAlign = 'right';
                            for (var yy = 0; yy <= yMax; yy += Math.max(1000, Math.round(yMax / 5 / 1000) * 1000)) {
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('$' + (yy / 1000).toFixed(0) + 'k', plotL - 5, sy(yy) + 4);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.4;
                                ctx.beginPath(); ctx.moveTo(plotL, sy(yy)); ctx.lineTo(plotR, sy(yy)); ctx.stroke();
                            }

                            // Simple interest (linear)
                            ctx.strokeStyle = viz.colors.text + '55'; ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 4]);
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var ti = tMax * i / 200;
                                var yi = P * (1 + r * ti);
                                i === 0 ? ctx.moveTo(sx(ti), sy(yi)) : ctx.lineTo(sx(ti), sy(yi));
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Periodic compound
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var j = 0; j <= 300; j++) {
                                var tj = tMax * j / 300;
                                var yj = P * Math.pow(1 + r / n, n * tj);
                                j === 0 ? ctx.moveTo(sx(tj), sy(yj)) : ctx.lineTo(sx(tj), sy(yj));
                            }
                            ctx.stroke();

                            // Continuous compound
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var k = 0; k <= 300; k++) {
                                var tk = tMax * k / 300;
                                var yk = P * Math.exp(r * tk);
                                k === 0 ? ctx.moveTo(sx(tk), sy(yk)) : ctx.lineTo(sx(tk), sy(yk));
                            }
                            ctx.stroke();

                            // Final values at t=30
                            var finalPeriodic = P * Math.pow(1 + r / n, n * tMax);
                            var finalContinuous = P * Math.exp(r * tMax);
                            var finalSimple = P * (1 + r * tMax);

                            // Labels
                            ctx.textAlign = 'center';
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText('P = $' + P + ',  r = ' + (r * 100).toFixed(0) + '%,  n = ' + n + '/yr', W / 2, 18);

                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('Continuous: $' + finalContinuous.toFixed(0), W / 2 + 120, 38);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Periodic (n=' + n + '): $' + finalPeriodic.toFixed(0), W / 2 - 10, 38);
                            ctx.fillStyle = viz.colors.text + '88';
                            ctx.fillText('Simple (linear): $' + finalSimple.toFixed(0), W / 2 - 10, 52);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-doubling-time',
                    title: 'Rule of 72 Visualizer',
                    description: 'Adjust the interest rate and see how long it takes to double your money. Compare the Rule of 72 estimate with the exact answer.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, height: 300 });
                        var rate = 6;

                        VizEngine.createSlider(controls, 'rate (%)', 1, 20, rate, 1, function(v) { rate = v; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            var r = rate / 100;
                            var exactDouble = Math.log(2) / Math.log(1 + r);
                            var rule72 = 72 / rate;
                            var exactCont = Math.log(2) / r;

                            // Bar chart
                            var barY = H / 2;
                            var barH = 40;
                            var maxTime = Math.max(exactDouble, rule72, exactCont, 20);
                            var barScale = (W - 200) / maxTime;

                            // Exact annual
                            var w1 = exactDouble * barScale;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(150, barY - barH - 10, w1, barH);
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText(exactDouble.toFixed(2) + ' years', 155 + w1, barY - barH + 15);

                            // Rule of 72
                            var w2 = rule72 * barScale;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(150, barY + 10, w2, barH);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText(rule72.toFixed(1) + ' years', 155 + w2, barY + 35);

                            // Continuous
                            var w3 = exactCont * barScale;
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillRect(150, barY + barH + 20, w3, barH);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText(exactCont.toFixed(2) + ' years', 155 + w3, barY + barH + 45);

                            // Labels on left
                            ctx.textAlign = 'right'; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Exact (annual)', 140, barY - barH + 15);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Rule of 72', 140, barY + 35);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('Continuous', 140, barY + barH + 45);

                            // Title
                            ctx.textAlign = 'center';
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.fillText('Doubling time at ' + rate + '% interest', W / 2, 25);

                            // Error
                            var error = Math.abs(rule72 - exactDouble);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = error < 1 ? viz.colors.green : viz.colors.yellow;
                            ctx.fillText('Rule of 72 error: ' + error.toFixed(2) + ' years', W / 2, H - 15);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'You invest $2,000 at 5% annual interest compounded quarterly for 8 years. Find the final amount.',
                    hint: '\\(n = 4\\), so use \\(A = 2000(1 + 0.05/4)^{4 \\cdot 8}\\).',
                    solution: '\\(A = 2000(1.0125)^{32} \\approx 2000 \\times 1.4881 \\approx \\$2{,}976.22\\).'
                },
                {
                    question: 'How much should you invest now (at 4% continuous compounding) to have $10,000 in 15 years?',
                    hint: 'Solve \\(10000 = Pe^{0.04 \\times 15}\\) for \\(P\\).',
                    solution: '\\(P = 10000 \\cdot e^{-0.6} \\approx 10000 \\times 0.5488 \\approx \\$5{,}488.12\\).'
                },
                {
                    question: 'Use the Rule of 72 to estimate: at 8% interest, how long to double your money? Compare with the exact answer.',
                    hint: 'Rule of 72: \\(72/8 = 9\\) years. Exact: solve \\(2 = (1.08)^t\\).',
                    solution: 'Rule of 72: \\(72/8 = 9\\) years. Exact: \\(t = \\frac{\\ln 2}{\\ln 1.08} \\approx \\frac{0.693}{0.077} \\approx 9.01\\) years. The estimate is remarkably accurate.'
                },
                {
                    question: 'Compare: $1,000 at 12% for 30 years compounded (a) annually, (b) monthly, (c) continuously.',
                    hint: 'Use the three formulas with \\(P = 1000\\), \\(r = 0.12\\), \\(t = 30\\).',
                    solution: '(a) \\(1000(1.12)^{30} \\approx \\$29{,}960\\). (b) \\(1000(1.01)^{360} \\approx \\$35{,}950\\). (c) \\(1000e^{3.6} \\approx \\$36{,}598\\). More frequent compounding gives more, but the gap between monthly and continuous is small.'
                },
                {
                    question: 'A city doubles its population every 25 years. If it has 50,000 people now, write an exponential model and predict the population in 75 years.',
                    hint: 'If it doubles every 25 years: \\(P(t) = 50000 \\cdot 2^{t/25}\\).',
                    solution: '\\(P(t) = 50000 \\cdot 2^{t/25}\\). At \\(t = 75\\): \\(P(75) = 50000 \\cdot 2^3 = 50000 \\cdot 8 = 400{,}000\\).'
                }
            ]
        }
    ]
});
