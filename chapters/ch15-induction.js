// === Chapter 15: Mathematical Induction ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch15',
    number: 15,
    title: 'Mathematical Induction',
    subtitle: 'A chain of dominoes: proving statements for all natural numbers',
    sections: [
        // ============================================================
        // Section 1: The Principle of Induction
        // ============================================================
        {
            id: 'principle-of-induction',
            title: 'The Principle of Induction',
            content: `
<h2>The Principle of Induction</h2>

<p>How can you prove that a statement is true for <em>every</em> natural number? You cannot check infinitely many cases one by one. <strong>Mathematical induction</strong> provides an elegant shortcut.</p>

<div class="env-block definition">
<div class="env-label">Principle of Mathematical Induction</div>
<p>Let \\(P(n)\\) be a statement about the natural number \\(n\\). If:</p>
<ol>
<li><strong>Base case:</strong> \\(P(1)\\) is true, and</li>
<li><strong>Inductive step:</strong> for every \\(k \\ge 1\\), \\(P(k) \\Rightarrow P(k+1)\\),</li>
</ol>
<p>then \\(P(n)\\) is true for all \\(n \\ge 1\\).</p>
</div>

<p>Think of it as an infinite row of dominoes. If you can:</p>
<ul>
<li>knock over the first domino (base case), and</li>
<li>show that whenever any domino falls, the next one also falls (inductive step),</li>
</ul>
<p>then <em>all</em> dominoes will fall.</p>

<div class="env-block example">
<div class="env-label">Example 15.1 — Sum of first n natural numbers</div>
<p>Prove: \\(\\displaystyle\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}\\) for all \\(n \\ge 1\\).</p>
<p><strong>Base case (\\(n=1\\)):</strong> LHS \\(= 1\\). RHS \\(= \\frac{1 \\cdot 2}{2} = 1\\). True.</p>
<p><strong>Inductive step:</strong> Assume \\(\\sum_{k=1}^{m} k = \\frac{m(m+1)}{2}\\). Then</p>
\\[\\sum_{k=1}^{m+1} k = \\frac{m(m+1)}{2} + (m+1) = \\frac{m(m+1) + 2(m+1)}{2} = \\frac{(m+1)(m+2)}{2}.\\]
<p>This is exactly the formula with \\(n = m+1\\). By induction, the formula holds for all \\(n \\ge 1\\). \\(\\square\\)</p>
</div>

<p>The key idea in the inductive step: you <strong>assume</strong> the statement for \\(n = k\\) (the "inductive hypothesis") and then <strong>prove</strong> it for \\(n = k+1\\).</p>

<h3>The Three-Step Template</h3>

<p>Every induction proof follows the same structure:</p>
<ol>
<li><strong>State</strong> the proposition \\(P(n)\\) clearly.</li>
<li><strong>Base case:</strong> Verify \\(P\\) at the starting value (usually \\(n = 1\\) or \\(n = 0\\)).</li>
<li><strong>Inductive step:</strong> Write "Assume \\(P(k)\\) holds for some \\(k \\ge 1\\)." Then show \\(P(k+1)\\) follows. Conclude by induction.</li>
</ol>

<div class="env-block definition">
<div class="env-label">Definition 15.1 — Well-Ordering Principle</div>
<p>Every nonempty set of positive integers has a smallest element. This principle is logically equivalent to induction and is sometimes used as an alternative proof strategy.</p>
</div>

<div class="viz-placeholder" data-viz="domino-viz"></div>
<div class="viz-placeholder" data-viz="induction-sum-viz"></div>
`,
            visualizations: [
                {
                    id: 'domino-viz',
                    title: 'Domino Animation: Induction in Action',
                    description: 'Watch the dominoes fall one by one. The base case knocks over domino 1, and each falling domino triggers the next (the inductive step).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 300,
                            scale: 30, originX: 40, originY: 250
                        });
                        var nDom = 12;
                        var fallProgress = [];
                        var animating = false;
                        var startTime = 0;
                        var speed = 1.0;

                        for (var i = 0; i < nDom; i++) fallProgress[i] = 0;

                        function drawScene(t) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var spacing = (viz.width - 80) / nDom;
                            var domW = spacing * 0.25;
                            var domH = 80;

                            // Ground
                            ctx.fillStyle = viz.colors.grid;
                            ctx.fillRect(0, viz.originY, viz.width, viz.height - viz.originY);
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(0, viz.originY);
                            ctx.lineTo(viz.width, viz.originY);
                            ctx.stroke();

                            if (animating && t > 0) {
                                var elapsed = (t - startTime) / 1000 * speed;
                                for (var i = 0; i < nDom; i++) {
                                    var delay = i * 0.3;
                                    var frac = Math.max(0, Math.min(1, (elapsed - delay) / 0.25));
                                    fallProgress[i] = frac;
                                }
                            }

                            for (var i = 0; i < nDom; i++) {
                                var cx = 60 + i * spacing;
                                var angle = fallProgress[i] * Math.PI / 2;
                                var color;
                                if (fallProgress[i] >= 1) {
                                    color = viz.colors.green;
                                } else if (fallProgress[i] > 0) {
                                    color = viz.colors.orange;
                                } else {
                                    color = viz.colors.blue;
                                }

                                ctx.save();
                                ctx.translate(cx, viz.originY);
                                ctx.rotate(angle);

                                // Domino rectangle
                                ctx.fillStyle = color + 'cc';
                                ctx.fillRect(-domW / 2, -domH, domW, domH);
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 1.5;
                                ctx.strokeRect(-domW / 2, -domH, domW, domH);

                                // Label
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(i + 1, 0, -domH / 2);

                                ctx.restore();
                            }

                            // Legend
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Base case: push domino 1', 10, 10);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Inductive step: each domino knocks over the next', 10, 28);

                            var allFallen = fallProgress[nDom - 1] >= 1;
                            if (allFallen) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('P(n) is true for all n!', 10, 50);
                            }
                        }

                        function startAnim() {
                            if (animating) {
                                viz.stopAnimation();
                                animating = false;
                            }
                            for (var i = 0; i < nDom; i++) fallProgress[i] = 0;
                            animating = true;
                            startTime = 0;
                            viz.animate(function(t) {
                                if (startTime === 0) startTime = t;
                                drawScene(t);
                            });
                        }

                        function reset() {
                            viz.stopAnimation();
                            animating = false;
                            for (var i = 0; i < nDom; i++) fallProgress[i] = 0;
                            drawScene(0);
                        }

                        VizEngine.createButton(controls, 'Start Induction', startAnim);
                        VizEngine.createButton(controls, 'Reset', reset);
                        VizEngine.createSlider(controls, 'Speed', 0.3, 3, 1, 0.1, function(v) { speed = v; });

                        drawScene(0);
                        return viz;
                    }
                },
                {
                    id: 'induction-sum-viz',
                    title: 'Visual Proof: Sum of 1 to n',
                    description: 'See why \\(1+2+\\cdots+n = \\frac{n(n+1)}{2}\\). The staircase of squares can be doubled and rearranged into an \\(n \\times (n+1)\\) rectangle.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 360,
                            scale: 30, originX: 40, originY: 320
                        });
                        var N = 6;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var cellSize = Math.min(40, (viz.width - 80) / (N + 2));

                            var startX = 60;
                            var startY = viz.originY - 20;

                            // Draw staircase (original)
                            for (var col = 0; col < N; col++) {
                                for (var row = 0; row <= col; row++) {
                                    var x = startX + col * cellSize;
                                    var y = startY - (row + 1) * cellSize;
                                    ctx.fillStyle = viz.colors.blue + '88';
                                    ctx.fillRect(x, y, cellSize - 1, cellSize - 1);
                                    ctx.strokeStyle = viz.colors.blue;
                                    ctx.lineWidth = 0.5;
                                    ctx.strokeRect(x, y, cellSize - 1, cellSize - 1);
                                }
                            }

                            // Draw complement (flipped staircase)
                            for (var col = 0; col < N; col++) {
                                for (var row = col + 1; row <= N; row++) {
                                    var x = startX + col * cellSize;
                                    var y = startY - (row + 1) * cellSize;
                                    if (row <= N) {
                                        ctx.fillStyle = viz.colors.orange + '55';
                                        ctx.fillRect(x, y, cellSize - 1, cellSize - 1);
                                        ctx.strokeStyle = viz.colors.orange + '88';
                                        ctx.lineWidth = 0.5;
                                        ctx.strokeRect(x, y, cellSize - 1, cellSize - 1);
                                    }
                                }
                            }

                            // Rectangle outline
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(startX, startY - (N + 1) * cellSize, N * cellSize, (N + 1) * cellSize);

                            // Dimensions
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('n = ' + N, startX + N * cellSize / 2, startY + 5);

                            ctx.save();
                            ctx.translate(startX - 10, startY - (N + 1) * cellSize / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('n+1 = ' + (N + 1), 0, 0);
                            ctx.restore();

                            // Formula
                            var sum = N * (N + 1) / 2;
                            ctx.fillStyle = viz.colors.white; ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('Blue cells = 1+2+...+' + N + ' = ' + sum, startX + N * cellSize + 20, 20);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Orange + Blue = n(n+1) = ' + (N * (N + 1)), startX + N * cellSize + 20, 42);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('So sum = n(n+1)/2 = ' + sum, startX + N * cellSize + 20, 64);
                        }

                        VizEngine.createSlider(controls, 'n', 2, 10, 6, 1, function(v) { N = Math.round(v); draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove by induction: \\(\\sum_{k=1}^{n} (2k-1) = n^2\\).',
                    hint: 'Base case: \\(n=1\\). Inductive step: add \\(2(m+1)-1 = 2m+1\\) to both sides.',
                    solution: '<p><strong>Base case:</strong> \\(2(1)-1 = 1 = 1^2\\). True.</p><p><strong>Inductive step:</strong> Assume \\(\\sum_{k=1}^{m}(2k-1) = m^2\\). Then \\(\\sum_{k=1}^{m+1}(2k-1) = m^2 + 2(m+1) - 1 = m^2 + 2m + 1 = (m+1)^2\\). \\(\\square\\)</p>'
                },
                {
                    question: 'Why does induction fail if you skip the base case? Give an example.',
                    hint: 'Consider the (false) statement "\\(n^2 < n\\) for all \\(n \\ge 1\\)." Can you show the inductive step still works?',
                    solution: 'The inductive step might be vacuously true or only work conditionally. For instance, "all natural numbers are greater than 1000" satisfies the inductive step (if \\(k > 1000\\) then \\(k+1 > 1000\\)), but the base case \\(P(1)\\) fails. Without the base case, the chain of dominoes never starts.'
                },
                {
                    question: 'Prove: \\(1^2 + 2^2 + \\cdots + n^2 = \\frac{n(n+1)(2n+1)}{6}\\).',
                    hint: 'In the inductive step, add \\((m+1)^2\\) and simplify the fraction.',
                    solution: '<p><strong>Base case:</strong> \\(1 = \\frac{1 \\cdot 2 \\cdot 3}{6} = 1\\). True.</p><p><strong>Inductive step:</strong> Assume the formula holds for \\(m\\). Then \\(\\frac{m(m+1)(2m+1)}{6} + (m+1)^2 = \\frac{(m+1)[m(2m+1)+6(m+1)]}{6} = \\frac{(m+1)(2m^2+7m+6)}{6} = \\frac{(m+1)(m+2)(2m+3)}{6}\\). This matches the formula with \\(n=m+1\\). \\(\\square\\)</p>'
                },
                {
                    question: 'Prove: \\(2^n > n\\) for all \\(n \\ge 1\\).',
                    hint: 'Inductive step: \\(2^{k+1} = 2 \\cdot 2^k > 2k\\). Show \\(2k \\ge k+1\\).',
                    solution: '<p><strong>Base case:</strong> \\(2^1 = 2 > 1\\). True.</p><p><strong>Inductive step:</strong> Assume \\(2^k > k\\). Then \\(2^{k+1} = 2 \\cdot 2^k > 2k \\ge k + 1\\) (since \\(k \\ge 1\\)). \\(\\square\\)</p>'
                }
            ]
        },

        // ============================================================
        // Section 2: Induction Proofs
        // ============================================================
        {
            id: 'induction-proofs',
            title: 'Induction Proofs',
            content: `
<h2>More Induction Proofs</h2>

<p>Induction applies to many types of statements: summation formulas, inequalities, divisibility, and more. The strategy is always the same: verify the base, then bridge from \\(k\\) to \\(k+1\\).</p>

<div class="env-block example">
<div class="env-label">Example 15.2 — Divisibility</div>
<p>Prove: \\(3^n - 1\\) is divisible by 2 for all \\(n \\ge 1\\).</p>
<p><strong>Base case:</strong> \\(3^1 - 1 = 2\\), which is divisible by 2.</p>
<p><strong>Inductive step:</strong> Assume \\(2 \\mid (3^k - 1)\\), i.e., \\(3^k - 1 = 2m\\) for some integer \\(m\\). Then</p>
\\[3^{k+1} - 1 = 3 \\cdot 3^k - 1 = 3(2m + 1) - 1 = 6m + 2 = 2(3m + 1),\\]
<p>which is divisible by 2. \\(\\square\\)</p>
</div>

<div class="env-block example">
<div class="env-label">Example 15.3 — Inequality</div>
<p>Prove: \\(n! > 2^n\\) for all \\(n \\ge 4\\).</p>
<p><strong>Base case (\\(n=4\\)):</strong> \\(4! = 24 > 16 = 2^4\\). True.</p>
<p><strong>Inductive step:</strong> Assume \\(k! > 2^k\\) for some \\(k \\ge 4\\). Then</p>
\\[(k+1)! = (k+1) \\cdot k! > (k+1) \\cdot 2^k > 2 \\cdot 2^k = 2^{k+1},\\]
<p>since \\(k+1 \\ge 5 > 2\\). \\(\\square\\)</p>
</div>

<div class="env-block example">
<div class="env-label">Example 15.4 — Geometric Formula</div>
<p>Prove: \\(\\sum_{k=0}^{n} r^k = \\frac{1-r^{n+1}}{1-r}\\) for \\(r \\neq 1\\).</p>
<p><strong>Base case (\\(n=0\\)):</strong> LHS \\(= 1\\). RHS \\(= \\frac{1-r}{1-r} = 1\\). True.</p>
<p><strong>Inductive step:</strong> Assume it holds for \\(n = m\\). Then</p>
\\[\\sum_{k=0}^{m+1} r^k = \\frac{1-r^{m+1}}{1-r} + r^{m+1} = \\frac{1-r^{m+1}+r^{m+1}(1-r)}{1-r} = \\frac{1-r^{m+2}}{1-r}. \\quad \\square\\]
</div>

<div class="env-block example">
<div class="env-label">Example 15.4b — An Inequality with Powers</div>
<p>Prove: \\((1 + x)^n \\ge 1 + nx\\) for all \\(n \\ge 1\\) and \\(x \\ge -1\\) (Bernoulli's inequality).</p>
<p><strong>Base case:</strong> \\((1+x)^1 = 1 + x \\ge 1 + x\\). True.</p>
<p><strong>Inductive step:</strong> Assume \\((1+x)^k \\ge 1 + kx\\). Then</p>
\\[(1+x)^{k+1} = (1+x)(1+x)^k \\ge (1+x)(1+kx) = 1 + (k+1)x + kx^2 \\ge 1 + (k+1)x,\\]
<p>since \\(kx^2 \\ge 0\\). \\(\\square\\)</p>
</div>

<h3>Common Mistakes in Induction</h3>

<p>Be careful with these pitfalls:</p>
<ul>
<li><strong>Wrong base case:</strong> Always check that the base case matches the starting value of the claim. If the claim is for \\(n \\ge 4\\), verify \\(n = 4\\), not \\(n = 1\\).</li>
<li><strong>Circular reasoning:</strong> In the inductive step, you must <em>assume</em> \\(P(k)\\) and <em>derive</em> \\(P(k+1)\\). Do not assume \\(P(k+1)\\) is true.</li>
<li><strong>Missing direction:</strong> The inductive step proves the implication \\(P(k) \\Rightarrow P(k+1)\\), not the reverse.</li>
<li><strong>Forgetting to use the hypothesis:</strong> The inductive step must actually invoke \\(P(k)\\) somewhere. If you prove \\(P(k+1)\\) without ever using \\(P(k)\\), you do not need induction at all.</li>
</ul>

<div class="env-block example">
<div class="env-label">Example 15.4c — A Common False Proof</div>
<p>Consider the (false) claim: "All horses are the same color." The base case \\(n = 1\\) is trivially true. The inductive step tries to use overlapping subsets, but fails at \\(n = 1 \\to n = 2\\) because two sets of size 1 need not overlap. This illustrates why you must carefully check that the inductive step works at every boundary case.</p>
</div>

<div class="viz-placeholder" data-viz="induction-step-viz"></div>
`,
            visualizations: [
                {
                    id: 'induction-step-viz',
                    title: 'Induction Step Visualizer',
                    description: 'See how the sum \\(1+2+\\cdots+k\\) grows to \\(1+2+\\cdots+(k+1)\\). The green bar shows the new term being added, and the formula updates.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 380,
                            scale: 20, originX: 40, originY: 330
                        });
                        var k = 5;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var maxK = k + 1;
                            var cellH = (viz.originY - 60) / (maxK * (maxK + 1) / 2) * maxK;
                            if (cellH > 30) cellH = 30;
                            var barW = (viz.width - 80) / (maxK + 1);

                            // Axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(30, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();

                            // Draw bars for 1..k
                            var sumK = 0;
                            for (var n = 1; n <= k; n++) {
                                sumK += n;
                                var bx = 30 + (n - 1) * barW + 5;
                                var bh = n * cellH;
                                ctx.fillStyle = viz.colors.blue + '88';
                                ctx.fillRect(bx, viz.originY - bh, barW - 10, bh);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(bx, viz.originY - bh, barW - 10, bh);
                                ctx.fillStyle = viz.colors.white; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                                ctx.fillText(n, bx + (barW - 10) / 2, viz.originY - bh - 3);
                            }

                            // Draw bar for k+1 (highlighted)
                            var newTerm = k + 1;
                            var bx2 = 30 + k * barW + 5;
                            var bh2 = newTerm * cellH;
                            ctx.fillStyle = viz.colors.green + 'aa';
                            ctx.fillRect(bx2, viz.originY - bh2, barW - 10, bh2);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(bx2, viz.originY - bh2, barW - 10, bh2);
                            ctx.fillStyle = viz.colors.green; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('+' + newTerm, bx2 + (barW - 10) / 2, viz.originY - bh2 - 3);

                            // Labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var n = 1; n <= maxK; n++) {
                                var lx = 30 + (n - 1) * barW + barW / 2;
                                ctx.fillText('n=' + n, lx, viz.originY + 5);
                            }

                            // Formulas
                            var sumK1 = sumK + newTerm;
                            var formulaK = k + '(' + k + '+1)/2 = ' + (k * (k + 1) / 2);
                            var formulaK1 = (k + 1) + '(' + (k + 1) + '+1)/2 = ' + ((k + 1) * (k + 2) / 2);

                            ctx.fillStyle = viz.colors.blue; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('Assume: S_k = ' + formulaK, 40, 10);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('Prove: S_{k+1} = S_k + (k+1) = ' + sumK + ' + ' + newTerm + ' = ' + sumK1, 40, 30);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Formula gives: ' + formulaK1, 40, 50);
                            if (sumK1 === (k + 1) * (k + 2) / 2) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('\u2713 Match!', 420, 50);
                            }
                        }

                        VizEngine.createSlider(controls, 'k', 1, 12, 5, 1, function(v) { k = Math.round(v); draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove by induction: \\(6 \\mid (n^3 - n)\\) for all \\(n \\ge 1\\).',
                    hint: '\\((k+1)^3 - (k+1) = k^3 + 3k^2 + 3k + 1 - k - 1 = (k^3 - k) + 3k(k+1)\\). Note that \\(k(k+1)\\) is always even.',
                    solution: '<p><strong>Base case:</strong> \\(1^3 - 1 = 0\\), divisible by 6.</p><p><strong>Inductive step:</strong> \\((k+1)^3 - (k+1) = (k^3 - k) + 3k(k+1)\\). By hypothesis, \\(6 \\mid (k^3 - k)\\). Since \\(k(k+1)\\) is even, \\(3k(k+1)\\) is divisible by 6. Hence their sum is divisible by 6. \\(\\square\\)</p>'
                },
                {
                    question: 'Prove: \\(\\sum_{k=1}^{n} k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2\\).',
                    hint: 'In the inductive step, add \\((m+1)^3\\) to \\([m(m+1)/2]^2\\).',
                    solution: '<p><strong>Base case:</strong> \\(1 = [1 \\cdot 2/2]^2 = 1\\). True.</p><p><strong>Inductive step:</strong> \\(\\left[\\frac{m(m+1)}{2}\\right]^2 + (m+1)^3 = (m+1)^2\\left[\\frac{m^2}{4} + (m+1)\\right] = (m+1)^2 \\cdot \\frac{m^2+4m+4}{4} = \\left[\\frac{(m+1)(m+2)}{2}\\right]^2\\). \\(\\square\\)</p>'
                },
                {
                    question: 'Prove: \\(n^2 \\le 2^n\\) for all \\(n \\ge 0\\) except \\(n = 3\\). (Verify base cases \\(n = 0, 1, 2, 4\\) and use induction for \\(n \\ge 4\\).)',
                    hint: 'For \\(n \\ge 4\\): \\((k+1)^2 = k^2 + 2k + 1 \\le 2^k + 2k + 1\\). Show \\(2k+1 \\le 2^k\\) for \\(k \\ge 3\\).',
                    solution: '<p>For \\(n=3\\): \\(9 > 8\\), so it fails. Verify \\(n=0,1,2,4\\): \\(0 \\le 1\\), \\(1 \\le 2\\), \\(4 \\le 4\\), \\(16 \\le 16\\).</p><p><strong>Inductive step (\\(k \\ge 4\\)):</strong> \\((k+1)^2 = k^2 + 2k + 1 \\le 2^k + 2k + 1 \\le 2^k + 2^k = 2^{k+1}\\), since \\(2k+1 \\le 2^k\\) for \\(k \\ge 3\\) (check: \\(7 \\le 8, 9 \\le 16, \\ldots\\)). \\(\\square\\)</p>'
                },
                {
                    question: 'Prove: for \\(n \\ge 1\\), the number \\(4^n + 6n - 1\\) is divisible by 9.',
                    hint: 'Write \\(4^{k+1} = 4 \\cdot 4^k\\) and use the hypothesis \\(4^k = 9m - 6k + 1\\).',
                    solution: '<p><strong>Base case:</strong> \\(4 + 6 - 1 = 9\\), divisible by 9.</p><p><strong>Inductive step:</strong> Assume \\(9 \\mid (4^k + 6k - 1)\\), so \\(4^k = 9m - 6k + 1\\). Then \\(4^{k+1} + 6(k+1) - 1 = 4(9m - 6k + 1) + 6k + 5 = 36m - 18k + 9 = 9(4m - 2k + 1)\\), divisible by 9. \\(\\square\\)</p>'
                }
            ]
        },

        // ============================================================
        // Section 3: Strong Induction
        // ============================================================
        {
            id: 'strong-induction',
            title: 'Strong Induction',
            content: `
<h2>Strong Induction</h2>

<p>Sometimes the inductive step requires knowing not just \\(P(k)\\), but all of \\(P(1), P(2), \\ldots, P(k)\\). This variant is called <strong>strong induction</strong> (or <strong>complete induction</strong>).</p>

<div class="env-block definition">
<div class="env-label">Principle of Strong Induction</div>
<p>Let \\(P(n)\\) be a statement about \\(n\\). If:</p>
<ol>
<li><strong>Base case(s):</strong> \\(P(1)\\) is true (possibly verify several initial cases), and</li>
<li><strong>Inductive step:</strong> for every \\(k \\ge 1\\), \\([P(1) \\wedge P(2) \\wedge \\cdots \\wedge P(k)] \\Rightarrow P(k+1)\\),</li>
</ol>
<p>then \\(P(n)\\) is true for all \\(n \\ge 1\\).</p>
</div>

<p>Strong induction is equivalent to ordinary induction in logical power. But it is more convenient when you need to refer back to cases other than the immediately preceding one.</p>

<h3>When to Use Strong Induction</h3>
<p>Use strong induction when:</p>
<ul>
<li>The recurrence involves more than one previous term (e.g., Fibonacci: \\(F_n = F_{n-1} + F_{n-2}\\)).</li>
<li>The proof needs to split \\(n\\) into parts whose sizes you cannot control (e.g., factoring a composite number).</li>
<li>Multiple base cases are needed because the recurrence "reaches back" several steps.</li>
</ul>

<div class="env-block example">
<div class="env-label">Example 15.5 — Fundamental Theorem of Arithmetic (existence part)</div>
<p>Every integer \\(n \\ge 2\\) can be written as a product of primes.</p>
<p><strong>Base case:</strong> \\(n = 2\\) is prime, so it is already a product of primes (just one factor).</p>
<p><strong>Inductive step:</strong> Assume every integer from 2 to \\(k\\) can be factored into primes. Consider \\(k+1\\).</p>
<ul>
<li>If \\(k+1\\) is prime, done.</li>
<li>If \\(k+1\\) is composite, write \\(k+1 = ab\\) where \\(2 \\le a, b \\le k\\). By the strong inductive hypothesis, both \\(a\\) and \\(b\\) can be written as products of primes. Hence \\(k+1\\) can too. \\(\\square\\)</li>
</ul>
</div>

<div class="env-block example">
<div class="env-label">Example 15.6 — Fibonacci Bound</div>
<p>Define \\(F_1 = 1, F_2 = 1, F_n = F_{n-1} + F_{n-2}\\). Prove \\(F_n \\le 2^n\\) for all \\(n \\ge 1\\).</p>
<p><strong>Base cases:</strong> \\(F_1 = 1 \\le 2\\), \\(F_2 = 1 \\le 4\\).</p>
<p><strong>Inductive step:</strong> Assume \\(F_j \\le 2^j\\) for all \\(j \\le k\\) where \\(k \\ge 2\\). Then</p>
\\[F_{k+1} = F_k + F_{k-1} \\le 2^k + 2^{k-1} = 2^{k-1}(2 + 1) = 3 \\cdot 2^{k-1} \\le 2 \\cdot 2^k = 2^{k+1}. \\quad \\square\\]
</div>

<div class="viz-placeholder" data-viz="strong-induction-viz"></div>
`,
            visualizations: [
                {
                    id: 'strong-induction-viz',
                    title: 'Strong Induction: All Previous Cases',
                    description: 'In strong induction, proving \\(P(k+1)\\) can use any of \\(P(1), \\ldots, P(k)\\). The arrows show which previous cases feed into the current proof.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 320,
                            scale: 25, originX: 40, originY: 260
                        });
                        var N = 8;
                        var highlight = 6;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var spacing = (viz.width - 80) / N;
                            var boxW = spacing * 0.6;
                            var boxH = 40;
                            var baseY = viz.originY - 40;

                            for (var i = 1; i <= N; i++) {
                                var cx = 50 + (i - 1) * spacing + spacing / 2;
                                var cy = baseY;
                                var isHighlight = (i === highlight);
                                var isUsed = (i < highlight);

                                // Box
                                var color = isHighlight ? viz.colors.green : (isUsed ? viz.colors.blue : viz.colors.text + '44');
                                ctx.fillStyle = color + (isHighlight ? '44' : '22');
                                ctx.fillRect(cx - boxW / 2, cy - boxH / 2, boxW, boxH);
                                ctx.strokeStyle = color;
                                ctx.lineWidth = isHighlight ? 2.5 : 1.5;
                                ctx.strokeRect(cx - boxW / 2, cy - boxH / 2, boxW, boxH);

                                // Label
                                ctx.fillStyle = isHighlight ? viz.colors.green : (isUsed ? viz.colors.blue : viz.colors.text);
                                ctx.font = (isHighlight ? 'bold ' : '') + '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText('P(' + i + ')', cx, cy);

                                // Check mark for proven cases
                                if (isUsed) {
                                    ctx.fillStyle = viz.colors.green;
                                    ctx.font = '14px -apple-system,sans-serif';
                                    ctx.fillText('\u2713', cx + boxW / 2 + 6, cy);
                                }
                            }

                            // Arrows from all previous to highlight
                            var targetX = 50 + (highlight - 1) * spacing + spacing / 2;
                            var targetY = baseY - boxH / 2;
                            for (var i = 1; i < highlight; i++) {
                                var srcX = 50 + (i - 1) * spacing + spacing / 2;
                                var srcY = baseY - boxH / 2;
                                // Curved arrow
                                var midY = srcY - 30 - (highlight - i) * 8;
                                ctx.strokeStyle = viz.colors.orange + '88';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(srcX, srcY);
                                ctx.quadraticCurveTo((srcX + targetX) / 2, midY, targetX, targetY);
                                ctx.stroke();

                                // Arrowhead
                                ctx.fillStyle = viz.colors.orange + '88';
                                ctx.beginPath();
                                ctx.moveTo(targetX, targetY);
                                ctx.lineTo(targetX - 5, targetY - 8);
                                ctx.lineTo(targetX + 5, targetY - 8);
                                ctx.closePath();
                                ctx.fill();
                            }

                            // Legend
                            ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('Strong induction: to prove P(' + highlight + '), use all of P(1),...,P(' + (highlight - 1) + ')', 10, 10);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Arrows show which cases feed into the proof', 10, 30);
                        }

                        VizEngine.createSlider(controls, 'Prove P(k)', 2, 10, 6, 1, function(v) { highlight = Math.round(v); N = Math.max(highlight + 1, 8); draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use strong induction to prove every integer \\(n \\ge 2\\) is divisible by some prime.',
                    hint: 'If \\(n\\) is prime, it divides itself. If composite, write \\(n = ab\\) with \\(a < n\\).',
                    solution: '<p><strong>Base case:</strong> \\(n=2\\) is prime and divides itself.</p><p><strong>Inductive step:</strong> Assume every integer from 2 to \\(k\\) is divisible by some prime. If \\(k+1\\) is prime, done. If \\(k+1 = ab\\) with \\(2 \\le a < k+1\\), then by hypothesis \\(a\\) is divisible by some prime \\(p\\). So \\(p \\mid a \\mid (k+1)\\). \\(\\square\\)</p>'
                },
                {
                    question: 'The Fibonacci sequence satisfies \\(F_n = F_{n-1} + F_{n-2}\\). Prove \\(F_n < 2^n\\) for all \\(n \\ge 1\\) using strong induction.',
                    hint: 'You need two base cases. Use \\(F_{k+1} = F_k + F_{k-1} < 2^k + 2^{k-1}\\).',
                    solution: '<p><strong>Base cases:</strong> \\(F_1 = 1 < 2\\), \\(F_2 = 1 < 4\\).</p><p><strong>Inductive step (\\(k \\ge 2\\)):</strong> \\(F_{k+1} = F_k + F_{k-1} < 2^k + 2^{k-1} = 2^{k-1}(2+1) = 3 \\cdot 2^{k-1} < 4 \\cdot 2^{k-1} = 2^{k+1}\\). \\(\\square\\)</p>'
                },
                {
                    question: 'Prove: every positive integer can be represented as a sum of distinct powers of 2 (binary representation).',
                    hint: 'If \\(n\\) is even, use \\(n/2\\). If \\(n\\) is odd, use \\((n-1)/2\\) plus the \\(2^0 = 1\\) term.',
                    solution: '<p><strong>Base case:</strong> \\(1 = 2^0\\).</p><p><strong>Inductive step:</strong> Assume all integers from 1 to \\(k\\) have such representations. If \\(k+1\\) is even, \\((k+1)/2 \\le k\\), so by hypothesis it equals \\(\\sum 2^{a_i}\\). Then \\(k+1 = \\sum 2^{a_i+1}\\), a sum of distinct powers. If \\(k+1\\) is odd, \\((k+1-1)/2 = k/2 \\le k\\), and \\(k+1 = 1 + 2 \\cdot (k/2)\\), again a sum of distinct powers (since doubling shifts all exponents up and 1 = \\(2^0\\) is new). \\(\\square\\)</p>'
                },
                {
                    question: 'Prove that \\(a_n = 5 \\cdot 3^n - 2 \\cdot 2^n\\) satisfies the recurrence \\(a_n = 5a_{n-1} - 6a_{n-2}\\) for \\(n \\ge 3\\), with \\(a_1 = 11\\) and \\(a_2 = 37\\).',
                    hint: 'Verify the base cases, then show \\(5a_{k} - 6a_{k-1}\\) gives \\(a_{k+1}\\) by substituting the closed form.',
                    solution: '<p><strong>Base cases:</strong> \\(a_1 = 15 - 4 = 11\\). \\(a_2 = 45 - 8 = 37\\). Both correct.</p><p><strong>Inductive step:</strong> \\(5a_k - 6a_{k-1} = 5(5 \\cdot 3^k - 2 \\cdot 2^k) - 6(5 \\cdot 3^{k-1} - 2 \\cdot 2^{k-1})\\) \\(= 25 \\cdot 3^k - 10 \\cdot 2^k - 10 \\cdot 3^k + 6 \\cdot 2^k = 15 \\cdot 3^k - 4 \\cdot 2^k = 5 \\cdot 3^{k+1} - 2 \\cdot 2^{k+1} = a_{k+1}\\). \\(\\square\\)</p>'
                },
                {
                    question: 'Define the sequence \\(a_1 = 1\\), \\(a_n = 2a_{\\lfloor n/2 \\rfloor} + 1\\) for \\(n \\ge 2\\). Use strong induction to show \\(a_n \\le 2n - 1\\) for all \\(n \\ge 1\\).',
                    hint: 'You need \\(a_{\\lfloor n/2 \\rfloor}\\) from the inductive hypothesis since \\(\\lfloor n/2 \\rfloor < n\\).',
                    solution: '<p><strong>Base case:</strong> \\(a_1 = 1 \\le 1 = 2(1)-1\\). True.</p><p><strong>Inductive step:</strong> Assume \\(a_j \\le 2j - 1\\) for all \\(j < n\\). Then \\(a_n = 2a_{\\lfloor n/2 \\rfloor} + 1 \\le 2(2\\lfloor n/2 \\rfloor - 1) + 1 = 4\\lfloor n/2 \\rfloor - 1 \\le 4 \\cdot n/2 - 1 = 2n - 1\\). \\(\\square\\)</p>'
                },
                {
                    question: 'Prove by strong induction: every integer \\(n \\ge 12\\) can be written as \\(n = 4a + 5b\\) for non-negative integers \\(a, b\\).',
                    hint: 'Check base cases \\(n = 12, 13, 14, 15\\). For the inductive step, use \\(n - 4\\).',
                    solution: '<p><strong>Base cases:</strong> \\(12 = 4(3)\\), \\(13 = 4(2)+5\\), \\(14 = 4(1)+5(2)\\), \\(15 = 5(3)\\).</p><p><strong>Inductive step:</strong> For \\(n \\ge 16\\), \\(n - 4 \\ge 12\\), so by hypothesis \\(n - 4 = 4a + 5b\\). Then \\(n = 4(a+1) + 5b\\). \\(\\square\\)</p>'
                }
            ]
        }
    ]
});
