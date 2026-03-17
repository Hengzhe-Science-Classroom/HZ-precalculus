// === Chapter 0: Real Numbers & Inequalities ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch00',
    number: 0,
    title: 'Real Numbers & Inequalities',
    subtitle: 'The number line, absolute value, and solving inequalities — the foundation for everything in precalculus',
    sections: [

        // ============================================================
        // SECTION 1: Number Line & Intervals
        // ============================================================
        {
            id: 'ch00-sec01',
            title: 'Number Line & Intervals',
            content: `
<h2>Number Line & Intervals</h2>

<div class="env-block intuition">
<div class="env-title">Why This Matters</div>
<div class="env-body"><p>Every equation you solve in precalculus boils down to finding numbers on the <strong>real number line</strong>. Understanding how to describe sets of numbers, using interval notation, is the language you will use throughout this course and into calculus.</p></div>
</div>

<h3>The Real Number Line</h3>
<p>The real numbers \\(\\mathbb{R}\\) can be visualized as points on an infinite line. Every point corresponds to exactly one real number, and every real number corresponds to exactly one point.</p>

<div class="env-block definition">
<div class="env-title">Definition (Interval Notation)</div>
<div class="env-body"><p>We describe subsets of \\(\\mathbb{R}\\) using <strong>interval notation</strong>:</p>
<ul>
<li><strong>Open interval</strong> \\((a, b) = \\{x \\in \\mathbb{R} : a < x < b\\}\\) — endpoints excluded</li>
<li><strong>Closed interval</strong> \\([a, b] = \\{x \\in \\mathbb{R} : a \\leq x \\leq b\\}\\) — endpoints included</li>
<li><strong>Half-open</strong> \\([a, b) = \\{x : a \\leq x < b\\}\\) or \\((a, b] = \\{x : a < x \\leq b\\}\\)</li>
<li><strong>Infinite intervals</strong>: \\((-\\infty, b)\\), \\([a, +\\infty)\\), \\((-\\infty, +\\infty) = \\mathbb{R}\\)</li>
</ul>
<p>On a number line, we draw a <strong>filled circle</strong> for an included endpoint and an <strong>open circle</strong> for an excluded endpoint.</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>The interval \\([-2, 3)\\) includes \\(-2\\) but excludes \\(3\\). On the number line, you shade from \\(-2\\) (filled dot) to \\(3\\) (open dot). Numbers like \\(-2, 0, 1, 2.999\\) are all in this interval, but \\(3\\) and \\(-2.1\\) are not.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-interval-explorer"></div>

<h3>Bounded vs. Unbounded Intervals</h3>
<p>An interval like \\([2, 5]\\) is <strong>bounded</strong>: it has finite length (\\(5 - 2 = 3\\)). An interval like \\([2, +\\infty)\\) is <strong>unbounded</strong>: it extends forever in one direction. The entire real line \\((-\\infty, +\\infty)\\) is unbounded in both directions.</p>

<div class="env-block remark">
<div class="env-title">Infinity Is Not a Number</div>
<div class="env-body"><p>We never write \\([a, \\infty]\\) with a bracket next to \\(\\infty\\). Infinity is not a real number, so it cannot be "included." Always use a parenthesis: \\([a, +\\infty)\\).</p></div>
</div>

<h3>Union and Intersection</h3>
<p>Sometimes a solution set has multiple pieces. The <strong>union</strong> \\(A \\cup B\\) means "in \\(A\\) or in \\(B\\) (or both)." The <strong>intersection</strong> \\(A \\cap B\\) means "in both \\(A\\) and \\(B\\)."</p>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>\\((-\\infty, -1) \\cup (2, \\infty)\\) describes all real numbers less than \\(-1\\) or greater than \\(2\\). The interval \\([-3, 4] \\cap [1, 7] = [1, 4]\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example (Overlapping Intervals)</div>
<div class="env-body"><p>Find \\((-2, 5) \\cup (3, 8)\\) and \\((-2, 5) \\cap (3, 8)\\).</p>
<p><strong>Solution.</strong> The union covers from \\(-2\\) to \\(8\\) (since the intervals overlap): \\((-2, 8)\\). The intersection is the overlap: \\((3, 5)\\).</p></div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-interval-explorer',
                    title: 'Interval Explorer',
                    description: 'Drag endpoints A and B and toggle open/closed to see interval notation update in real time.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originY: 120, height: 280 });
                        var ptA = viz.addDraggable('a', -2, 0, viz.colors.blue, 10);
                        var ptB = viz.addDraggable('b', 3, 0, viz.colors.teal, 10);
                        var leftClosed = true, rightClosed = false;

                        VizEngine.createButton(controls, 'Toggle left endpoint', function() {
                            leftClosed = !leftClosed;
                        });
                        VizEngine.createButton(controls, 'Toggle right endpoint', function() {
                            rightClosed = !rightClosed;
                        });

                        function snap(v) { return Math.round(v * 4) / 4; }

                        function draw() {
                            ptA.y = 0; ptB.y = 0;
                            ptA.x = Math.max(-6, Math.min(6, snap(ptA.x)));
                            ptB.x = Math.max(-6, Math.min(6, snap(ptB.x)));
                            var a = Math.min(ptA.x, ptB.x);
                            var b = Math.max(ptA.x, ptB.x);

                            viz.clear();
                            var ctx = viz.ctx;
                            var ly = viz.originY;

                            // Number line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(10, ly); ctx.lineTo(viz.width - 10, ly); ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var i = -6; i <= 6; i++) {
                                var sx = viz.originX + i * viz.scale;
                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(sx, ly - 5); ctx.lineTo(sx, ly + 5); ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(i, sx, ly + 10);
                            }

                            // Shaded interval
                            var sxA = viz.originX + a * viz.scale;
                            var sxB = viz.originX + b * viz.scale;
                            ctx.fillStyle = viz.colors.blue + '33';
                            ctx.fillRect(sxA, ly - 20, sxB - sxA, 40);

                            // Interval line
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 4;
                            ctx.beginPath(); ctx.moveTo(sxA, ly); ctx.lineTo(sxB, ly); ctx.stroke();

                            // Endpoints
                            ctx.lineWidth = 2;
                            // Left
                            if (leftClosed) {
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath(); ctx.arc(sxA, ly, 8, 0, Math.PI * 2); ctx.fill();
                            } else {
                                ctx.fillStyle = viz.colors.bg; ctx.strokeStyle = viz.colors.blue;
                                ctx.beginPath(); ctx.arc(sxA, ly, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                            }
                            // Right
                            if (rightClosed) {
                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath(); ctx.arc(sxB, ly, 8, 0, Math.PI * 2); ctx.fill();
                            } else {
                                ctx.fillStyle = viz.colors.bg; ctx.strokeStyle = viz.colors.teal;
                                ctx.beginPath(); ctx.arc(sxB, ly, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                            }

                            // Notation label
                            var lb = leftClosed ? '[' : '(';
                            var rb = rightClosed ? ']' : ')';
                            var label = lb + a.toFixed(2) + ', ' + b.toFixed(2) + rb;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 18px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('Interval: ' + label, viz.width / 2, 40);

                            // Set-builder
                            var ineqL = leftClosed ? ' \\u2264 x' : ' < x';
                            var ineqR = rightClosed ? ' \\u2264 ' : ' < ';
                            var setBuilder = '{x : ' + a.toFixed(2) + (leftClosed ? ' \u2264 ' : ' < ') + 'x' + (rightClosed ? ' \u2264 ' : ' < ') + b.toFixed(2) + '}';
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText(setBuilder, viz.width / 2, 70);

                            // Status labels
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('A = ' + a.toFixed(2) + (leftClosed ? ' (included)' : ' (excluded)'), viz.width / 2 - 100, viz.height - 50);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('B = ' + b.toFixed(2) + (rightClosed ? ' (included)' : ' (excluded)'), viz.width / 2 + 100, viz.height - 50);

                            // Length of interval
                            ctx.fillStyle = viz.colors.purple;
                            ctx.textAlign = 'center';
                            ctx.fillText('Length: |B - A| = ' + Math.abs(b - a).toFixed(2), viz.width / 2, viz.height - 25);

                            // Test point
                            var testX = (a + b) / 2;
                            var testSx = viz.originX + testX * viz.scale;
                            ctx.fillStyle = viz.colors.green + '88';
                            ctx.beginPath(); ctx.arc(testSx, ly, 4, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('midpoint: ' + testX.toFixed(2), testSx, ly - 30);

                            // Draw number classification boxes
                            var boxY = viz.height - 10;
                            var typeStr = leftClosed && rightClosed ? 'Closed' :
                                         !leftClosed && !rightClosed ? 'Open' :
                                         'Half-open';
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Type: ' + typeStr + ' interval', viz.width / 2, boxY);

                            // Draw containment check for specific integers
                            var checkY = ly + 50;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            var checkNums = [-5, -3, -1, 0, 1, 3, 5];
                            var checkStr = '';
                            for (var ci = 0; ci < checkNums.length; ci++) {
                                var cn = checkNums[ci];
                                var inInterval = false;
                                if (leftClosed && rightClosed) inInterval = cn >= a && cn <= b;
                                else if (!leftClosed && !rightClosed) inInterval = cn > a && cn < b;
                                else if (leftClosed && !rightClosed) inInterval = cn >= a && cn < b;
                                else inInterval = cn > a && cn <= b;
                                if (inInterval) checkStr += cn + ' ';
                            }
                            ctx.fillStyle = viz.colors.text;
                            ctx.textAlign = 'center';
                            ctx.fillText('Integers in interval: ' + (checkStr || 'none'), viz.width / 2, checkY);
                        }

                        ptA.onDrag = function() { draw(); };
                        ptB.onDrag = function() { draw(); };
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Determine whether each number is rational or irrational: (a) \\(\\frac{22}{7}\\), (b) \\(\\sqrt{49}\\), (c) \\(\\pi\\), (d) \\(0.\\overline{142857}\\).',
                    hint: 'A number is rational if it can be written as a fraction of integers. Repeating decimals are always rational.',
                    solution: '(a) \\(\\frac{22}{7}\\) is rational (it is a fraction of integers, though it is only an approximation to \\(\\pi\\)). (b) \\(\\sqrt{49} = 7\\), rational. (c) \\(\\pi\\) is irrational (proven by Lambert in 1761). (d) \\(0.\\overline{142857} = \\frac{1}{7}\\), rational.'
                },
                {
                    question: 'Write each set in interval notation: (a) all real numbers between \\(-1\\) and \\(5\\), including both endpoints; (b) all real numbers greater than \\(3\\).',
                    hint: '"Including both endpoints" means use square brackets. "Greater than 3" goes to infinity.',
                    solution: '(a) \\([-1, 5]\\). (b) \\((3, +\\infty)\\). Note that we always use a parenthesis (never bracket) next to \\(\\pm\\infty\\).'
                },
                {
                    question: 'Is \\(2.5\\) in the interval \\((2, 3]\\)? Is \\(2\\)?',
                    hint: 'Check whether each number satisfies the inequality \\(2 < x \\leq 3\\).',
                    solution: '\\(2.5\\) satisfies \\(2 < 2.5 \\leq 3\\), so yes. But \\(2\\) does not satisfy \\(2 < 2\\), so no.'
                },
                {
                    question: 'Find \\([-3, 2] \\cap (0, 5)\\) and \\([-3, 2] \\cup (0, 5)\\).',
                    hint: 'Intersection: numbers in BOTH sets. Union: numbers in EITHER set.',
                    solution: 'Intersection: \\((0, 2]\\) (numbers in both). Union: \\([-3, 5)\\) (numbers in either).'
                },
                {
                    question: 'Express the set \\(\\{x : x \\leq -1 \\text{ or } x > 4\\}\\) in interval notation.',
                    hint: 'Two separate pieces require a union \\(\\cup\\).',
                    solution: '\\((-\\infty, -1] \\cup (4, +\\infty)\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Absolute Value
        // ============================================================
        {
            id: 'ch00-sec02',
            title: 'Absolute Value',
            content: `
<h2>Absolute Value</h2>

<div class="env-block intuition">
<div class="env-title">Distance, Not Direction</div>
<div class="env-body"><p>Absolute value strips away the sign and tells you only <strong>how far</strong> a number is from zero. Think of it as the "magnitude" or "size" of a number. It comes up everywhere: distances, error bounds, and inequalities.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition (Absolute Value)</div>
<div class="env-body"><p>For any real number \\(x\\),
\\[|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}\\]
Geometrically, \\(|x|\\) is the distance from \\(x\\) to \\(0\\) on the number line.</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Remark</div>
<div class="env-body"><p>Be careful: \\(-x\\) does not mean "negative." If \\(x = -3\\), then \\(-x = 3\\), which is positive! The rule says: if \\(x\\) is already non-negative, keep it; if \\(x\\) is negative, flip the sign.</p></div>
</div>

<h3>Distance Between Two Numbers</h3>
<div class="env-block definition">
<div class="env-title">Definition</div>
<div class="env-body"><p>The <strong>distance</strong> between \\(a\\) and \\(b\\) on the number line is \\(|a - b|\\). This is always non-negative and equals \\(|b - a|\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-abs-value"></div>

<h3>Key Properties</h3>
<div class="env-block theorem">
<div class="env-title">Properties of Absolute Value</div>
<div class="env-body"><p>For all real numbers \\(a, b\\):</p>
<ol>
<li>\\(|a| \\geq 0\\), and \\(|a| = 0\\) if and only if \\(a = 0\\)</li>
<li>\\(|ab| = |a| \\cdot |b|\\)</li>
<li>\\(\\left|\\frac{a}{b}\\right| = \\frac{|a|}{|b|}\\) (when \\(b \\neq 0\\))</li>
<li>\\(|a + b| \\leq |a| + |b|\\) (Triangle Inequality)</li>
</ol></div>
</div>

<h3>Absolute Value Equations</h3>
<p>To solve \\(|X| = c\\) where \\(c > 0\\): the expression \\(X\\) is either \\(c\\) or \\(-c\\).</p>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Solve \\(|2x - 5| = 3\\).</p>
<p><strong>Solution.</strong> Either \\(2x - 5 = 3\\) giving \\(x = 4\\), or \\(2x - 5 = -3\\) giving \\(x = 1\\). Check: \\(|2(4) - 5| = |3| = 3\\) \\(\\checkmark\\) and \\(|2(1) - 5| = |-3| = 3\\) \\(\\checkmark\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example (No Solution)</div>
<div class="env-body"><p>Solve \\(|x + 3| = -2\\).</p>
<p><strong>Solution.</strong> Absolute value is always \\(\\geq 0\\), so it can never equal \\(-2\\). No solution.</p></div>
</div>

<h3>Absolute Value as a Piecewise Function</h3>
<p>The absolute value function can be written as:</p>
\\[|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}\\]
<p>This piecewise perspective will be useful when we study piecewise functions in Chapter 1 and transformations in Chapter 2.</p>
`,
            visualizations: [
                {
                    id: 'viz-abs-value',
                    title: 'Absolute Value & Distance',
                    description: 'Drag points A and B on the number line. The visualization shows |A|, |B|, and the distance |A - B|.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originY: 160, height: 320 });
                        var ptA = viz.addDraggable('a', -3, 0, viz.colors.blue, 10);
                        var ptB = viz.addDraggable('b', 2, 0, viz.colors.orange, 10);

                        function snap(v) { return Math.round(v * 4) / 4; }

                        function draw() {
                            ptA.y = 0; ptB.y = 0;
                            ptA.x = Math.max(-6, Math.min(6, snap(ptA.x)));
                            ptB.x = Math.max(-6, Math.min(6, snap(ptB.x)));
                            var a = ptA.x, b = ptB.x;

                            viz.clear();
                            var ctx = viz.ctx;
                            var ly = viz.originY;

                            // Number line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(10, ly); ctx.lineTo(viz.width - 10, ly); ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var i = -6; i <= 6; i++) {
                                var sx = viz.originX + i * viz.scale;
                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(sx, ly - 5); ctx.lineTo(sx, ly + 5); ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(i, sx, ly + 10);
                            }

                            // Zero marker
                            var zeroX = viz.originX;
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.beginPath(); ctx.arc(zeroX, ly, 4, 0, Math.PI * 2); ctx.fill();

                            // |A| arrow from 0 to A
                            var sxA = viz.originX + a * viz.scale;
                            var sxB = viz.originX + b * viz.scale;
                            ctx.strokeStyle = viz.colors.blue + '88'; ctx.lineWidth = 3;
                            ctx.beginPath(); ctx.moveTo(zeroX, ly - 30); ctx.lineTo(sxA, ly - 30); ctx.stroke();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('|A| = ' + Math.abs(a).toFixed(2), (zeroX + sxA) / 2, ly - 42);

                            // |B| arrow from 0 to B
                            ctx.strokeStyle = viz.colors.orange + '88'; ctx.lineWidth = 3;
                            ctx.beginPath(); ctx.moveTo(zeroX, ly - 55); ctx.lineTo(sxB, ly - 55); ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('|B| = ' + Math.abs(b).toFixed(2), (zeroX + sxB) / 2, ly - 67);

                            // Distance |A - B|
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 3;
                            ctx.beginPath(); ctx.moveTo(sxA, ly + 30); ctx.lineTo(sxB, ly + 30); ctx.stroke();
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('|A - B| = ' + Math.abs(a - b).toFixed(2), (sxA + sxB) / 2, ly + 38);

                            // Draggable points
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.arc(sxA, ly, 10, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(sxB, ly, 10, 0, Math.PI * 2); ctx.fill();

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('A = ' + a.toFixed(2), sxA, ly + 65);
                            ctx.fillText('B = ' + b.toFixed(2), sxB, ly + 85);

                            // Triangle inequality check
                            var absAplusB = Math.abs(a + b);
                            var absAaddAbsB = Math.abs(a) + Math.abs(b);
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.purple;
                            ctx.fillText('|A + B| = ' + absAplusB.toFixed(2) + '  \u2264  |A| + |B| = ' + absAaddAbsB.toFixed(2) + '  (Triangle Inequality)', viz.width / 2, viz.height - 20);
                        }

                        ptA.onDrag = function() { draw(); };
                        ptB.onDrag = function() { draw(); };
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Write \\(|x - 3|\\) as a piecewise function without absolute value bars.',
                    hint: 'When is \\(x - 3\\) non-negative? When is it negative?',
                    solution: '\\(|x - 3| = \\begin{cases} x - 3 & \\text{if } x \\geq 3 \\\\ -(x - 3) = 3 - x & \\text{if } x < 3 \\end{cases}\\).'
                },
                {
                    question: 'Evaluate: (a) \\(|-7|\\), (b) \\(|4 - 9|\\), (c) \\(|0|\\).',
                    hint: 'Absolute value gives the distance from 0, or just drops the negative sign.',
                    solution: '(a) \\(|-7| = 7\\). (b) \\(|4 - 9| = |-5| = 5\\). (c) \\(|0| = 0\\).'
                },
                {
                    question: 'Solve \\(|3x + 1| = 7\\).',
                    hint: 'Set the expression inside equal to \\(7\\) and \\(-7\\).',
                    solution: 'Case 1: \\(3x + 1 = 7 \\Rightarrow x = 2\\). Case 2: \\(3x + 1 = -7 \\Rightarrow x = -\\frac{8}{3}\\). Both check out.'
                },
                {
                    question: 'Find the distance between \\(-4.5\\) and \\(2.3\\).',
                    hint: 'Distance \\(= |a - b|\\).',
                    solution: '\\(|-4.5 - 2.3| = |-6.8| = 6.8\\).'
                },
                {
                    question: 'True or false: \\(|x^2| = x^2\\) for all real \\(x\\). Explain.',
                    hint: 'Is \\(x^2\\) ever negative?',
                    solution: 'True. Since \\(x^2 \\geq 0\\) for all real \\(x\\), taking the absolute value changes nothing: \\(|x^2| = x^2\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Solving Inequalities
        // ============================================================
        {
            id: 'ch00-sec03',
            title: 'Solving Inequalities',
            content: `
<h2>Solving Inequalities</h2>

<div class="env-block intuition">
<div class="env-title">Inequalities vs. Equations</div>
<div class="env-body"><p>An equation has a specific set of solutions (often finitely many). An inequality typically has an <strong>interval</strong> (or union of intervals) as its solution set. Think of it as "finding a region" on the number line rather than pinpointing a spot.</p></div>
</div>

<h3>Linear Inequalities</h3>
<div class="env-block definition">
<div class="env-title">Rules for Inequalities</div>
<div class="env-body"><p>You can add or subtract the same quantity from both sides. You can multiply or divide by a <strong>positive</strong> number without changing the direction. But:</p>
<p><strong>Multiplying or dividing by a negative number FLIPS the inequality sign.</strong></p></div>
</div>

<div class="env-block warning">
<div class="env-title">Common Mistake</div>
<div class="env-body"><p>Forgetting to flip the inequality when dividing by a negative is the #1 error in algebra. For example, \\(-2x > 6\\) becomes \\(x < -3\\) (not \\(x > -3\\)).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Solve \\(3 - 2x \\leq 9\\).</p>
<p><strong>Solution.</strong> Subtract 3: \\(-2x \\leq 6\\). Divide by \\(-2\\) and <strong>flip</strong>: \\(x \\geq -3\\). Solution: \\([-3, +\\infty)\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-linear-ineq"></div>

<h3>Compound Inequalities</h3>
<p>A compound inequality like \\(a < f(x) < b\\) means both \\(f(x) > a\\) and \\(f(x) < b\\) hold simultaneously.</p>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Solve \\(-1 < 2x + 3 \\leq 7\\).</p>
<p><strong>Solution.</strong> Subtract 3 throughout: \\(-4 < 2x \\leq 4\\). Divide by 2: \\(-2 < x \\leq 2\\). Solution: \\((-2, 2]\\).</p></div>
</div>

<h3>Absolute Value Inequalities</h3>

<div class="env-block theorem">
<div class="env-title">Absolute Value Inequality Rules</div>
<div class="env-body"><p>For \\(c > 0\\):</p>
<ul>
<li>\\(|X| < c \\iff -c < X < c\\) (the solution is an interval)</li>
<li>\\(|X| > c \\iff X < -c \\text{ or } X > c\\) (the solution is two rays)</li>
</ul></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Solve \\(|x - 4| \\leq 2\\).</p>
<p><strong>Solution.</strong> This means \\(-2 \\leq x - 4 \\leq 2\\). Adding 4: \\(2 \\leq x \\leq 6\\). Solution: \\([2, 6]\\).</p>
<p><strong>Interpretation.</strong> This asks: "Which numbers are within distance 2 of 4?" The answer is the interval centered at 4 with radius 2.</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Solve \\(|3x + 6| > 9\\).</p>
<p><strong>Solution.</strong> Two cases: \\(3x + 6 > 9\\) or \\(3x + 6 < -9\\).</p>
<ul>
<li>Case 1: \\(3x > 3 \\Rightarrow x > 1\\)</li>
<li>Case 2: \\(3x < -15 \\Rightarrow x < -5\\)</li>
</ul>
<p>Solution: \\((-\\infty, -5) \\cup (1, +\\infty)\\).</p></div>
</div>

<div class="env-block remark">
<div class="env-title">The Geometric View</div>
<div class="env-body"><p>\\(|x - a| < r\\) means "\\(x\\) is within distance \\(r\\) of \\(a\\)." This gives the interval \\((a - r, a + r)\\). Similarly, \\(|x - a| > r\\) means "\\(x\\) is farther than \\(r\\) from \\(a\\)," giving two rays: \\((-\\infty, a - r) \\cup (a + r, +\\infty)\\).</p></div>
</div>

<h3>Quadratic Inequalities (Preview)</h3>
<p>While we will study quadratics in detail later, a quadratic inequality like \\(x^2 - 4 < 0\\) can be solved by factoring: \\((x - 2)(x + 2) < 0\\). The product of two factors is negative when exactly one factor is negative. Testing intervals: the solution is \\((-2, 2)\\).</p>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Solve \\(x^2 - 5x + 6 \\leq 0\\).</p>
<p><strong>Solution.</strong> Factor: \\((x - 2)(x - 3) \\leq 0\\). The roots are \\(x = 2\\) and \\(x = 3\\). Testing intervals:</p>
<ul>
<li>\\(x < 2\\): both factors negative, product positive</li>
<li>\\(2 < x < 3\\): first factor positive, second negative, product negative \\(\\checkmark\\)</li>
<li>\\(x > 3\\): both factors positive, product positive</li>
</ul>
<p>Including the endpoints (\\(\\leq\\)): solution is \\([2, 3]\\).</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Sign Charts</div>
<div class="env-body"><p>A <strong>sign chart</strong> organizes the analysis: mark the critical values on a number line, test each region, and record the sign of the expression. This technique will be essential when we study rational inequalities in Chapter 3.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-abs-ineq"></div>
`,
            visualizations: [
                {
                    id: 'viz-linear-ineq',
                    title: 'Linear Inequality Solver',
                    description: 'Adjust the slope m and constant b in mx + b < c. Watch the solution interval update on the number line.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originY: 200, height: 320 });
                        var m = 2, b = -1, c = 5;

                        VizEngine.createSlider(controls, 'm (slope)', -5, 5, m, 0.5, function(v) { m = v; });
                        VizEngine.createSlider(controls, 'b (constant)', -10, 10, b, 1, function(v) { b = v; });
                        VizEngine.createSlider(controls, 'c (bound)', -10, 10, c, 1, function(v) { c = v; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Draw y = mx + b
                            viz.drawFunction(function(x) { return m * x + b; }, -8, 8, viz.colors.blue, 2.5);
                            // Draw y = c
                            viz.drawFunction(function(x) { return c; }, -8, 8, viz.colors.red, 2, 200);

                            // Find intersection
                            if (Math.abs(m) > 0.01) {
                                var xSol = (c - b) / m;
                                viz.drawPoint(xSol, c, viz.colors.yellow, 'x = ' + xSol.toFixed(2), 6);

                                // Shade solution region on number line at bottom
                                var ly = viz.height - 30;
                                ctx.fillStyle = viz.colors.green + '44';
                                if (m > 0) {
                                    // mx + b < c => x < xSol
                                    var leftEdge = 10;
                                    var rightEdge = viz.originX + xSol * viz.scale;
                                    ctx.fillRect(leftEdge, ly - 8, rightEdge - leftEdge, 16);
                                    ctx.fillStyle = viz.colors.green;
                                    ctx.font = '12px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText('Solution: x < ' + xSol.toFixed(2) + ', i.e., (-\u221E, ' + xSol.toFixed(2) + ')', viz.width / 2, ly + 20);
                                } else {
                                    // m < 0: mx + b < c => x > xSol
                                    var leftEdge2 = viz.originX + xSol * viz.scale;
                                    var rightEdge2 = viz.width - 10;
                                    ctx.fillRect(leftEdge2, ly - 8, rightEdge2 - leftEdge2, 16);
                                    ctx.fillStyle = viz.colors.green;
                                    ctx.font = '12px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText('Solution: x > ' + xSol.toFixed(2) + ', i.e., (' + xSol.toFixed(2) + ', +\u221E)', viz.width / 2, ly + 20);
                                }
                            } else {
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(b < c ? 'Always true (all reals)' : 'Never true (empty set)', viz.width / 2, 30);
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('y = ' + m.toFixed(1) + 'x + (' + b.toFixed(1) + ')', 15, 25);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('y = ' + c.toFixed(1), 15, 45);

                            // Shading between curves where inequality holds
                            if (Math.abs(m) > 0.01) {
                                ctx.fillStyle = viz.colors.green + '15';
                                ctx.beginPath();
                                var xSolR = (c - b) / m;
                                if (m > 0) {
                                    // shade left of solution
                                    for (var si = 0; si < 200; si++) {
                                        var sxi = -8 + (xSolR + 8) * si / 200;
                                        var sy1i = viz.originY - (m * sxi + b) * viz.scale;
                                        var sy2i = viz.originY - c * viz.scale;
                                        if (si === 0) ctx.moveTo(viz.originX + sxi * viz.scale, sy1i);
                                        else ctx.lineTo(viz.originX + sxi * viz.scale, sy1i);
                                    }
                                    for (var sj = 200; sj >= 0; sj--) {
                                        var sxj = -8 + (xSolR + 8) * sj / 200;
                                        var sy2j = viz.originY - c * viz.scale;
                                        ctx.lineTo(viz.originX + sxj * viz.scale, sy2j);
                                    }
                                    ctx.closePath(); ctx.fill();
                                }
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-abs-ineq',
                    title: 'Absolute Value Inequality Visualizer',
                    description: 'Adjust center a and radius r to see |x - a| < r as an interval on the number line.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35, originY: 140, height: 300 });
                        var center = 1, radius = 3;

                        VizEngine.createSlider(controls, 'center a', -5, 5, center, 0.5, function(v) { center = v; });
                        VizEngine.createSlider(controls, 'radius r', 0.5, 6, radius, 0.5, function(v) { radius = v; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ly = viz.originY;

                            // Draw number line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(10, ly); ctx.lineTo(viz.width - 10, ly); ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var i = -8; i <= 8; i++) {
                                var sx = viz.originX + i * viz.scale;
                                if (sx < 5 || sx > viz.width - 5) continue;
                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(sx, ly - 4); ctx.lineTo(sx, ly + 4); ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(i, sx, ly + 8);
                            }

                            // Solution interval
                            var left = center - radius;
                            var right = center + radius;
                            var sxL = viz.originX + left * viz.scale;
                            var sxR = viz.originX + right * viz.scale;
                            var sxC = viz.originX + center * viz.scale;

                            // Shaded interval
                            ctx.fillStyle = viz.colors.green + '33';
                            ctx.fillRect(Math.max(10, sxL), ly - 20, Math.min(viz.width - 10, sxR) - Math.max(10, sxL), 40);

                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 4;
                            ctx.beginPath(); ctx.moveTo(sxL, ly); ctx.lineTo(sxR, ly); ctx.stroke();

                            // Open endpoints (strict inequality)
                            ctx.fillStyle = viz.colors.bg; ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.arc(sxL, ly, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                            ctx.beginPath(); ctx.arc(sxR, ly, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

                            // Center point
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.beginPath(); ctx.arc(sxC, ly, 5, 0, Math.PI * 2); ctx.fill();

                            // Distance arrows
                            ctx.strokeStyle = viz.colors.orange + 'aa'; ctx.lineWidth = 2;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(sxC, ly - 35); ctx.lineTo(sxL, ly - 35); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(sxC, ly - 35); ctx.lineTo(sxR, ly - 35); ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('r = ' + radius.toFixed(1), (sxC + sxR) / 2, ly - 45);
                            ctx.fillText('r = ' + radius.toFixed(1), (sxC + sxL) / 2, ly - 45);

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('|x - ' + center.toFixed(1) + '| < ' + radius.toFixed(1), viz.width / 2, 30);

                            // Solution
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('Solution: (' + left.toFixed(1) + ', ' + right.toFixed(1) + ')', viz.width / 2, 55);

                            // Interpretation
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('"All x within distance ' + radius.toFixed(1) + ' of ' + center.toFixed(1) + '"', viz.width / 2, viz.height - 40);

                            // Show ">r" regions (complement)
                            ctx.fillStyle = viz.colors.red + '15';
                            if (sxL > 10) ctx.fillRect(10, ly - 12, Math.max(0, sxL - 10), 24);
                            if (sxR < viz.width - 10) ctx.fillRect(sxR, ly - 12, Math.max(0, viz.width - 10 - sxR), 24);

                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.red + '88';
                            if (sxL > 60) ctx.fillText('|x - a| > r', (10 + sxL) / 2, ly - 20);
                            if (sxR < viz.width - 60) ctx.fillText('|x - a| > r', (sxR + viz.width - 10) / 2, ly - 20);

                            // Show complementary inequality
                            ctx.fillStyle = viz.colors.red;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Complement |x - ' + center.toFixed(1) + '| > ' + radius.toFixed(1) + ' : (-\u221E, ' + left.toFixed(1) + ') \u222A (' + right.toFixed(1) + ', +\u221E)', viz.width / 2, viz.height - 15);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Solve \\(5 - 3x > 14\\) and write the answer in interval notation.',
                    hint: 'Isolate \\(x\\). Remember to flip the inequality when dividing by a negative.',
                    solution: 'Subtract 5: \\(-3x > 9\\). Divide by \\(-3\\) (flip!): \\(x < -3\\). Solution: \\((-\\infty, -3)\\).'
                },
                {
                    question: 'Solve the compound inequality \\(-5 \\leq 2x + 1 < 7\\).',
                    hint: 'Subtract 1 from all three parts, then divide by 2.',
                    solution: 'Subtract 1: \\(-6 \\leq 2x < 6\\). Divide by 2: \\(-3 \\leq x < 3\\). Solution: \\([-3, 3)\\).'
                },
                {
                    question: 'Solve \\(|x + 2| < 5\\).',
                    hint: 'Rewrite as \\(-5 < x + 2 < 5\\).',
                    solution: '\\(-5 < x + 2 < 5\\). Subtract 2: \\(-7 < x < 3\\). Solution: \\((-7, 3)\\).'
                },
                {
                    question: 'Solve \\(|2x - 1| \\geq 3\\).',
                    hint: 'This splits into two cases: \\(2x - 1 \\geq 3\\) or \\(2x - 1 \\leq -3\\).',
                    solution: 'Case 1: \\(2x - 1 \\geq 3 \\Rightarrow x \\geq 2\\). Case 2: \\(2x - 1 \\leq -3 \\Rightarrow x \\leq -1\\). Solution: \\((-\\infty, -1] \\cup [2, +\\infty)\\).'
                },
                {
                    question: 'Solve \\(x^2 - 4x - 5 > 0\\) using a sign chart.',
                    hint: 'Factor: \\(x^2 - 4x - 5 = (x - 5)(x + 1)\\). Find the roots and test intervals.',
                    solution: 'Roots: \\(x = 5\\) and \\(x = -1\\). Test intervals: \\(x < -1\\): positive; \\(-1 < x < 5\\): negative; \\(x > 5\\): positive. Solution (where positive): \\((-\\infty, -1) \\cup (5, +\\infty)\\).'
                },
                {
                    question: 'For what values of \\(x\\) is \\(|x - 2| + |x + 3| = 5\\)?',
                    hint: 'Consider the three cases: \\(x < -3\\), \\(-3 \\leq x \\leq 2\\), and \\(x > 2\\). The key interval is in the middle.',
                    solution: 'For \\(-3 \\leq x \\leq 2\\): \\(|x-2| + |x+3| = (2-x) + (x+3) = 5\\). This is always true! For \\(x < -3\\): the sum exceeds 5. For \\(x > 2\\): the sum also exceeds 5. Solution: \\([-3, 2]\\).'
                }
            ]
        }
    ]
});
