// === Chapter 13: Vectors in the Plane ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch13',
    number: 13,
    title: 'Vectors in the Plane',
    subtitle: 'Directed quantities: adding forces, describing motion, and measuring angles between directions',
    sections: [
        // ============================================================
        // Section 1: Vector Basics & Components
        // ============================================================
        {
            id: 'vector-basics',
            title: 'Vector Basics & Components',
            content: `
<h2>Vector Basics & Components</h2>

<p>A <strong>scalar</strong> is a single number (like temperature or mass). A <strong>vector</strong> has both a <em>magnitude</em> (size) and a <em>direction</em>. Vectors are everywhere: velocity, force, displacement.</p>

<div class="env-block definition">
<div class="env-label">Definition 13.1 — Vector</div>
<p>A <strong>vector</strong> in the plane is a directed line segment. We write \\(\\mathbf{v} = \\langle v_1, v_2 \\rangle\\), where \\(v_1\\) and \\(v_2\\) are the <strong>components</strong>.</p>
<p>The vector from point \\(A = (a_1, a_2)\\) to point \\(B = (b_1, b_2)\\) is</p>
\\[\\overrightarrow{AB} = \\langle b_1 - a_1, \\, b_2 - a_2 \\rangle.\\]
</div>

<div class="env-block definition">
<div class="env-label">Definition 13.2 — Magnitude</div>
<p>The <strong>magnitude</strong> (or length) of \\(\\mathbf{v} = \\langle v_1, v_2 \\rangle\\) is</p>
\\[\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2}.\\]
</div>

<div class="env-block definition">
<div class="env-label">Definition 13.3 — Unit Vector</div>
<p>A <strong>unit vector</strong> has magnitude 1. The unit vector in the direction of \\(\\mathbf{v} \\neq \\mathbf{0}\\) is</p>
\\[\\hat{\\mathbf{v}} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}.\\]
<p>The standard unit vectors are \\(\\mathbf{i} = \\langle 1, 0 \\rangle\\) and \\(\\mathbf{j} = \\langle 0, 1 \\rangle\\), so any vector can be written \\(\\mathbf{v} = v_1\\mathbf{i} + v_2\\mathbf{j}\\).</p>
</div>

<div class="env-block definition">
<div class="env-label">Definition 13.4 — Direction Angle</div>
<p>The <strong>direction angle</strong> \\(\\theta\\) of \\(\\mathbf{v} = \\langle v_1, v_2 \\rangle\\) is the angle from the positive \\(x\\)-axis to \\(\\mathbf{v}\\):</p>
\\[\\theta = \\tan^{-1}\\!\\left(\\frac{v_2}{v_1}\\right) \\quad (\\text{adjusted to the correct quadrant}).\\]
<p>Conversely, \\(\\mathbf{v} = \\|\\mathbf{v}\\|\\langle \\cos\\theta, \\sin\\theta \\rangle\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 13.1</div>
<p>The vector from \\(A = (1, 3)\\) to \\(B = (4, 7)\\) is \\(\\overrightarrow{AB} = \\langle 3, 4 \\rangle\\). Its magnitude is \\(\\|\\overrightarrow{AB}\\| = \\sqrt{9 + 16} = 5\\). The unit vector is \\(\\langle 3/5, 4/5 \\rangle\\).</p>
</div>

<p>Two vectors are <strong>equal</strong> if they have the same components, regardless of where they are placed. The <strong>zero vector</strong> \\(\\mathbf{0} = \\langle 0, 0 \\rangle\\) has magnitude 0 and no defined direction.</p>

<div class="env-block example">
<div class="env-label">Example 13.1b</div>
<p>A ship sails 5 km at a bearing of \\(60^\\circ\\) (measured clockwise from north). Express the displacement as a component vector.</p>
<p>In standard math coordinates: \\(\\theta = 90^\\circ - 60^\\circ = 30^\\circ\\). So \\(\\mathbf{d} = 5\\langle \\cos 30^\\circ, \\sin 30^\\circ \\rangle = \\langle 5\\frac{\\sqrt{3}}{2}, 5\\frac{1}{2} \\rangle \\approx \\langle 4.33, 2.5 \\rangle\\) km.</p>
</div>

<div class="viz-placeholder" data-viz="vector-components-viz"></div>
`,
            visualizations: [
                {
                    id: 'vector-components-viz',
                    title: 'Vector Components & Direction',
                    description: 'Drag the tip of the vector to explore how its components, magnitude, and direction angle change.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 45, originX: 200, originY: 260
                        });

                        var tip = viz.addDraggable('tip', 3, 4, viz.colors.blue, 8, function() { draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var vx = tip.x, vy = tip.y;
                            var mag = Math.sqrt(vx * vx + vy * vy);
                            var angle = Math.atan2(vy, vx);
                            var angleDeg = angle * 180 / Math.PI;
                            if (angleDeg < 0) angleDeg += 360;

                            // Component projections
                            viz.drawSegment(vx, vy, vx, 0, viz.colors.teal + '88', 1.5, true);
                            viz.drawSegment(vx, vy, 0, vy, viz.colors.orange + '88', 1.5, true);

                            // Component arrows on axes
                            if (Math.abs(vx) > 0.1) viz.drawVector(0, 0, vx, 0, viz.colors.teal + 'aa', null, 1.5);
                            if (Math.abs(vy) > 0.1) viz.drawVector(0, 0, 0, vy, viz.colors.orange + 'aa', null, 1.5);

                            // Main vector
                            viz.drawVector(0, 0, vx, vy, viz.colors.blue, 'v', 2.5);

                            // Angle arc
                            if (mag > 0.3) {
                                var arcR = 25;
                                var startA = 0;
                                var endA = -angle; // screen y is flipped
                                ctx.strokeStyle = viz.colors.yellow;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.arc(viz.originX, viz.originY, arcR, startA, endA, angle > 0);
                                ctx.stroke();
                                var midA = angle / 2;
                                viz.screenText('\u03B8', viz.originX + 35 * Math.cos(midA), viz.originY - 35 * Math.sin(midA), viz.colors.yellow, 13);
                            }

                            // Unit vector
                            if (mag > 0.3) {
                                var ux = vx / mag, uy = vy / mag;
                                viz.drawVector(0, 0, ux, uy, viz.colors.purple + '88', null, 1.5);
                                var us = viz.toScreen(ux, uy);
                                ctx.fillStyle = viz.colors.purple;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'bottom';
                                ctx.fillText('unit', us[0] + 6, us[1] - 4);
                            }

                            viz.drawDraggables();

                            // Info panel
                            viz.screenText('v = \u27E8' + vx.toFixed(2) + ', ' + vy.toFixed(2) + '\u27E9', 10, 16, viz.colors.white, 13, 'left', 'top');
                            viz.screenText('||v|| = ' + mag.toFixed(3), 10, 36, viz.colors.teal, 12, 'left', 'top');
                            viz.screenText('\u03B8 = ' + angleDeg.toFixed(1) + '\u00B0', 10, 56, viz.colors.yellow, 12, 'left', 'top');
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the magnitude and direction angle of \\(\\mathbf{v} = \\langle -3, 3 \\rangle\\).',
                    hint: 'The vector is in the second quadrant. Use \\(\\|\\mathbf{v}\\| = \\sqrt{9+9}\\) and adjust \\(\\theta = \\tan^{-1}(3/(-3))\\) for Q2.',
                    solution: '\\(\\|\\mathbf{v}\\| = \\sqrt{18} = 3\\sqrt{2}\\). \\(\\tan^{-1}(-1) = -45^\\circ\\), but the vector is in Q2, so \\(\\theta = 180^\\circ - 45^\\circ = 135^\\circ\\).'
                },
                {
                    question: 'A vector has magnitude 10 and direction angle \\(210^\\circ\\). Write it in component form.',
                    hint: 'Use \\(\\mathbf{v} = \\|\\mathbf{v}\\|\\langle \\cos\\theta, \\sin\\theta \\rangle\\).',
                    solution: '\\(\\mathbf{v} = 10\\langle \\cos 210^\\circ, \\sin 210^\\circ \\rangle = 10\\langle -\\frac{\\sqrt{3}}{2}, -\\frac{1}{2} \\rangle = \\langle -5\\sqrt{3}, -5 \\rangle\\).'
                },
                {
                    question: 'Find the unit vector in the direction of \\(\\mathbf{w} = \\langle 5, -12 \\rangle\\).',
                    hint: 'Compute \\(\\|\\mathbf{w}\\|\\) first.',
                    solution: '\\(\\|\\mathbf{w}\\| = \\sqrt{25 + 144} = 13\\). The unit vector is \\(\\hat{\\mathbf{w}} = \\langle 5/13, -12/13 \\rangle\\).'
                },
                {
                    question: 'The vector \\(\\overrightarrow{AB}\\) has components \\(\\langle 4, -1 \\rangle\\) and \\(A = (2, 5)\\). Find \\(B\\).',
                    hint: '\\(B = A + \\overrightarrow{AB}\\).',
                    solution: '\\(B = (2 + 4, \\, 5 + (-1)) = (6, 4)\\).'
                }
            ]
        },

        // ============================================================
        // Section 2: Vector Operations
        // ============================================================
        {
            id: 'vector-operations',
            title: 'Vector Operations',
            content: `
<h2>Vector Operations</h2>

<div class="env-block definition">
<div class="env-label">Definition 13.5 — Vector Addition & Scalar Multiplication</div>
<p>Let \\(\\mathbf{u} = \\langle u_1, u_2 \\rangle\\) and \\(\\mathbf{v} = \\langle v_1, v_2 \\rangle\\), and let \\(c\\) be a scalar.</p>
<ul>
<li><strong>Addition:</strong> \\(\\mathbf{u} + \\mathbf{v} = \\langle u_1 + v_1, \\, u_2 + v_2 \\rangle\\)</li>
<li><strong>Scalar multiplication:</strong> \\(c\\mathbf{u} = \\langle cu_1, \\, cu_2 \\rangle\\)</li>
<li><strong>Subtraction:</strong> \\(\\mathbf{u} - \\mathbf{v} = \\mathbf{u} + (-\\mathbf{v}) = \\langle u_1 - v_1, \\, u_2 - v_2 \\rangle\\)</li>
</ul>
</div>

<p>Geometrically, vector addition follows the <strong>parallelogram rule</strong>: place the tails of \\(\\mathbf{u}\\) and \\(\\mathbf{v}\\) at the same point, complete the parallelogram, and the diagonal from the common tail to the opposite vertex is \\(\\mathbf{u} + \\mathbf{v}\\).</p>

<p>An equivalent method is the <strong>tip-to-tail rule</strong>: draw \\(\\mathbf{v}\\) starting from the tip of \\(\\mathbf{u}\\). The sum goes from the tail of \\(\\mathbf{u}\\) to the tip of \\(\\mathbf{v}\\).</p>

<p>Scalar multiplication stretches or compresses a vector. If \\(c > 0\\), the direction is preserved; if \\(c < 0\\), the direction reverses. In particular, \\(-\\mathbf{v}\\) points opposite to \\(\\mathbf{v}\\).</p>

<div class="env-block theorem">
<div class="env-label">Theorem 13.1 — Properties of Vector Operations</div>
<p>For all vectors \\(\\mathbf{u}, \\mathbf{v}, \\mathbf{w}\\) and scalars \\(c, d\\):</p>
<ol>
<li>\\(\\mathbf{u} + \\mathbf{v} = \\mathbf{v} + \\mathbf{u}\\) (commutative)</li>
<li>\\((\\mathbf{u} + \\mathbf{v}) + \\mathbf{w} = \\mathbf{u} + (\\mathbf{v} + \\mathbf{w})\\) (associative)</li>
<li>\\(c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v}\\) (distributive)</li>
<li>\\(\\mathbf{u} + \\mathbf{0} = \\mathbf{u}\\) and \\(1\\mathbf{u} = \\mathbf{u}\\)</li>
</ol>
</div>

<div class="env-block example">
<div class="env-label">Example 13.2</div>
<p>Let \\(\\mathbf{u} = \\langle 2, 5 \\rangle\\) and \\(\\mathbf{v} = \\langle -1, 3 \\rangle\\). Then:</p>
<ul>
<li>\\(\\mathbf{u} + \\mathbf{v} = \\langle 1, 8 \\rangle\\)</li>
<li>\\(3\\mathbf{u} = \\langle 6, 15 \\rangle\\)</li>
<li>\\(2\\mathbf{u} - \\mathbf{v} = \\langle 4, 10 \\rangle - \\langle -1, 3 \\rangle = \\langle 5, 7 \\rangle\\)</li>
</ul>
</div>

<div class="viz-placeholder" data-viz="vector-add-viz"></div>
`,
            visualizations: [
                {
                    id: 'vector-add-viz',
                    title: 'Vector Addition: Parallelogram Rule',
                    description: 'Drag the tips of \\(\\mathbf{u}\\) and \\(\\mathbf{v}\\) to see the sum \\(\\mathbf{u}+\\mathbf{v}\\) formed by the parallelogram rule. The tip-to-tail construction is also shown.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 40, originX: 200, originY: 280
                        });

                        var uTip = viz.addDraggable('u', 3, 2, viz.colors.blue, 8, function() { draw(); });
                        var vTip = viz.addDraggable('v', 1, 4, viz.colors.teal, 8, function() { draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var ux = uTip.x, uy = uTip.y;
                            var vx = vTip.x, vy = vTip.y;
                            var sx = ux + vx, sy = uy + vy;

                            // Parallelogram fill
                            viz.drawPolygon(
                                [[0, 0], [ux, uy], [sx, sy], [vx, vy]],
                                viz.colors.purple + '15', viz.colors.purple + '33', 1
                            );

                            // Vectors u and v from origin
                            viz.drawVector(0, 0, ux, uy, viz.colors.blue, 'u', 2.5);
                            viz.drawVector(0, 0, vx, vy, viz.colors.teal, 'v', 2.5);

                            // Tip-to-tail copies
                            viz.drawVector(ux, uy, sx, sy, viz.colors.teal + '88', null, 1.5);
                            viz.drawVector(vx, vy, sx, sy, viz.colors.blue + '88', null, 1.5);

                            // Sum vector
                            viz.drawVector(0, 0, sx, sy, viz.colors.orange, 'u+v', 3);

                            viz.drawDraggables();

                            viz.screenText('u = \u27E8' + ux.toFixed(1) + ', ' + uy.toFixed(1) + '\u27E9', 10, 16, viz.colors.blue, 12, 'left', 'top');
                            viz.screenText('v = \u27E8' + vx.toFixed(1) + ', ' + vy.toFixed(1) + '\u27E9', 10, 34, viz.colors.teal, 12, 'left', 'top');
                            viz.screenText('u+v = \u27E8' + sx.toFixed(1) + ', ' + sy.toFixed(1) + '\u27E9', 10, 52, viz.colors.orange, 12, 'left', 'top');
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Given \\(\\mathbf{u} = \\langle 4, -2 \\rangle\\) and \\(\\mathbf{v} = \\langle -1, 6 \\rangle\\), find \\(\\mathbf{u} + \\mathbf{v}\\), \\(\\mathbf{u} - \\mathbf{v}\\), and \\(3\\mathbf{u} + 2\\mathbf{v}\\).',
                    hint: 'Add/subtract components separately.',
                    solution: '\\(\\mathbf{u} + \\mathbf{v} = \\langle 3, 4 \\rangle\\). \\(\\mathbf{u} - \\mathbf{v} = \\langle 5, -8 \\rangle\\). \\(3\\mathbf{u} + 2\\mathbf{v} = \\langle 12, -6 \\rangle + \\langle -2, 12 \\rangle = \\langle 10, 6 \\rangle\\).'
                },
                {
                    question: 'Find a vector of magnitude 6 in the direction of \\(\\mathbf{v} = \\langle 1, -2 \\rangle\\).',
                    hint: 'First find the unit vector, then multiply by 6.',
                    solution: '\\(\\|\\mathbf{v}\\| = \\sqrt{5}\\). The unit vector is \\(\\hat{\\mathbf{v}} = \\frac{1}{\\sqrt{5}}\\langle 1, -2 \\rangle\\). So the desired vector is \\(\\frac{6}{\\sqrt{5}}\\langle 1, -2 \\rangle = \\langle \\frac{6\\sqrt{5}}{5}, \\frac{-12\\sqrt{5}}{5} \\rangle\\).'
                },
                {
                    question: 'If \\(\\mathbf{u} + \\mathbf{v} = \\langle 7, 1 \\rangle\\) and \\(\\mathbf{u} - \\mathbf{v} = \\langle 3, 5 \\rangle\\), find \\(\\mathbf{u}\\) and \\(\\mathbf{v}\\).',
                    hint: 'Add the two equations to eliminate \\(\\mathbf{v}\\).',
                    solution: 'Adding: \\(2\\mathbf{u} = \\langle 10, 6 \\rangle\\), so \\(\\mathbf{u} = \\langle 5, 3 \\rangle\\). Subtracting: \\(2\\mathbf{v} = \\langle 4, -4 \\rangle\\), so \\(\\mathbf{v} = \\langle 2, -2 \\rangle\\).'
                },
                {
                    question: 'Show that the midpoint \\(M\\) of segment \\(AB\\) can be expressed as \\(M = A + \\frac{1}{2}\\overrightarrow{AB}\\).',
                    hint: 'Write \\(\\overrightarrow{AB} = B - A\\).',
                    solution: '\\(A + \\frac{1}{2}\\overrightarrow{AB} = A + \\frac{1}{2}(B - A) = A + \\frac{1}{2}B - \\frac{1}{2}A = \\frac{1}{2}(A + B)\\), which is the midpoint formula.'
                }
            ]
        },

        // ============================================================
        // Section 3: Dot Product
        // ============================================================
        {
            id: 'dot-product',
            title: 'The Dot Product',
            content: `
<h2>The Dot Product</h2>

<p>The <strong>dot product</strong> is a way to multiply two vectors and get a <em>scalar</em>. It captures the relationship between vectors' directions.</p>

<div class="env-block definition">
<div class="env-label">Definition 13.6 — Dot Product</div>
<p>The <strong>dot product</strong> of \\(\\mathbf{u} = \\langle u_1, u_2 \\rangle\\) and \\(\\mathbf{v} = \\langle v_1, v_2 \\rangle\\) is</p>
\\[\\mathbf{u} \\cdot \\mathbf{v} = u_1 v_1 + u_2 v_2.\\]
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 13.2 — Geometric Interpretation</div>
<p>If \\(\\theta\\) is the angle between \\(\\mathbf{u}\\) and \\(\\mathbf{v}\\) (both nonzero), then</p>
\\[\\mathbf{u} \\cdot \\mathbf{v} = \\|\\mathbf{u}\\| \\, \\|\\mathbf{v}\\| \\cos\\theta.\\]
<p>Equivalently, \\(\\cos\\theta = \\dfrac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\| \\, \\|\\mathbf{v}\\|}\\).</p>
</div>

<div class="env-block theorem">
<div class="env-label">Corollary — Orthogonality</div>
<p>Two nonzero vectors are <strong>perpendicular</strong> (orthogonal) if and only if \\(\\mathbf{u} \\cdot \\mathbf{v} = 0\\).</p>
</div>

<div class="env-block definition">
<div class="env-label">Definition 13.7 — Projection</div>
<p>The <strong>scalar projection</strong> of \\(\\mathbf{u}\\) onto \\(\\mathbf{v}\\) is</p>
\\[\\text{comp}_{\\mathbf{v}} \\mathbf{u} = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{v}\\|}.\\]
<p>The <strong>vector projection</strong> is</p>
\\[\\text{proj}_{\\mathbf{v}} \\mathbf{u} = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{v}\\|^2} \\, \\mathbf{v}.\\]
</div>

<div class="env-block example">
<div class="env-label">Example 13.3</div>
<p>Let \\(\\mathbf{u} = \\langle 3, 4 \\rangle\\) and \\(\\mathbf{v} = \\langle 1, 0 \\rangle\\). Then \\(\\mathbf{u} \\cdot \\mathbf{v} = 3\\), \\(\\cos\\theta = 3/5\\), and \\(\\theta \\approx 53.1^\\circ\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 13.3b — Decomposition</div>
<p>Any vector \\(\\mathbf{u}\\) can be decomposed into a component parallel to \\(\\mathbf{v}\\) and a component perpendicular to \\(\\mathbf{v}\\):</p>
\\[\\mathbf{u} = \\text{proj}_{\\mathbf{v}} \\mathbf{u} + \\mathbf{u}_{\\perp},\\]
<p>where \\(\\mathbf{u}_{\\perp} = \\mathbf{u} - \\text{proj}_{\\mathbf{v}} \\mathbf{u}\\) is perpendicular to \\(\\mathbf{v}\\). This decomposition is used extensively in physics and computer graphics.</p>
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 13.3 — Properties of the Dot Product</div>
<ol>
<li>\\(\\mathbf{u} \\cdot \\mathbf{v} = \\mathbf{v} \\cdot \\mathbf{u}\\) (commutative)</li>
<li>\\(\\mathbf{u} \\cdot (\\mathbf{v} + \\mathbf{w}) = \\mathbf{u} \\cdot \\mathbf{v} + \\mathbf{u} \\cdot \\mathbf{w}\\) (distributive)</li>
<li>\\((c\\mathbf{u}) \\cdot \\mathbf{v} = c(\\mathbf{u} \\cdot \\mathbf{v})\\)</li>
<li>\\(\\mathbf{v} \\cdot \\mathbf{v} = \\|\\mathbf{v}\\|^2\\)</li>
</ol>
</div>

<div class="viz-placeholder" data-viz="dot-product-viz"></div>
<div class="viz-placeholder" data-viz="projection-viz"></div>
`,
            visualizations: [
                {
                    id: 'dot-product-viz',
                    title: 'Dot Product & Angle Between Vectors',
                    description: 'Drag \\(\\mathbf{u}\\) and \\(\\mathbf{v}\\) to see the dot product and the angle between them. The dot product is positive when the angle is acute, zero when perpendicular, and negative when obtuse.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 45, originX: 200, originY: 250
                        });

                        var uPt = viz.addDraggable('u', 3, 2, viz.colors.blue, 8, function() { draw(); });
                        var vPt = viz.addDraggable('v', 4, -1, viz.colors.teal, 8, function() { draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var ux = uPt.x, uy = uPt.y;
                            var vx = vPt.x, vy = vPt.y;

                            var dot = ux * vx + uy * vy;
                            var magU = Math.sqrt(ux * ux + uy * uy);
                            var magV = Math.sqrt(vx * vx + vy * vy);
                            var cosTheta = (magU > 0.01 && magV > 0.01) ? dot / (magU * magV) : 0;
                            cosTheta = Math.max(-1, Math.min(1, cosTheta));
                            var theta = Math.acos(cosTheta);
                            var thetaDeg = theta * 180 / Math.PI;

                            // Angle arc
                            if (magU > 0.3 && magV > 0.3) {
                                var angleU = Math.atan2(uy, ux);
                                var angleV = Math.atan2(vy, vx);
                                ctx.strokeStyle = viz.colors.yellow;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.arc(viz.originX, viz.originY, 25, -angleV, -angleU, angleU > angleV);
                                ctx.stroke();
                            }

                            // Vectors
                            viz.drawVector(0, 0, ux, uy, viz.colors.blue, 'u', 2.5);
                            viz.drawVector(0, 0, vx, vy, viz.colors.teal, 'v', 2.5);

                            viz.drawDraggables();

                            // Color code dot product
                            var dpColor = dot > 0.1 ? viz.colors.green : (dot < -0.1 ? viz.colors.red : viz.colors.yellow);
                            var dpLabel = dot > 0.1 ? 'Acute' : (dot < -0.1 ? 'Obtuse' : 'Perpendicular');

                            viz.screenText('u \u00B7 v = ' + dot.toFixed(2), 10, 16, dpColor, 14, 'left', 'top');
                            viz.screenText('\u03B8 = ' + thetaDeg.toFixed(1) + '\u00B0  (' + dpLabel + ')', 10, 38, viz.colors.yellow, 12, 'left', 'top');
                            viz.screenText('||u|| = ' + magU.toFixed(2) + ',  ||v|| = ' + magV.toFixed(2), 10, 58, viz.colors.text, 11, 'left', 'top');
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'projection-viz',
                    title: 'Vector Projection',
                    description: 'The green vector shows \\(\\text{proj}_{\\mathbf{v}} \\mathbf{u}\\): the "shadow" of \\(\\mathbf{u}\\) onto \\(\\mathbf{v}\\). The dashed segment is the perpendicular component.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 45, originX: 180, originY: 260
                        });

                        var uPt = viz.addDraggable('u', 3, 3, viz.colors.blue, 8, function() { draw(); });
                        var vPt = viz.addDraggable('v', 5, 1, viz.colors.teal, 8, function() { draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var ux = uPt.x, uy = uPt.y;
                            var vx = vPt.x, vy = vPt.y;

                            var dot = ux * vx + uy * vy;
                            var vMagSq = vx * vx + vy * vy;
                            var projScale = vMagSq > 0.01 ? dot / vMagSq : 0;
                            var px = projScale * vx;
                            var py = projScale * vy;

                            // Right angle marker at projection point
                            var perpX = ux - px, perpY = uy - py;
                            var perpLen = Math.sqrt(perpX * perpX + perpY * perpY);
                            if (perpLen > 0.1 && Math.sqrt(vx * vx + vy * vy) > 0.1) {
                                var markSize = 0.2;
                                var nvx = vx / Math.sqrt(vMagSq);
                                var nvy = vy / Math.sqrt(vMagSq);
                                var npx = perpX / perpLen;
                                var npy = perpY / perpLen;
                                viz.drawSegment(px + npx * markSize, py + npy * markSize, px + npx * markSize + nvx * markSize, py + npy * markSize + nvy * markSize, viz.colors.white + '66', 1);
                                viz.drawSegment(px + nvx * markSize, py + nvy * markSize, px + npx * markSize + nvx * markSize, py + npy * markSize + nvy * markSize, viz.colors.white + '66', 1);
                            }

                            // Perpendicular component (dashed)
                            viz.drawSegment(ux, uy, px, py, viz.colors.red + '88', 1.5, true);

                            // Vectors
                            viz.drawVector(0, 0, ux, uy, viz.colors.blue, 'u', 2.5);
                            viz.drawVector(0, 0, vx, vy, viz.colors.teal, 'v', 2.5);

                            // Projection vector
                            viz.drawVector(0, 0, px, py, viz.colors.green, 'proj', 3);

                            viz.drawDraggables();

                            var scalarProj = (Math.sqrt(vMagSq) > 0.01) ? dot / Math.sqrt(vMagSq) : 0;
                            viz.screenText('proj_v u = \u27E8' + px.toFixed(2) + ', ' + py.toFixed(2) + '\u27E9', 10, 16, viz.colors.green, 12, 'left', 'top');
                            viz.screenText('comp_v u = ' + scalarProj.toFixed(2), 10, 36, viz.colors.green, 12, 'left', 'top');
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the dot product and the angle between \\(\\mathbf{u} = \\langle 2, -1 \\rangle\\) and \\(\\mathbf{v} = \\langle 3, 6 \\rangle\\).',
                    hint: '\\(\\mathbf{u} \\cdot \\mathbf{v} = 6 + (-6) = 0\\). What does this tell you about the angle?',
                    solution: '\\(\\mathbf{u} \\cdot \\mathbf{v} = 6 - 6 = 0\\). Since the dot product is zero, the vectors are <strong>perpendicular</strong>; \\(\\theta = 90^\\circ\\).'
                },
                {
                    question: 'Find the angle between \\(\\mathbf{u} = \\langle 1, \\sqrt{3} \\rangle\\) and \\(\\mathbf{v} = \\langle \\sqrt{3}, 1 \\rangle\\).',
                    hint: 'Compute \\(\\cos\\theta = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}\\).',
                    solution: '\\(\\mathbf{u} \\cdot \\mathbf{v} = \\sqrt{3} + \\sqrt{3} = 2\\sqrt{3}\\). \\(\\|\\mathbf{u}\\| = 2\\), \\(\\|\\mathbf{v}\\| = 2\\). \\(\\cos\\theta = \\frac{2\\sqrt{3}}{4} = \\frac{\\sqrt{3}}{2}\\). So \\(\\theta = 30^\\circ\\).'
                },
                {
                    question: 'Find \\(\\text{proj}_{\\mathbf{v}}\\mathbf{u}\\) where \\(\\mathbf{u} = \\langle 4, 3 \\rangle\\) and \\(\\mathbf{v} = \\langle 2, 0 \\rangle\\).',
                    hint: '\\(\\text{proj}_{\\mathbf{v}}\\mathbf{u} = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{v}\\|^2}\\mathbf{v}\\).',
                    solution: '\\(\\mathbf{u} \\cdot \\mathbf{v} = 8\\), \\(\\|\\mathbf{v}\\|^2 = 4\\). So \\(\\text{proj}_{\\mathbf{v}}\\mathbf{u} = \\frac{8}{4}\\langle 2, 0 \\rangle = \\langle 4, 0 \\rangle\\).'
                },
                {
                    question: 'For what value of \\(k\\) are \\(\\langle 3, k \\rangle\\) and \\(\\langle -2, 5 \\rangle\\) perpendicular?',
                    hint: 'Set their dot product equal to zero.',
                    solution: '\\(3(-2) + k(5) = 0\\) gives \\(-6 + 5k = 0\\), so \\(k = 6/5\\).'
                }
            ]
        },

        // ============================================================
        // Section 4: Applications
        // ============================================================
        {
            id: 'vector-applications',
            title: 'Applications: Force & Velocity',
            content: `
<h2>Applications: Force & Velocity</h2>

<p>Vectors become indispensable in physics. Forces, velocities, and displacements are all vector quantities. In this section we explore how vector addition and the dot product apply to real problems.</p>

<h3>Equilibrium</h3>
<p>An object is in <strong>static equilibrium</strong> when the sum of all forces acting on it is the zero vector: \\(\\sum \\mathbf{F}_i = \\mathbf{0}\\). This means the net force has zero components in every direction.</p>

<h3>Resolving Forces into Components</h3>
<p>Any force can be broken into horizontal and vertical components using trigonometry:</p>
\\[\\mathbf{F} = \\|\\mathbf{F}\\|\\langle \\cos\\theta, \\sin\\theta \\rangle,\\]
<p>where \\(\\theta\\) is the angle the force makes with the positive \\(x\\)-axis. This technique, called <strong>resolving</strong> the force, simplifies problems where forces act at various angles.</p>

<div class="env-block example">
<div class="env-label">Example 13.4 — Resultant Force</div>
<p>Two forces act on an object: \\(\\mathbf{F}_1 = \\langle 50, 0 \\rangle\\) N (east) and \\(\\mathbf{F}_2 = \\langle 0, 30 \\rangle\\) N (north). The <strong>resultant</strong> force is</p>
\\[\\mathbf{R} = \\mathbf{F}_1 + \\mathbf{F}_2 = \\langle 50, 30 \\rangle \\text{ N}.\\]
<p>Its magnitude is \\(\\|\\mathbf{R}\\| = \\sqrt{2500 + 900} \\approx 58.3\\) N, and its direction is \\(\\theta = \\tan^{-1}(30/50) \\approx 31^\\circ\\) north of east.</p>
</div>

<div class="env-block example">
<div class="env-label">Example 13.5 — Work</div>
<p>The <strong>work</strong> done by a constant force \\(\\mathbf{F}\\) moving an object along displacement \\(\\mathbf{d}\\) is</p>
\\[W = \\mathbf{F} \\cdot \\mathbf{d} = \\|\\mathbf{F}\\| \\, \\|\\mathbf{d}\\| \\cos\\theta.\\]
<p>If \\(\\mathbf{F} = \\langle 10, 5 \\rangle\\) N and \\(\\mathbf{d} = \\langle 4, 0 \\rangle\\) m, then \\(W = 40 + 0 = 40\\) J. The vertical component of force does no work in the horizontal direction.</p>
</div>

<div class="env-block example">
<div class="env-label">Example 13.6 — Relative Velocity</div>
<p>A plane flies at 500 km/h heading due north: \\(\\mathbf{v}_p = \\langle 0, 500 \\rangle\\). A crosswind blows from the west at 60 km/h: \\(\\mathbf{v}_w = \\langle 60, 0 \\rangle\\). The actual velocity over the ground is</p>
\\[\\mathbf{v} = \\mathbf{v}_p + \\mathbf{v}_w = \\langle 60, 500 \\rangle \\text{ km/h},\\]
<p>with ground speed \\(\\|\\mathbf{v}\\| \\approx 503.6\\) km/h.</p>
</div>

<div class="env-block example">
<div class="env-label">Example 13.7 — Inclined Plane</div>
<p>A 100 N weight rests on a ramp inclined at \\(30^\\circ\\). Decompose the gravitational force into components parallel and perpendicular to the ramp.</p>
<p>Let \\(\\mathbf{F}_g = \\langle 0, -100 \\rangle\\) N. The unit vector along the ramp (uphill) is \\(\\hat{\\mathbf{r}} = \\langle \\cos 30^\\circ, \\sin 30^\\circ \\rangle\\).</p>
<ul>
<li>Component parallel to ramp: \\(\\text{comp}_{\\hat{\\mathbf{r}}} \\mathbf{F}_g = \\mathbf{F}_g \\cdot \\hat{\\mathbf{r}} = -50\\) N (down the ramp)</li>
<li>Component perpendicular: \\(\\sqrt{100^2 - 50^2} = 50\\sqrt{3} \\approx 86.6\\) N (into the ramp)</li>
</ul>
<p>The ramp must exert a normal force of \\(86.6\\) N to prevent the object from falling through it, and a friction force of at least 50 N to prevent sliding.</p>
</div>

<div class="viz-placeholder" data-viz="force-viz"></div>
`,
            visualizations: [
                {
                    id: 'force-viz',
                    title: 'Resultant Force & Work',
                    description: 'Drag the two force vectors to see the resultant and the work done by the resultant along a horizontal displacement.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 6, originX: 180, originY: 300
                        });

                        var f1 = viz.addDraggable('F1', 30, 15, viz.colors.blue, 8, function() { draw(); });
                        var f2 = viz.addDraggable('F2', -10, 25, viz.colors.teal, 8, function() { draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(10);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var rx = f1.x + f2.x, ry = f1.y + f2.y;
                            var rMag = Math.sqrt(rx * rx + ry * ry);

                            // Forces
                            viz.drawVector(0, 0, f1.x, f1.y, viz.colors.blue, 'F\u2081', 2.5);
                            viz.drawVector(0, 0, f2.x, f2.y, viz.colors.teal, 'F\u2082', 2.5);

                            // Resultant
                            viz.drawVector(0, 0, rx, ry, viz.colors.orange, 'R', 3);

                            // Parallelogram
                            viz.drawSegment(f1.x, f1.y, rx, ry, viz.colors.orange + '44', 1, true);
                            viz.drawSegment(f2.x, f2.y, rx, ry, viz.colors.orange + '44', 1, true);

                            // Displacement (horizontal, 40 units)
                            var dispLen = 40;
                            viz.drawVector(0, -8, dispLen, -8, viz.colors.purple, 'd', 2);

                            // Work
                            var work = rx * dispLen;

                            viz.drawDraggables();

                            viz.screenText('R = \u27E8' + rx.toFixed(1) + ', ' + ry.toFixed(1) + '\u27E9,  ||R|| = ' + rMag.toFixed(1), 10, 16, viz.colors.orange, 12, 'left', 'top');
                            viz.screenText('Work = R \u00B7 d = ' + work.toFixed(0) + ' J', 10, 36, viz.colors.green, 13, 'left', 'top');
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Three forces act on an object: \\(\\mathbf{F}_1 = \\langle 10, 0 \\rangle\\) N, \\(\\mathbf{F}_2 = \\langle -4, 7 \\rangle\\) N, \\(\\mathbf{F}_3 = \\langle 0, -3 \\rangle\\) N. Find the resultant and its magnitude.',
                    hint: 'Add all three vectors component-wise.',
                    solution: '\\(\\mathbf{R} = \\langle 6, 4 \\rangle\\) N. \\(\\|\\mathbf{R}\\| = \\sqrt{36 + 16} = \\sqrt{52} = 2\\sqrt{13} \\approx 7.21\\) N.'
                },
                {
                    question: 'A force \\(\\mathbf{F} = \\langle 8, 6 \\rangle\\) N moves a box along \\(\\mathbf{d} = \\langle 10, 0 \\rangle\\) m. Find the work done.',
                    hint: '\\(W = \\mathbf{F} \\cdot \\mathbf{d}\\).',
                    solution: '\\(W = 8(10) + 6(0) = 80\\) J. The vertical force component does no work along the horizontal displacement.'
                },
                {
                    question: 'A boat heads due east at 12 km/h. A current flows north at 5 km/h. Find the actual speed and direction.',
                    hint: 'The actual velocity is \\(\\langle 12, 5 \\rangle\\).',
                    solution: 'Speed: \\(\\sqrt{144 + 25} = 13\\) km/h. Direction: \\(\\theta = \\tan^{-1}(5/12) \\approx 22.6^\\circ\\) north of east.'
                },
                {
                    question: 'A 50-N force acts at \\(60^\\circ\\) above the horizontal. Find the horizontal and vertical components.',
                    hint: 'Use \\(F_x = 50\\cos 60^\\circ\\) and \\(F_y = 50\\sin 60^\\circ\\).',
                    solution: '\\(F_x = 50 \\cos 60^\\circ = 25\\) N. \\(F_y = 50 \\sin 60^\\circ = 25\\sqrt{3} \\approx 43.3\\) N. So \\(\\mathbf{F} = \\langle 25, 25\\sqrt{3} \\rangle\\) N.'
                }
            ]
        }
    ]
});
