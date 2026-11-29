---
title: From vibe coding to vibe engineering
description: I asked ChatGPT to design a 3D-printed toy tractor around the wheels and spring motor of a broken pull-back car. It worked once I stopped describing the tractor and started specifying the parts.
date: 2026-11-29
draft: false
---

A toy car broke. Before throwing it away I thought: why not try vibe prototyping, and check whether it works in the world of "real" engineering?

Vibe coding works: describe what you want, let the model write it, run it, correct it. I wanted to see how far the same loop goes when the output is not software but a physical part. The test case was small. Take the wheels and the pull-back spring motor out of the broken toy police car, and have ChatGPT design a 3D-printed tractor around them.

![A toy police car taken apart: the body shell, the pull-back spring motor with its rear wheels, and the front axle with two wheels](./vibe-engineering/donor-car.jpg)
*The donor: body shell, pull-back spring motor with the rear wheels, and the front axle.*

## First attempt: photos and a few dimensions

I gave ChatGPT photos of the parts, a handful of basic dimensions, and a description of the tractor I wanted. It quickly produced an attractive concept and first 3D models.

![AI-generated concept drawing of a green toy tractor with a yellow cargo bed](./vibe-engineering/ai-concept.jpg)
*The first concept. It looks finished; nothing about it was designed to fit the real parts.*

The models did not work mechanically. The first printed prototypes failed for a simple reason: ChatGPT did not know that the wheel-and-spring block is not a flat box. Its housing has a curved top and ledges at different heights, and it took a few attempts just to handle that shape.

The same problem showed up everywhere else. ChatGPT misread dimensions and spatial relationships, assumed where the axles and mounting surfaces were, and missed that the spring motor is asymmetric. The parts had fit, friction and alignment problems, and nothing in the design accounted for print orientation.

> Visual plausibility is not mechanical correctness.

## Sketch first, tractor later

At that point I had to admit that "vibing" had failed. I stopped iterating on the whole tractor and switched to the normal way: a proper sketch with the important dimensions, starting from the parts I could not change. Before designing any platform, we reverse-engineered the wheel assemblies: reference surfaces, axle centres, housing dimensions, clearances. ChatGPT drew dimensioned sketches with letters for each unknown, I measured with a caliper and filled them in, and it redrew.

![Dimensioned sketch of the tractor layout, top and side views, with the spring motor envelope marked](./vibe-engineering/layout-sketch.png)
*Overall layout, third revision: top and side views with the motor envelope in blue. Labels are in Russian, the language we worked in.*

![Dimensioned sketch of the spring motor and rear axle, side and top views, with a list of measurements still missing](./vibe-engineering/spring-drive-sketch.jpg)
*Spring motor and rear axle, fourth sketch. The panel on the right lists what was still unmeasured and how to measure it.*

This was slower than I expected. Even with the sketches, ChatGPT kept inventing features, confused projections, and sometimes dropped dimensions we had already agreed on. It took several rounds before the geometry was precise enough to build on.

The sketches turned out to be the real work product. They were a specification that evolved with each measurement, not illustrations of a design that already existed. These are the numbers we ended with:

| Parameter | mm |
| --- | --- |
| Spring block, overall length | 26.3 |
| Main housing length | 22.1 |
| Housing height | 13.7 |
| Housing depth | 11.0 |
| Rear wheel diameter | 13.1 |
| Rear axle diameter | 1.3 |
| Clearance, left / right | 3.6 / 2.0 |
| Ledge thickness, lower / upper | 1.2 / 4.8 |

Note the two clearances: the motor does not sit in the middle of the axle. That asymmetry is exactly what the first attempt missed.

## A platform, not a tractor

With the interfaces fixed, the design changed shape. Instead of one tractor body, it became a flat platform that holds the motor and the axles, with bodies that attach on top. The platform has a central opening for the motor, slots that the axles drop into from above, and a common attachment interface, so a cabin or a cargo bed can be swapped without touching the mechanics.

![Several white 3D-printed platform revisions laid out on a table, with a printed cargo bed and cab above them](./vibe-engineering/printed-iterations.jpg)
*The printed platform revisions, from the early failures to the one that worked, with a cargo bed and a cab at the top.*

Everything was printed in PLA on an Anycubic Kobra Neo, sliced with OrcaSlicer.

![The finished white 3D-printed tractor with a cab, a cargo bed and the black wheels from the toy car](./vibe-engineering/tractor-front.jpg)
*The result: printed platform, cab and cargo bed on the donor wheels.*

![The same tractor seen from above and behind the cab](./vibe-engineering/tractor-top.jpg)

In the end it works exactly as intended: pull it back, let go, and it drives. The platform is ready for new cabins and other bodies.

## Why it got easier

Vibe coding works well when there are few rigid constraints and the model is free to explore. Mechanics is the opposite: a fraction of a millimetre decides whether a part fits. But once the constraints were known, measurable and checkable, working with the model became much easier. That is the same thing that makes it work in software, where the constraints are just already written down.

| Software engineering | Mechanical engineering |
| --- | --- |
| API contracts, SDKs, libraries | Mechanical interfaces, CAD libraries |
| Types and schemas | Geometric constraints and drawings |
| Unit and integration tests | Fit, dimension and interference checks |
| Performance tests | Stress and dynamic simulations |
| CI/CD | Automated design and manufacturing |
| Runtime errors | Physical failures |

Two differences remain. In software the constraints usually exist in machine-readable form: source code, documentation, tests. Here I had to measure them off a physical object and reconstruct them. And the feedback loop is slower: a wrong guess costs another print, not another test run.

## What I would do differently: CAD as code

Towards the end, ChatGPT started using [CadQuery](https://cadquery.readthedocs.io/), a Python library for parametric CAD. I would start there next time, right after the interfaces are defined. Dimensions become named variables, a change is a diff, and geometry checks can be automated.

```python
import cadquery as cq

axle_diameter = 1.3
clearance = 0.2

part = (
    cq.Workplane("XY").box(20, 10, 2)
    .faces(">Z").workplane()
    .hole(axle_diameter + clearance)
)

cq.exporters.export(part, "part.stl")
cq.exporters.export(part, "part.step")
```

This is an illustration, not a part of the tractor. Sending an STL straight to the slicer is fine for simple parts; keeping the Python source and a STEP export makes later revisions and checks much easier ([CadQuery: importing and exporting files](https://cadquery.readthedocs.io/en/latest/importexport.html)).

## Next: put physics in the loop

A model that is geometrically right is not necessarily reliable. The axle holders and attachment hooks are snap-fits, and the open questions about them are physical ones:

| Analysis | Question |
| --- | --- |
| Stress and deformation (FEA) | Will the hooks or axle holders break or deform? |
| Contact and fatigue | What insertion force and friction, and how many cycles do they survive? |
| Multibody dynamics | How does the spring-driven mechanism behave? |
| Manufacturing effects | How do layer direction and print settings change the strength? |

I have not run any of these. The tools exist: FreeCAD's FEM workbench with CalculiX does structural analysis ([Getting started with FEM](https://freecad.github.io/Website/news/getting-started-with-fem/)), and the strength of printed PLA is known to depend on build orientation and process parameters ([Cojocaru et al., *Polymers*, 2022](https://doi.org/10.3390/polym14050886)). The loop I would like to try is: define loads, material data and acceptance criteria; generate geometry; simulate; check; revise; and only then print.

Vibe coding turns ideas into software. With explicit constraints, the same approach could turn ideas into physical objects.

*At the end of the experiment I asked ChatGPT to write its own retrospective of the project. This post draws on it; the sketches and the concept image above come from that session.*
