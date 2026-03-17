// === Chapter 12: Conic Sections ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch12',
    number: 12,
    title: 'Conic Sections',
    subtitle: 'Parabolas, ellipses, and hyperbolas: the curves you get by slicing a cone',
    sections: [
        // ============================================================
        // Section 1: Parabolas
        // ============================================================
        {
            id: 'parabolas',
            title: 'Parabolas',
            content: `
<h2>Parabolas</h2>

<p>You have already met the parabola as the graph of a quadratic function. Now we study it from a geometric point of view, using the <strong>focus-directrix</strong> definition.</p>

<div class="env-block definition">
<div class="env-label">Definition 12.1 — Parabola</div>
<p>A <strong>parabola</strong> is the set of all points \\(P\\) in the plane that are equidistant from a fixed point \\(F\\) (the <strong>focus</strong>) and a fixed line \\(\\ell\\) (the <strong>directrix</strong>):</p>
\\[\\text{dist}(P, F) = \\text{dist}(P, \\ell).\\]
</div>

<div class="env-block theorem">
<div class="env-label">Formula 12.1 — Standard Form (Vertical Axis)</div>
<p>A parabola with vertex at the origin and vertical axis of symmetry has the equation</p>
\\[x^2 = 4py,\\]
<p>where \\(p\\) is the signed distance from the vertex to the focus. The focus is at \\((0, p)\\) and the directrix is \\(y = -p\\).</p>
<ul>
<li>If \\(p > 0\\), the parabola opens <strong>upward</strong>.</li>
<li>If \\(p < 0\\), the parabola opens <strong>downward</strong>.</li>
</ul>
</div>

<div class="env-block theorem">
<div class="env-label">Formula 12.2 — Standard Form (Horizontal Axis)</div>
<p>A parabola with vertex at the origin and horizontal axis of symmetry has the equation</p>
\\[y^2 = 4px,\\]
<p>where the focus is at \\((p, 0)\\) and the directrix is \\(x = -p\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 12.1</div>
<p>Find the focus and directrix of \\(x^2 = 12y\\).</p>
<p>Here \\(4p = 12\\), so \\(p = 3\\). The focus is \\((0, 3)\\) and the directrix is \\(y = -3\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 12.2</div>
<p>A parabola has vertex at the origin and focus at \\((-2, 0)\\). Write its equation.</p>
<p>Since the focus is on the negative \\(x\\)-axis, \\(p = -2\\) and the axis is horizontal. The equation is \\(y^2 = 4(-2)x = -8x\\).</p>
</div>

<p>The <strong>latus rectum</strong> is the chord through the focus perpendicular to the axis. Its length is \\(|4p|\\), which measures how "wide" the parabola is at the focus.</p>

<div class="env-block theorem">
<div class="env-label">Theorem 12.1 — Reflective Property of Parabolas</div>
<p>A ray traveling parallel to the axis of a parabola and hitting its surface will reflect through the focus. This is why parabolic mirrors are used in satellite dishes, car headlights, and telescopes.</p>
</div>

<div class="env-block theorem">
<div class="env-label">Formula 12.2b — Shifted Parabola</div>
<p>A parabola with vertex at \\((h, k)\\) has equation</p>
\\[(x - h)^2 = 4p(y - k) \\quad \\text{(vertical axis)}\\]
\\[(y - k)^2 = 4p(x - h) \\quad \\text{(horizontal axis)}\\]
</div>

<div class="viz-placeholder" data-viz="parabola-focus-viz"></div>
<div class="viz-placeholder" data-viz="parabola-reflect-viz"></div>
`,
            visualizations: [
                {
                    id: 'parabola-focus-viz',
                    title: 'Parabola: Draggable Focus & Directrix',
                    description: 'Drag the focus point to reshape the parabola. The directrix updates automatically so the vertex stays at the origin. The dashed segments show equal distances from a sample point to the focus and directrix.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 40, originX: 280, originY: 260
                        });

                        var focusPt = viz.addDraggable('focus', 0, 2, viz.colors.orange, 8, function() { draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var p = focusPt.y;
                            if (Math.abs(p) < 0.15) p = 0.15;
                            focusPt.x = 0;

                            // Draw directrix
                            var dirY = -p;
                            var s1 = viz.toScreen(-8, dirY);
                            var s2 = viz.toScreen(8, dirY);
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([8, 5]);
                            ctx.beginPath();
                            ctx.moveTo(s1[0], s1[1]);
                            ctx.lineTo(s2[0], s2[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw parabola: x^2 = 4py => y = x^2/(4p)
                            viz.drawFunction(function(x) { return x * x / (4 * p); }, -7, 7, viz.colors.blue, 2.5);

                            // Sample point on parabola for equal distance illustration
                            var sampleX = 2.5;
                            var sampleY = sampleX * sampleX / (4 * p);
                            viz.drawPoint(sampleX, sampleY, viz.colors.teal, 'P', 5);

                            // Distance to focus
                            viz.drawSegment(sampleX, sampleY, 0, p, viz.colors.orange + 'cc', 1.5, true);
                            // Distance to directrix
                            viz.drawSegment(sampleX, sampleY, sampleX, dirY, viz.colors.red + 'cc', 1.5, true);

                            var df = Math.sqrt(sampleX * sampleX + (sampleY - p) * (sampleY - p));

                            // Labels
                            viz.drawDraggables();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'bottom';
                            var fp = viz.toScreen(0, p);
                            ctx.fillText('Focus (0, ' + p.toFixed(1) + ')', fp[0] + 12, fp[1] - 4);

                            ctx.fillStyle = viz.colors.red;
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Directrix: y = ' + dirY.toFixed(1), viz.width / 2, s1[1] + 6);

                            // Show equal distances
                            viz.screenText('d(P,F) = d(P,l) = ' + df.toFixed(2), viz.width - 10, 20, viz.colors.white, 13, 'right', 'top');
                            viz.screenText('p = ' + p.toFixed(2), 10, 20, viz.colors.teal, 13, 'left', 'top');
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'parabola-reflect-viz',
                    title: 'Reflective Property of a Parabola',
                    description: 'Parallel rays hitting a parabolic mirror all reflect through the focus. Adjust \\(p\\) to change curvature.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 380,
                            scale: 40, originX: 280, originY: 300
                        });
                        var p = 1.5;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Draw parabola
                            viz.drawFunction(function(x) { return x * x / (4 * p); }, -6, 6, viz.colors.blue, 2.5);

                            // Focus
                            viz.drawPoint(0, p, viz.colors.orange, 'F', 6);

                            // Draw incoming parallel rays and reflections
                            var rays = [-3, -2, -1, 0, 1, 2, 3];
                            for (var i = 0; i < rays.length; i++) {
                                var rx = rays[i];
                                var ry = rx * rx / (4 * p);

                                // Incoming ray (vertical, from top)
                                ctx.strokeStyle = viz.colors.teal + '88';
                                ctx.lineWidth = 1.5;
                                var topS = viz.toScreen(rx, 8);
                                var hitS = viz.toScreen(rx, ry);
                                ctx.beginPath();
                                ctx.moveTo(topS[0], topS[1]);
                                ctx.lineTo(hitS[0], hitS[1]);
                                ctx.stroke();

                                // Reflected ray (to focus)
                                ctx.strokeStyle = viz.colors.orange + '88';
                                var focS = viz.toScreen(0, p);
                                ctx.beginPath();
                                ctx.moveTo(hitS[0], hitS[1]);
                                ctx.lineTo(focS[0], focS[1]);
                                ctx.stroke();

                                // Hit point
                                viz.drawPoint(rx, ry, viz.colors.white, null, 3);
                            }

                            viz.screenText('Parallel rays converge at the focus', viz.width / 2, 18, viz.colors.white, 13, 'center', 'top');
                            viz.screenText('p = ' + p.toFixed(1), 10, 18, viz.colors.teal, 13, 'left', 'top');
                        }

                        VizEngine.createSlider(controls, 'p', 0.5, 3, 1.5, 0.1, function(v) { p = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the focus, directrix, and the length of the latus rectum of \\(x^2 = -20y\\).',
                    hint: 'Compare with \\(x^2 = 4py\\) to find \\(p\\).',
                    solution: '\\(4p = -20\\) gives \\(p = -5\\). Focus: \\((0, -5)\\). Directrix: \\(y = 5\\). Latus rectum length: \\(|4p| = 20\\).'
                },
                {
                    question: 'Write the equation of a parabola with vertex at the origin, horizontal axis, and passing through \\((3, 6)\\).',
                    hint: 'Use the form \\(y^2 = 4px\\) and substitute the point.',
                    solution: 'Substituting: \\(36 = 4p \\cdot 3\\) gives \\(p = 3\\). The equation is \\(y^2 = 12x\\).'
                },
                {
                    question: 'A satellite dish has a parabolic cross-section 2 meters wide and 0.5 meters deep. How far from the vertex should the receiver be placed?',
                    hint: 'Set up coordinates so the vertex is at the origin. The rim of the dish is at \\((\\pm 1, 0.5)\\).',
                    solution: 'Using \\(x^2 = 4py\\), substituting \\((1, 0.5)\\): \\(1 = 4p(0.5) = 2p\\), so \\(p = 0.5\\). The receiver should be 0.5 m from the vertex.'
                },
                {
                    question: 'Find the equation of the parabola with focus \\((0, 4)\\) and directrix \\(y = -4\\).',
                    hint: 'The vertex is midway between focus and directrix.',
                    solution: 'The vertex is at \\((0, 0)\\) and \\(p = 4\\). The equation is \\(x^2 = 16y\\).'
                }
            ]
        },

        // ============================================================
        // Section 2: Ellipses
        // ============================================================
        {
            id: 'ellipses',
            title: 'Ellipses',
            content: `
<h2>Ellipses</h2>

<p>An ellipse looks like an "oval." It arises naturally in planetary orbits (Kepler's first law) and in the design of whispering galleries.</p>

<div class="env-block definition">
<div class="env-label">Definition 12.2 — Ellipse</div>
<p>An <strong>ellipse</strong> is the set of all points \\(P\\) in the plane such that the sum of distances from \\(P\\) to two fixed points \\(F_1\\) and \\(F_2\\) (the <strong>foci</strong>) is constant:</p>
\\[d(P, F_1) + d(P, F_2) = 2a.\\]
</div>

<div class="env-block theorem">
<div class="env-label">Formula 12.3 — Standard Form of an Ellipse (Center at Origin)</div>
<p>With the center at the origin:</p>
\\[\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1,\\]
<p>where \\(a > b > 0\\). The relationship among the semi-axes and the focal distance is</p>
\\[c^2 = a^2 - b^2,\\]
<p>where \\(c\\) is the distance from the center to each focus.</p>
<ul>
<li><strong>Major axis</strong> has length \\(2a\\) (longer direction).</li>
<li><strong>Minor axis</strong> has length \\(2b\\) (shorter direction).</li>
<li>Foci are at \\((\\pm c, 0)\\) when the major axis is horizontal.</li>
<li>The <strong>eccentricity</strong> is \\(e = c/a\\), with \\(0 < e < 1\\). A circle has \\(e = 0\\).</li>
</ul>
</div>

<div class="env-block example">
<div class="env-label">Example 12.3</div>
<p>Find the foci and eccentricity of \\(\\frac{x^2}{25} + \\frac{y^2}{9} = 1\\).</p>
<p>Here \\(a^2 = 25\\), \\(b^2 = 9\\), so \\(c^2 = 25 - 9 = 16\\), giving \\(c = 4\\). The foci are at \\((\\pm 4, 0)\\) and \\(e = 4/5 = 0.8\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 12.4</div>
<p>Write the equation of an ellipse with foci at \\((0, \\pm 3)\\) and vertices at \\((0, \\pm 5)\\).</p>
<p>The major axis is vertical, so \\(a = 5\\) and \\(c = 3\\). Then \\(b^2 = 25 - 9 = 16\\). The equation is \\(\\frac{x^2}{16} + \\frac{y^2}{25} = 1\\).</p>
</div>

<div class="viz-placeholder" data-viz="ellipse-ab-viz"></div>
<div class="viz-placeholder" data-viz="ellipse-string-viz"></div>
`,
            visualizations: [
                {
                    id: 'ellipse-ab-viz',
                    title: 'Ellipse: Adjustable Semi-Axes',
                    description: 'Adjust \\(a\\) and \\(b\\) to see how the ellipse changes shape. The foci, eccentricity, and key measurements are shown.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 40, originX: 280, originY: 210
                        });
                        var a = 4, b = 2.5;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var aa = Math.max(a, b), bb = Math.min(a, b);
                            var c = Math.sqrt(aa * aa - bb * bb);
                            var ecc = c / aa;
                            var horizontal = (a >= b);

                            // Draw ellipse
                            if (horizontal) {
                                viz.drawEllipse(0, 0, a, b, 0, viz.colors.blue + '22', viz.colors.blue);
                            } else {
                                viz.drawEllipse(0, 0, a, b, 0, viz.colors.blue + '22', viz.colors.blue);
                            }

                            // Draw foci
                            if (horizontal) {
                                viz.drawPoint(c, 0, viz.colors.orange, 'F\u2081', 5);
                                viz.drawPoint(-c, 0, viz.colors.orange, 'F\u2082', 5);
                            } else {
                                viz.drawPoint(0, c, viz.colors.orange, 'F\u2081', 5);
                                viz.drawPoint(0, -c, viz.colors.orange, 'F\u2082', 5);
                            }

                            // Draw vertices
                            if (horizontal) {
                                viz.drawPoint(a, 0, viz.colors.teal, null, 4);
                                viz.drawPoint(-a, 0, viz.colors.teal, null, 4);
                                viz.drawPoint(0, b, viz.colors.purple, null, 4);
                                viz.drawPoint(0, -b, viz.colors.purple, null, 4);
                                // Semi-axes
                                viz.drawSegment(0, 0, a, 0, viz.colors.teal, 1.5, true);
                                viz.drawSegment(0, 0, 0, b, viz.colors.purple, 1.5, true);
                            } else {
                                viz.drawPoint(0, b, viz.colors.teal, null, 4);
                                viz.drawPoint(0, -b, viz.colors.teal, null, 4);
                                viz.drawPoint(a, 0, viz.colors.purple, null, 4);
                                viz.drawPoint(-a, 0, viz.colors.purple, null, 4);
                                viz.drawSegment(0, 0, 0, b, viz.colors.teal, 1.5, true);
                                viz.drawSegment(0, 0, a, 0, viz.colors.purple, 1.5, true);
                            }

                            // Center
                            viz.drawPoint(0, 0, viz.colors.white, 'C', 4);

                            // Info
                            viz.screenText('a = ' + a.toFixed(1) + ',  b = ' + b.toFixed(1), 10, 16, viz.colors.white, 13, 'left', 'top');
                            viz.screenText('c = ' + c.toFixed(2) + ',  e = ' + ecc.toFixed(3), 10, 36, viz.colors.orange, 12, 'left', 'top');
                            viz.screenText('x\u00B2/' + (a * a).toFixed(0) + ' + y\u00B2/' + (b * b).toFixed(0) + ' = 1', 10, 56, viz.colors.teal, 12, 'left', 'top');
                        }

                        VizEngine.createSlider(controls, 'a', 0.5, 6, 4, 0.1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', 0.5, 6, 2.5, 0.1, function(v) { b = v; draw(); });
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'ellipse-string-viz',
                    title: 'Ellipse: String Construction',
                    description: 'Drag point \\(P\\) along the ellipse to see that \\(d(P,F_1) + d(P,F_2)\\) stays constant (the "string" length \\(2a\\)).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 45, originX: 280, originY: 200
                        });
                        var a = 4, b = 2.5;
                        var theta = 0.8;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var c = Math.sqrt(a * a - b * b);

                            // Ellipse
                            viz.drawEllipse(0, 0, a, b, 0, null, viz.colors.blue);

                            // Foci
                            viz.drawPoint(c, 0, viz.colors.orange, 'F\u2081', 5);
                            viz.drawPoint(-c, 0, viz.colors.orange, 'F\u2082', 5);

                            // Point on ellipse
                            var px = a * Math.cos(theta);
                            var py = b * Math.sin(theta);
                            viz.drawPoint(px, py, viz.colors.teal, 'P', 6);

                            // Strings
                            viz.drawSegment(px, py, c, 0, viz.colors.yellow, 2);
                            viz.drawSegment(px, py, -c, 0, viz.colors.yellow, 2);

                            // Distances
                            var d1 = Math.sqrt((px - c) * (px - c) + py * py);
                            var d2 = Math.sqrt((px + c) * (px + c) + py * py);

                            viz.screenText('d(P,F\u2081) = ' + d1.toFixed(2), 10, 16, viz.colors.yellow, 13, 'left', 'top');
                            viz.screenText('d(P,F\u2082) = ' + d2.toFixed(2), 10, 36, viz.colors.yellow, 13, 'left', 'top');
                            viz.screenText('Sum = ' + (d1 + d2).toFixed(2) + '  (2a = ' + (2 * a).toFixed(1) + ')', 10, 56, viz.colors.green, 13, 'left', 'top');
                        }

                        VizEngine.createSlider(controls, '\u03B8 (angle)', 0, 6.28, 0.8, 0.05, function(v) { theta = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the foci, vertices, and eccentricity of \\(\\frac{x^2}{36} + \\frac{y^2}{4} = 1\\).',
                    hint: 'Identify \\(a^2 = 36\\), \\(b^2 = 4\\), and compute \\(c = \\sqrt{a^2 - b^2}\\).',
                    solution: '\\(a = 6\\), \\(b = 2\\), \\(c = \\sqrt{32} = 4\\sqrt{2}\\). Vertices: \\((\\pm 6, 0)\\). Foci: \\((\\pm 4\\sqrt{2}, 0)\\). Eccentricity: \\(e = \\frac{4\\sqrt{2}}{6} \\approx 0.943\\).'
                },
                {
                    question: 'Write the equation of an ellipse centered at the origin with major axis along the \\(x\\)-axis, passing through \\((3, 0)\\) and \\((0, 2)\\).',
                    hint: 'The points give you the values of \\(a\\) and \\(b\\) directly.',
                    solution: 'Since \\((3,0)\\) is on the \\(x\\)-axis, \\(a = 3\\). Since \\((0,2)\\) is on the \\(y\\)-axis, \\(b = 2\\). The equation is \\(\\frac{x^2}{9} + \\frac{y^2}{4} = 1\\).'
                },
                {
                    question: 'The orbit of Earth is approximately an ellipse with the Sun at one focus. If \\(a \\approx 1.496 \\times 10^8\\) km and \\(e \\approx 0.0167\\), find the closest and farthest distances from Earth to the Sun.',
                    hint: 'The closest distance (perihelion) is \\(a - c\\) and the farthest (aphelion) is \\(a + c\\), where \\(c = ae\\).',
                    solution: '\\(c = ae = 1.496 \\times 10^8 \\times 0.0167 \\approx 2.498 \\times 10^6\\) km. Perihelion: \\(a - c \\approx 1.471 \\times 10^8\\) km. Aphelion: \\(a + c \\approx 1.521 \\times 10^8\\) km.'
                },
                {
                    question: 'An ellipse has foci at \\((\\pm 2, 0)\\) and the sum of distances from any point on the ellipse to the foci is 10. Find the equation.',
                    hint: '\\(2a = 10\\) and \\(c = 2\\).',
                    solution: '\\(a = 5\\), \\(c = 2\\), so \\(b^2 = 25 - 4 = 21\\). The equation is \\(\\frac{x^2}{25} + \\frac{y^2}{21} = 1\\).'
                }
            ]
        },

        // ============================================================
        // Section 3: Hyperbolas
        // ============================================================
        {
            id: 'hyperbolas',
            title: 'Hyperbolas',
            content: `
<h2>Hyperbolas</h2>

<p>A hyperbola consists of two separate branches. While an ellipse has a <em>sum</em> of distances that is constant, a hyperbola has a <em>difference</em> of distances that is constant.</p>

<div class="env-block definition">
<div class="env-label">Definition 12.3 — Hyperbola</div>
<p>A <strong>hyperbola</strong> is the set of all points \\(P\\) in the plane such that the <em>absolute difference</em> of distances from \\(P\\) to two fixed foci \\(F_1, F_2\\) is constant:</p>
\\[|d(P, F_1) - d(P, F_2)| = 2a.\\]
</div>

<div class="env-block theorem">
<div class="env-label">Formula 12.4 — Standard Form of a Hyperbola</div>
<p>With center at the origin and foci on the \\(x\\)-axis:</p>
\\[\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1.\\]
<p>Key features:</p>
<ul>
<li>Vertices: \\((\\pm a, 0)\\)</li>
<li>Foci: \\((\\pm c, 0)\\), where \\(c^2 = a^2 + b^2\\)</li>
<li>Asymptotes: \\(y = \\pm \\frac{b}{a}x\\)</li>
<li>Eccentricity: \\(e = c/a > 1\\)</li>
</ul>
</div>

<div class="env-block example">
<div class="env-label">Example 12.5</div>
<p>Find the asymptotes and foci of \\(\\frac{x^2}{9} - \\frac{y^2}{16} = 1\\).</p>
<p>Here \\(a = 3\\), \\(b = 4\\), \\(c = \\sqrt{9 + 16} = 5\\). Asymptotes: \\(y = \\pm \\frac{4}{3}x\\). Foci: \\((\\pm 5, 0)\\).</p>
</div>

<p>For a hyperbola with a <em>vertical</em> transverse axis, the standard form is \\(\\frac{y^2}{a^2} - \\frac{x^2}{b^2} = 1\\), with vertices at \\((0, \\pm a)\\) and asymptotes \\(y = \\pm \\frac{a}{b}x\\).</p>

<div class="env-block example">
<div class="env-label">Example 12.5b — Rectangular Hyperbola</div>
<p>The hyperbola \\(xy = 1\\) (or \\(y = 1/x\\)) is a rectangular hyperbola rotated 45 degrees. Its asymptotes are the coordinate axes. This is the simplest hyperbola you have already encountered as the graph of a rational function.</p>
</div>

<p>The eccentricity \\(e = c/a\\) of a hyperbola is always greater than 1. As \\(e \\to 1^+\\), the hyperbola becomes very narrow (branches nearly parallel to the asymptotes). As \\(e \\to \\infty\\), the branches open wider and wider.</p>

<h3>Comparing Conics by Eccentricity</h3>
<ul>
<li>Circle: \\(e = 0\\)</li>
<li>Ellipse: \\(0 < e < 1\\)</li>
<li>Parabola: \\(e = 1\\)</li>
<li>Hyperbola: \\(e > 1\\)</li>
</ul>
<p>All conics can be described by a single focus-directrix equation: the set of points where \\(\\frac{\\text{dist to focus}}{\\text{dist to directrix}} = e\\).</p>

<div class="viz-placeholder" data-viz="hyperbola-viz"></div>
`,
            visualizations: [
                {
                    id: 'hyperbola-viz',
                    title: 'Hyperbola: Adjustable a & b',
                    description: 'Adjust \\(a\\) and \\(b\\) to reshape the hyperbola. The asymptotes, foci, and vertices are shown.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 35, originX: 280, originY: 210
                        });
                        var a = 3, b = 2;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var c = Math.sqrt(a * a + b * b);
                            var ecc = c / a;

                            // Asymptotes
                            viz.drawLine(0, 0, a, b, viz.colors.red + '88', 1, true);
                            viz.drawLine(0, 0, a, -b, viz.colors.red + '88', 1, true);

                            // Hyperbola branches (parametric: x = a*cosh(t), y = b*sinh(t))
                            viz.drawParametric(
                                function(t) { return a * Math.cosh(t); },
                                function(t) { return b * Math.sinh(t); },
                                -2.5, 2.5, viz.colors.blue, 2.5
                            );
                            viz.drawParametric(
                                function(t) { return -a * Math.cosh(t); },
                                function(t) { return b * Math.sinh(t); },
                                -2.5, 2.5, viz.colors.blue, 2.5
                            );

                            // Vertices
                            viz.drawPoint(a, 0, viz.colors.teal, 'V\u2081', 5);
                            viz.drawPoint(-a, 0, viz.colors.teal, 'V\u2082', 5);

                            // Foci
                            viz.drawPoint(c, 0, viz.colors.orange, 'F\u2081', 5);
                            viz.drawPoint(-c, 0, viz.colors.orange, 'F\u2082', 5);

                            // Center
                            viz.drawPoint(0, 0, viz.colors.white, 'C', 3);

                            // Info
                            viz.screenText('a = ' + a.toFixed(1) + ',  b = ' + b.toFixed(1) + ',  c = ' + c.toFixed(2), 10, 16, viz.colors.white, 13, 'left', 'top');
                            viz.screenText('e = ' + ecc.toFixed(3), 10, 36, viz.colors.orange, 12, 'left', 'top');
                            viz.screenText('Asymptotes: y = \u00B1' + (b / a).toFixed(2) + 'x', 10, 56, viz.colors.red, 12, 'left', 'top');
                        }

                        VizEngine.createSlider(controls, 'a', 0.5, 5, 3, 0.1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', 0.5, 5, 2, 0.1, function(v) { b = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the vertices, foci, and asymptotes of \\(\\frac{x^2}{4} - \\frac{y^2}{9} = 1\\).',
                    hint: 'Identify \\(a^2 = 4\\), \\(b^2 = 9\\), and compute \\(c\\).',
                    solution: '\\(a = 2\\), \\(b = 3\\), \\(c = \\sqrt{4 + 9} = \\sqrt{13}\\). Vertices: \\((\\pm 2, 0)\\). Foci: \\((\\pm\\sqrt{13}, 0)\\). Asymptotes: \\(y = \\pm \\frac{3}{2}x\\).'
                },
                {
                    question: 'Write the equation of a hyperbola with vertices at \\((0, \\pm 4)\\) and asymptotes \\(y = \\pm 2x\\).',
                    hint: 'The transverse axis is vertical, so the form is \\(\\frac{y^2}{a^2} - \\frac{x^2}{b^2} = 1\\). The asymptotes are \\(y = \\pm \\frac{a}{b}x\\).',
                    solution: '\\(a = 4\\) and \\(\\frac{a}{b} = 2\\), so \\(b = 2\\). The equation is \\(\\frac{y^2}{16} - \\frac{x^2}{4} = 1\\).'
                },
                {
                    question: 'A hyperbola has foci at \\((\\pm 5, 0)\\) and vertices at \\((\\pm 3, 0)\\). Find \\(b\\) and the eccentricity.',
                    hint: 'Use \\(c^2 = a^2 + b^2\\).',
                    solution: '\\(a = 3\\), \\(c = 5\\), so \\(b^2 = 25 - 9 = 16\\), giving \\(b = 4\\). Eccentricity: \\(e = c/a = 5/3 \\approx 1.667\\).'
                },
                {
                    question: 'Show that the asymptotes of \\(\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1\\) pass through the corners of the rectangle with vertices \\((\\pm a, \\pm b)\\).',
                    hint: 'Check that the point \\((a, b)\\) lies on the line \\(y = \\frac{b}{a}x\\).',
                    solution: 'Substituting \\(x = a\\) into \\(y = \\frac{b}{a}x\\) gives \\(y = b\\). Similarly for the other three corners. So the asymptotes are the diagonals of the rectangle \\((\\pm a, \\pm b)\\).'
                }
            ]
        },

        // ============================================================
        // Section 4: General Conic Classification
        // ============================================================
        {
            id: 'general-conics',
            title: 'General Conic Classification',
            content: `
<h2>General Conic Classification</h2>

<p>Every conic section can be written in the general second-degree form</p>
\\[Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0.\\]
<p>The <strong>discriminant</strong> \\(\\Delta = B^2 - 4AC\\) determines which conic it is.</p>

<div class="env-block theorem">
<div class="env-label">Theorem 12.1 — Conic Discriminant</div>
<p>For the equation \\(Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0\\) (with \\(A, B, C\\) not all zero):</p>
<ul>
<li>If \\(B^2 - 4AC < 0\\): <strong>ellipse</strong> (or circle if \\(A = C\\) and \\(B = 0\\))</li>
<li>If \\(B^2 - 4AC = 0\\): <strong>parabola</strong></li>
<li>If \\(B^2 - 4AC > 0\\): <strong>hyperbola</strong></li>
</ul>
<p>(Degenerate cases, such as a single point, two lines, or no graph, can also occur.)</p>
</div>

<div class="env-block example">
<div class="env-label">Example 12.6 — Completing the Square</div>
<p>Classify and sketch \\(4x^2 + 9y^2 - 16x + 18y - 11 = 0\\).</p>
<p>Group and complete the square:</p>
\\[4(x^2 - 4x + 4) + 9(y^2 + 2y + 1) = 11 + 16 + 9 = 36\\]
\\[\\frac{(x-2)^2}{9} + \\frac{(y+1)^2}{4} = 1.\\]
<p>This is an <strong>ellipse</strong> centered at \\((2, -1)\\) with \\(a = 3\\) and \\(b = 2\\).</p>
</div>

<div class="env-block example">
<div class="env-label">Example 12.7</div>
<p>Classify \\(x^2 - 6x - 4y + 1 = 0\\).</p>
<p>Here \\(A = 1\\), \\(B = 0\\), \\(C = 0\\), so \\(\\Delta = 0 - 0 = 0\\). This is a <strong>parabola</strong>. Completing the square: \\((x - 3)^2 = 4(y + 2)\\).</p>
</div>

<div class="viz-placeholder" data-viz="conic-classify-viz"></div>
<div class="viz-placeholder" data-viz="conic-shifted-viz"></div>
`,
            visualizations: [
                {
                    id: 'conic-classify-viz',
                    title: 'Conic Classification by Discriminant',
                    description: 'Adjust \\(A\\) and \\(C\\) (with \\(B = 0\\)) to see how the discriminant \\(B^2 - 4AC = -4AC\\) determines the conic type. The graph of \\(Ax^2 + Cy^2 = 1\\) is plotted.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 50, originX: 280, originY: 200
                        });
                        var A = 1, C = 0.5;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var disc = -4 * A * C;
                            var type = disc < -0.001 ? 'Ellipse' : (disc > 0.001 ? 'Hyperbola' : 'Parabola');
                            if (Math.abs(A - C) < 0.05 && disc < 0) type = 'Circle';

                            // Draw the conic Ax^2 + Cy^2 = 1
                            if (A > 0.01 && C > 0.01) {
                                // Ellipse / circle
                                var rx = 1 / Math.sqrt(A);
                                var ry = 1 / Math.sqrt(C);
                                viz.drawEllipse(0, 0, rx, ry, 0, viz.colors.blue + '22', viz.colors.blue);
                            } else if (A > 0.01 && C < -0.01) {
                                // Hyperbola: Ax^2 - |C|y^2 = 1 => x^2/(1/A) - y^2/(1/|C|) = 1
                                var ha = 1 / Math.sqrt(A);
                                var hb = 1 / Math.sqrt(-C);
                                viz.drawParametric(
                                    function(t) { return ha * Math.cosh(t); },
                                    function(t) { return hb * Math.sinh(t); },
                                    -2.5, 2.5, viz.colors.blue, 2.5
                                );
                                viz.drawParametric(
                                    function(t) { return -ha * Math.cosh(t); },
                                    function(t) { return hb * Math.sinh(t); },
                                    -2.5, 2.5, viz.colors.blue, 2.5
                                );
                                // Asymptotes
                                var slope = hb / ha;
                                viz.drawLine(0, 0, 1, slope, viz.colors.red + '66', 1, true);
                                viz.drawLine(0, 0, 1, -slope, viz.colors.red + '66', 1, true);
                            } else if (A < -0.01 && C > 0.01) {
                                // Hyperbola: vertical
                                var ha2 = 1 / Math.sqrt(C);
                                var hb2 = 1 / Math.sqrt(-A);
                                viz.drawParametric(
                                    function(t) { return hb2 * Math.sinh(t); },
                                    function(t) { return ha2 * Math.cosh(t); },
                                    -2.5, 2.5, viz.colors.blue, 2.5
                                );
                                viz.drawParametric(
                                    function(t) { return hb2 * Math.sinh(t); },
                                    function(t) { return -ha2 * Math.cosh(t); },
                                    -2.5, 2.5, viz.colors.blue, 2.5
                                );
                            } else if (Math.abs(C) < 0.05 && A > 0.01) {
                                // Degenerate/parabola-like: just vertical lines x = ±1/sqrt(A)
                                var xv = 1 / Math.sqrt(A);
                                viz.drawSegment(xv, -5, xv, 5, viz.colors.blue, 2);
                                viz.drawSegment(-xv, -5, -xv, 5, viz.colors.blue, 2);
                            }

                            // Info
                            var typeColor = type === 'Ellipse' || type === 'Circle' ? viz.colors.teal : (type === 'Hyperbola' ? viz.colors.orange : viz.colors.purple);
                            viz.screenText('A = ' + A.toFixed(2) + ',  C = ' + C.toFixed(2), 10, 16, viz.colors.white, 13, 'left', 'top');
                            viz.screenText('\u0394 = B\u00B2 \u2212 4AC = ' + disc.toFixed(2), 10, 36, viz.colors.yellow, 12, 'left', 'top');
                            viz.screenText('Type: ' + type, 10, 56, typeColor, 14, 'left', 'top');
                        }

                        VizEngine.createSlider(controls, 'A', -2, 3, 1, 0.1, function(v) { A = v; draw(); });
                        VizEngine.createSlider(controls, 'C', -2, 3, 0.5, 0.1, function(v) { C = v; draw(); });
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'conic-shifted-viz',
                    title: 'Shifted Conics: Completing the Square',
                    description: 'Adjust \\(h\\) and \\(k\\) to translate a conic section. The equation updates to show the shifted form.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 35, originX: 280, originY: 200
                        });
                        var h = 1, k = -1, conicType = 0;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            if (conicType === 0) {
                                // Ellipse: (x-h)^2/9 + (y-k)^2/4 = 1
                                viz.drawFunction(function(x) {
                                    var t = 1 - (x - h) * (x - h) / 9;
                                    return t >= 0 ? k + 2 * Math.sqrt(t) : NaN;
                                }, h - 3, h + 3, viz.colors.blue, 2.5);
                                viz.drawFunction(function(x) {
                                    var t = 1 - (x - h) * (x - h) / 9;
                                    return t >= 0 ? k - 2 * Math.sqrt(t) : NaN;
                                }, h - 3, h + 3, viz.colors.blue, 2.5);
                                viz.drawPoint(h, k, viz.colors.orange, 'C(' + h.toFixed(1) + ',' + k.toFixed(1) + ')', 5);
                                viz.screenText('(x\u2212' + h.toFixed(1) + ')\u00B2/9 + (y\u2212(' + k.toFixed(1) + '))\u00B2/4 = 1', viz.width / 2, 16, viz.colors.teal, 12, 'center', 'top');
                            } else if (conicType === 1) {
                                // Parabola: (x-h)^2 = 4(y-k)
                                viz.drawFunction(function(x) { return k + (x - h) * (x - h) / 4; }, -8, 8, viz.colors.blue, 2.5);
                                viz.drawPoint(h, k, viz.colors.orange, 'V', 5);
                                viz.drawPoint(h, k + 1, viz.colors.yellow, 'F', 4);
                                viz.screenText('(x\u2212' + h.toFixed(1) + ')\u00B2 = 4(y\u2212(' + k.toFixed(1) + '))', viz.width / 2, 16, viz.colors.teal, 12, 'center', 'top');
                            } else {
                                // Hyperbola: (x-h)^2/4 - (y-k)^2/4 = 1
                                viz.drawParametric(
                                    function(t) { return h + 2 * Math.cosh(t); },
                                    function(t) { return k + 2 * Math.sinh(t); },
                                    -2, 2, viz.colors.blue, 2.5
                                );
                                viz.drawParametric(
                                    function(t) { return h - 2 * Math.cosh(t); },
                                    function(t) { return k + 2 * Math.sinh(t); },
                                    -2, 2, viz.colors.blue, 2.5
                                );
                                viz.drawPoint(h, k, viz.colors.orange, 'C', 5);
                                viz.drawLine(h, k, h + 2, k + 2, viz.colors.red + '66', 1, true);
                                viz.drawLine(h, k, h + 2, k - 2, viz.colors.red + '66', 1, true);
                                viz.screenText('(x\u2212' + h.toFixed(1) + ')\u00B2/4 \u2212 (y\u2212(' + k.toFixed(1) + '))\u00B2/4 = 1', viz.width / 2, 16, viz.colors.teal, 12, 'center', 'top');
                            }
                        }

                        VizEngine.createSlider(controls, 'h', -4, 4, 1, 0.5, function(v) { h = v; draw(); });
                        VizEngine.createSlider(controls, 'k', -4, 4, -1, 0.5, function(v) { k = v; draw(); });
                        VizEngine.createSlider(controls, 'Conic (0=E, 1=P, 2=H)', 0, 2, 0, 1, function(v) { conicType = Math.round(v); draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Classify \\(9x^2 + 4y^2 - 54x + 16y + 61 = 0\\) by completing the square.',
                    hint: 'Group the \\(x\\)-terms and \\(y\\)-terms separately, then complete the square for each.',
                    solution: '\\(9(x^2 - 6x + 9) + 4(y^2 + 4y + 4) = -61 + 81 + 16 = 36\\). So \\(\\frac{(x-3)^2}{4} + \\frac{(y+2)^2}{9} = 1\\), an <strong>ellipse</strong> centered at \\((3, -2)\\).'
                },
                {
                    question: 'Classify \\(x^2 - 4y^2 + 6x + 8y - 11 = 0\\).',
                    hint: 'Here \\(A = 1\\), \\(C = -4\\), so \\(\\Delta = -4(1)(-4) = 16 > 0\\).',
                    solution: '\\((x+3)^2 - 4(y-1)^2 = 16\\), or \\(\\frac{(x+3)^2}{16} - \\frac{(y-1)^2}{4} = 1\\). This is a <strong>hyperbola</strong> centered at \\((-3, 1)\\).'
                },
                {
                    question: 'Identify the conic: \\(2x^2 + 2y^2 - 8x + 12y + 2 = 0\\).',
                    hint: 'Notice that \\(A = C = 2\\) and \\(B = 0\\).',
                    solution: '\\(2(x-2)^2 + 2(y+3)^2 = -2 + 8 + 18 = 24\\), so \\((x-2)^2 + (y+3)^2 = 12\\). This is a <strong>circle</strong> centered at \\((2, -3)\\) with radius \\(2\\sqrt{3}\\).'
                },
                {
                    question: 'The equation \\(3x^2 + 2xy + 3y^2 = 8\\) has \\(B = 2\\). Compute the discriminant and classify the conic.',
                    hint: '\\(\\Delta = B^2 - 4AC = 4 - 36\\).',
                    solution: '\\(\\Delta = 4 - 4(3)(3) = 4 - 36 = -32 < 0\\). The conic is an <strong>ellipse</strong> (rotated because \\(B \\neq 0\\)).'
                }
            ]
        }
    ]
});
