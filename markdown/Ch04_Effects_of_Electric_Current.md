# ⚡ Chapter 4: Effects of Electric Current

> [!abstract] Chapter Overview
> - Energy transfer in an electric circuit
> - Heating effects of electric current
> - Magnetic effects of electric current

> [!question] Can You Recall?
> 1. How do we decide that a given material is a good conductor of electricity or an insulator?
> 2. Iron is a conductor of electricity, but when we pick up a piece of iron resting on the ground, why don't we get an electric shock?

We have learnt in earlier standards about static electricity — negatively charged particles transfer between objects causing positive and negative charging. In previous standard we also studied electric current.

In this chapter, we will study electric current flowing through a conducting wire, through a resistor, electromagnetic induction, electric motor, and electric generator.

---

## ⚡ Energy Transfer in an Electric Circuit

> [!example] Try This — Energy Transfer
>
> **Materials:** Connecting wires, electric cells, electrical resistance, voltmeter, ammeter, plug key.
>
> **Procedure:** Connect the circuit (Fig. 4.2). Measure current (I) and potential difference (V_AB) between ends A and B of the resistance.
>
> - Point A (connected to + electrode) is at higher potential than point B (connected to − electrode).
> - If charge Q flows from A to B, work done = $V_{AB} \cdot Q$.
> - Energy source: the cell. The cell gives energy through charge Q to the resistance.
>
> **Result:** The energy delivered to the resistor is converted into **heat energy** — the temperature of the resistor increases.

> **Figure** — Electric circuit with voltmeter, ammeter, resistance R (Fig 4.2)

> [!question] Use Your Brain Power!
> If the resistor in the circuit is replaced by a motor, into which form will the energy given by the cell be transformed?

If current I flows continuously in time t, the heat produced in the resistor is:

$$H = V_{AB} \cdot Q = V_{AB} \cdot I \cdot t$$

Since $V_{AB} = I \cdot R$:

$$H = I \cdot R \cdot I \cdot t = I^2 R t \quad \cdots (5)$$

> [!important] Joule's Law of Heating
> $$\boxed{H = I^2 R t}$$
> ==**H = I²Rt is called Joule's Law of Heating.**==
> Where H = heat produced (J), I = current (A), R = resistance (Ω), t = time (s).

---

## 🔋 Unit of Electrical Power

> [!important] Electrical Power
> $$\boxed{P = V \cdot I}$$
> ==The unit of electrical power is **1 Watt (W)** = 1 J/s.==

> [!question] Think About It
> How can we write mechanical power in a manner similar to electrical power?

> [!tip] Remember
> 1 W is a very small unit. In practice, **1 kW** (1000 W) is used.
>
> $$1 \text{ kWh} = 1 \text{ kW} \times 1 \text{ hr} = 1000 \text{ W} \times 3600 \text{ s} = 3.6 \times 10^6 \text{ J}$$
>
> ==**1 kWh (kilowatt-hour)** is the commercial unit of electrical energy, also called **1 unit**.==

---

## 🌡️ Heating Effect of Electric Current

> [!important] Heating Effect
> ==**When a resistor is connected in an electrical circuit, heat is produced in it due to the current. This is known as the heating effect of current.**==

Equipment using heating effect: water boilers, electric cookers, electric bulbs, electric heaters, electric irons, toasters.

| Equipment | Heating Element | Note |
|---|---|---|
| Electric heater/cooker | Nichrome alloy coil | High resistivity |
| Electric bulb | Tungsten wire (solenoid type) | Heated to ~3400°C, emits light |

> **Figure** — Coiled coil and solenoid-type coil for electric bulb and cooker (Fig 4.3)

### ⚡ Short Circuit and Fuse

The home electrical connection has **live**, **neutral**, and **earth** wires. The live and neutral wires have a potential difference of **220 V**.

If the plastic coating on the live and neutral wires fails, the two wires contact each other → a **large current** flows → heat generated → risk of fire.

**Fuse wire:** As a precaution, a fuse wire is included in the circuit. When excess current flows, the fuse wire melts and breaks the circuit — preventing mishaps.

> [!info] Do You Know?
> These days **miniature circuit breakers (MCBs)** are used in homes. When current suddenly increases, the MCB switch opens and stops current. Different types of MCBs are in use; for the entire house, the conventional fuse wire is still used.

> [!tip] Find Out
> Check the monthly electricity bill from your electricity distribution company. The bill specifies usage in **'Units'**. When 1 kWh of electrical energy is used, it is called **1 unit** of energy.

**Overloading:** In summer evenings, heavy use of lights, fans, ACs causes excessive current from the transformer → transformer fuse melts → supply shuts down.

---

## 🔬 Solved Examples

> [!example] Solved Example 1 — More Heat from Cut Wire?
>
> **Given:** 6 m nichrome wire, R = 22 Ω, V = 220 V. Compare heat from full wire vs. wire cut to half length.
>
> **Part A — Full wire:**
> $$P_A = \frac{V^2}{R} = \frac{220^2}{22} = \frac{48400}{22} = 2200 \text{ W}$$
>
> **Part B — Half-length wire (R halved → R = 11 Ω):**
> $$P_B = \frac{V^2}{R/2} = \frac{220^2}{11} = \frac{48400}{11} = 4400 \text{ W}$$
>
> **Answer:** **More heat (4400 W) is obtained after cutting the wire into half**, because resistance halves and power doubles at the same voltage.

> [!example] Solved Example 2 — Potential Difference from Heat Rate
>
> **Given:** R = 9 Ω, heat produced = 400 J per second (i.e., P = 400 W)
>
> **Step 1:** Find current using $P = I^2 R$:
> $$400 = I^2 \times 9 \implies I^2 = \frac{400}{9} \implies I = \frac{20}{3} \approx 6.67 \text{ A}$$
>
> **Step 2:** Find potential difference:
> $$V = I \times R = \frac{20}{3} \times 9 = 60 \text{ V}$$
>
> **Answer:** **Potential difference = 60 V**

> [!example] Solved Example 3 — Current and Resistance for Electric Iron
>
> **Given:** V = 220 V; P₁ = 1100 W (high temperature); P₂ = 330 W (low temperature)
>
> **High temperature setting:**
> $$I_1 = \frac{P_1}{V} = \frac{1100}{220} = 5 \text{ A}$$
> $$R_1 = \frac{V}{I_1} = \frac{220}{5} = 44 \text{ Ω}$$
>
> **Low temperature setting:**
> $$I_2 = \frac{P_2}{V} = \frac{330}{220} = 1.5 \text{ A}$$
> $$R_2 = \frac{V}{I_2} = \frac{220}{1.5} \approx 146.7 \text{ Ω}$$
>
> **Answer:** High setting: **I = 5 A, R = 44 Ω** | Low setting: **I = 1.5 A, R ≈ 146.7 Ω**

> [!example] Solved Example 4 — Power and Units Consumed by Bulb
>
> **Given:** V = 220 V, I = 0.45 A, time = 10 hours
>
> **Step 1:** Power:
> $$P = V \times I = 220 \times 0.45 = 99 \text{ W}$$
>
> **Step 2:** Energy in 10 hours:
> $$E = P \times t = 99 \text{ W} \times 10 \text{ h} = 990 \text{ Wh} = 0.99 \text{ kWh}$$
>
> **Answer:** The bulb is of **99 W** power. In 10 hours it consumes **0.99 kWh (≈ 1 unit)**.

---

## 🧲 Magnetic Effect of Electric Current

> [!example] Try This — Current and Magnetic Needle
>
> Connect a thick straight copper wire between A and B. Place a magnetic needle adjacent to it. Observe:
> - **Key open:** Needle points in its original direction (North).
> - **Key closed:** Needle deflects.
> - **Current reversed:** Needle deflects in opposite direction.
>
> **Conclusion:** A magnetic effect is observed due to current in the wire — electricity and magnetism are related!

> **Figure** — Magnetic needle deflection near a current-carrying wire (Fig 4.5)

> [!info] Introduction to Scientist — Hans Christian Oersted (1777–1851)
> Oersted observed in **1820** that when a current passes through a metal wire, the magnetic needle near the wire turns through a certain angle. He established the relation between electricity and magnetism. In his honour, the unit of intensity of the magnetic field is termed **Oersted**.

> [!example] Try This — Magnetic Field Pattern Around a Conductor
>
> Pass a thick copper wire through a cardboard. When a large current (~1 A) flows, the magnetic needle at different points on the cardboard points in different directions. Alternatively, sprinkle iron filings — they arrange in **circular patterns** around the wire.

> **Figure** — Magnetic field produced around a straight current-carrying conductor (Fig 4.6)

> [!important] Magnetic Field Around a Straight Conductor
> ==**A magnetic field is produced around a straight current-carrying conductor.**==
> - If current is unchanged, the magnetic field **decreases with distance** from the wire.
> - Magnetic lines of force are **concentric circles** — bigger and more spread out further away.
> - If current increases, the **intensity of the magnetic field increases**.

---

## 🧲 Right Hand Thumb Rule

> [!important] Right Hand Thumb Rule
> ==**Imagine holding the conductor in your right hand with the thumb pointing in the direction of current. The curled fingers point in the direction of the magnetic lines of force.**==

> **Figure** — Right hand thumb rule illustration (Fig 4.7)

> [!tip] Find Out
> The right hand thumb rule is also called **Maxwell's Cork-Screw Rule**. Find out what the cork-screw rule is.

---

## 🧲 Magnetic Field Produced by Current Through a Circular Loop

When a straight wire is bent into a loop, magnetic lines of force are produced at each point on the loop. As we go toward the centre of the loop, the concentric circles become so big that their arc appears as a straight line.

> **Figure** — Magnetic field produced by current through a loop of conducting wire (Fig 4.8)

Using the right hand thumb rule: every point on the loop contributes magnetic lines of force at the centre of the loop — **all in the same direction**.

If there are **n turns** in the loop, the magnetic field produced is **n times** that produced by a single loop.

---

## 🧲 Magnetic Field Due to a Current in a Solenoid

> [!important] Solenoid
> ==**A solenoid is a copper wire with resistive coating wound in a chain of loops (like a spring).**==

> **Figure** — Magnetic lines of force of a solenoid (Fig 4.9)

When current passes through a solenoid:
- The magnetic field pattern is very similar to a **bar magnet**.
- One open end acts as **North pole**, the other as **South pole**.
- Magnetic lines of force **inside the solenoid are parallel** to each other.
- The **magnetic field inside a solenoid is uniform** (constant intensity throughout).

---

## ⚡ Force Acting on Current-Carrying Conductor in a Magnetic Field

> [!example] Try This — Force on Wire in Magnetic Field
>
> Fix a flexible copper wire passing through the poles of a horseshoe magnet.
>
> - **No current:** Wire stays straight (position A).
> - **Current flows top to bottom:** Wire bends to position C.
> - **Current reversed (bottom to top):** Wire bends to position B.
>
> The direction of force is **perpendicular to both the magnetic field and the direction of current**.

> **Figure** — Force on a current-carrying conductor in a magnetic field; schematic diagram showing positions A, B, C (Fig 4.10)

> [!important]
> ==**A force is exerted on a current-carrying conductor placed in a magnetic field. The direction of this force depends on both the direction of current and the direction of the magnetic field.**==
>
> The force is **maximum** when the direction of current is **perpendicular** to the magnetic field.

---

## 🧲 Fleming's Left Hand Rule

> [!important] Fleming's Left Hand Rule
> ==**Stretch the left hand so that the thumb, index finger, and middle finger are mutually perpendicular:**==
> - ==**Index finger** → direction of the **magnetic field**==
> - ==**Middle finger** → direction of the **current**==
> - ==**Thumb** → direction of the **force** on the conductor==

> **Figure** — Fleming's left hand rule (Fig 4.11)

> [!example] Try This
> Determine the direction of the force on the wire in the experiment above using Fleming's left hand rule, and verify your finding.

---

## 💡 Electric Motor

> [!important] Electric Motor
> ==**A device that converts electrical energy into mechanical energy is called an electric motor.**==

Applications: fans, refrigerators, mixers, washing machines, computers, pumps.

### Construction and Working

A rectangular copper wire loop is placed between the N and S poles of a horseshoe magnet. Branches **AB** and **CD** are perpendicular to the magnetic field. The two ends of the loop connect to two halves (X and Y) of a **split ring** (commutator) on the axle. Stationary **carbon brushes E and F** contact the outer surfaces of X and Y.

> **Figure** — Electric motor: principle and working (Fig 4.13)

**Working:**
1. Current flows in branch AB (A to B). Fleming's left hand rule → force on AB is **downward**.
2. Current in CD is opposite → force on CD is **upward**.
3. Loop and axle rotate **anticlockwise**.
4. After half rotation, X contacts brush F and Y contacts brush E → current direction in loop reverses → current flows D→C→B→A.
5. Force on DC: **downward**; force on BA: **upward** → loop **continues rotating anticlockwise**.

The split ring (commutator) reverses current after each half rotation, maintaining continuous rotation in one direction.

---

## 🧲 Electromagnetic Induction

Faraday's research (1831): ==**An electric current can be produced in a conductor with the help of a moving magnet.**==

### ⚖️ Galvanometer

> [!info] Galvanometer
> A sensitive device working on the same principle as an electric motor. A coil between pole pieces of a magnet is connected to a pointer. When current flows, the coil rotates proportional to the current. The pointer deflects **on both sides of zero** depending on direction of current.
>
> Voltmeter and Ammeter also work on the same principle.

> **Figure** — Galvanometer (Fig 4.14)

> [!example] Try This — Faraday's Electromagnetic Induction (Fig 4.15)
>
> Keep a bar magnet below a copper wire connected to a galvanometer. Move the wire from A to B → galvanometer pointer **deflects**.
>
> Move the magnet (wire fixed) → pointer still deflects.
>
> **Conclusion:** Relative motion between wire and magnet produces current.

> [!example] Try This — Induction with Solenoid (Fig 4.16a)
>
> - Open the plug key (current in solenoid = 0): pointer deflects to one side, then returns to zero.
> - Close the plug key (current in solenoid resumes): pointer deflects to other side, then returns to zero.
> - Move the current-carrying solenoid relative to the coil: current is still produced in the coil.
> - **Faster displacement of solenoid → larger galvanometer deflection.**

> [!important] Faraday's Law of Electromagnetic Induction
> ==**Whenever the number of magnetic lines of force (magnetic flux) passing through a coil changes, a current is induced in the coil. This is known as Faraday's Law of Induction.**==
>
> The current produced is called the **induced current**.

---

## 🧲 Fleming's Right Hand Rule

The induced current in a conductor is maximum when the conductor moves **perpendicular** to the magnetic field.

> [!important] Fleming's Right Hand Rule
> ==**Stretch the thumb, index finger, and middle finger of the right hand so they are mutually perpendicular:**==
> - ==**Thumb** → direction of **motion of the conductor**==
> - ==**Index finger** → direction of the **magnetic field**==
> - ==**Middle finger** → direction of the **induced current**==

> **Figure** — Fleming's right hand rule (Fig 4.17)

> [!info] Introduction to Scientist — Michael Faraday (1791–1867)
> Michael Faraday was a self-taught experimental scientist. As a teenager he worked in a bookbinding shop, where reading books sparked his interest in science. Sir Humphrey Davy appointed him as a laboratory assistant at the Royal Institution, London. There he discovered the **laws of electromagnetic induction** and the **laws of electrolysis**. Several universities offered honorary degrees, but Faraday refused all such honours.

---

## ⚡ Alternating Current (AC) and Direct Current (DC)

> [!important] Key Definitions
> ==**Direct Current (DC)** — current flowing in one direction only. It can increase, be stable, or reduce, but is **not oscillatory**.==
>
> ==**Alternating Current (AC)** — current that changes in both magnitude and direction after equal intervals of time. It is oscillatory (sinusoidal), shown by the symbol **~**.==

| Feature | DC | AC |
|---|---|---|
| Direction | One direction only | Reverses periodically |
| Oscillation | Non-oscillatory | Oscillatory (sinusoidal) |
| Example | Battery/cell | Home supply |
| Symbol | — | ~ |

> **Figure** — Graphical comparison of AC and DC (Fig 4.18, 4.19)

> [!tip] India's AC Supply
> In India, power stations generate AC with a frequency of **50 Hz** (50 cycles per second — one cycle changes in 1/50 second). AC is used for long-distance transmission because it results in **minimum power loss**. Home supply is **AC at 220 V**.

---

## 💡 Electric Generator

Mechanical energy is used to rotate a current-carrying coil in a magnetic field to produce large electric current — this is the principle of the electric generator.

### AC Generator

**Construction:** Copper wire coil ABCD placed between two magnetic pole pieces. Two ends of the coil connect to conducting rings R₁ and R₂ via stationary **carbon brushes B₁ and B₂**, which connect to a galvanometer. The axle is rotated by an external machine.

> **Figure** — Electric generator (Fig 4.20)

**Working:**
1. Axle rotated → branch AB goes up, CD goes down (coil rotates clockwise).
2. By Fleming's right hand rule → current in AB: A→B; in CD: C→D.
3. In external circuit: current flows from B₂ to B₁ through galvanometer.
4. After **half rotation**, AB takes CD's position and vice versa → induced current reverses: D→C→B→A.
5. In external circuit, current flows from B₁ to B₂.
6. This reversal repeats → **alternating current (AC) is produced** → this is an **AC generator**.

### DC Generator

To make a DC generator, replace the two conducting rings with a **split ring** (as in an electric motor). The branch going upward is always in contact with one brush; downward branch always with the other → current flows in **one direction** in the external circuit → **DC generator**.

> [!question] Use Your Brain Power!
> Draw the diagram of a DC generator. Explain how DC current is obtained.

---

## ⚖️ Exercise

**1. Tell the odd one out. Give proper explanation.**
- a. Fuse wire, bad conductor, rubber gloves, generator.
- b. Voltmeter, Ammeter, galvanometer, thermometer.
- c. Loud speaker, microphone, electric motor, magnet.

**2. Explain the construction and working of the following. Draw a neat labelled diagram.**
- a. Electric motor
- b. Electric Generator (AC)

**3. Electromagnetic induction means —**
- a. Charging of an electric conductor.
- b. Production of magnetic field due to current flowing through a coil.
- c. Generation of a current in a coil due to relative motion between the coil and the magnet.
- d. Motion of the coil around the axle in an electric motor.

**4. Explain the difference:**
- AC generator and DC generator.

**5. Which device is used to produce electricity? Describe with a neat diagram.**

**6. How does the short circuit form? What is its effect?**

**7. Give Scientific reasons.**
- a. Tungsten metal is used to make a solenoid-type coil in an electric bulb.
- b. In electric equipment producing heat (iron, heater, boiler, toaster), an alloy such as Nichrome is used, not pure metals.
- c. For electric power transmission, copper or aluminium wire is used.
- d. In practice, the unit kWh is used for measuring electrical energy, rather than joule.

**8. Which statement correctly describes the magnetic field near a long, straight current-carrying conductor?**
- a. Magnetic lines of force are in a plane perpendicular to the conductor in the form of straight lines.
- b. Magnetic lines of force are parallel to the conductor on all sides.
- c. Magnetic lines of force are perpendicular to the conductor going radially outward.
- d. ==**Magnetic lines of force are concentric circles with the wire as the centre, in a plane perpendicular to the conductor.**== ✓

**9. What is a solenoid? Compare the magnetic field produced by a solenoid with the magnetic field of a bar magnet. Draw neat figures and name various components.**

**10. Name the following diagrams and explain the concept behind them.**

> **Figure** — Diagrams a, b, c to be identified (Fig 10)

**11. Identify the figures and explain their use.**

> **Figure** — Figures a, b to be identified (Fig 11)

**12. Solve the following examples.**

> [!example] Solved Example 12a
> **Given:** Power = 100 W, current = 3 A
> $$P = I^2 R \implies R = \frac{P}{I^2} = \frac{100}{9} \approx 11 \text{ Ω}$$
> **Answer: R ≈ 11 Ω**

> [!example] Solved Example 12b
> **Given:** Two bulbs — 100 W and 60 W, both on 220 V, connected in parallel.
> $$I_1 = \frac{P_1}{V} = \frac{100}{220} \approx 0.45 \text{ A}; \quad I_2 = \frac{P_2}{V} = \frac{60}{220} \approx 0.27 \text{ A}$$
> $$I_{\text{total}} = 0.45 + 0.27 = 0.72 \text{ A}$$
> **Answer: 0.72 A**

> [!example] Solved Example 12c
> **Given:** 500 W TV for 30 min; 600 W heater for 20 min.
> $$E_{\text{TV}} = 500 \times \frac{30}{60} = 250 \text{ Wh}$$
> $$E_{\text{heater}} = 600 \times \frac{20}{60} = 200 \text{ Wh}$$
> **Answer: The TV Set consumes more electrical energy (250 Wh vs 200 Wh).**

> [!example] Solved Example 12d
> **Given:** Electric iron — P = 1100 W, used 2 hrs/day, April (30 days), rate = Rs 5 per unit.
> $$E = 1100 \text{ W} \times 2 \text{ h} \times 30 = 66000 \text{ Wh} = 66 \text{ kWh}$$
> $$\text{Cost} = 66 \times 5 = \text{Rs } 330$$
> **Answer: Rs 330**

**Project:** Under guidance of your teacher, make a 'free-energy generator'.

---

> [!summary] Quick Reference — Key Formulas
>
> | Formula | Description |
> |---|---|
> | $$H = I^2 R t$$ | Joule's Law of Heating — heat produced in a resistor |
> | $$P = V \cdot I$$ | Electrical power |
> | $$P = I^2 R$$ | Power in terms of current and resistance |
> | $$P = \frac{V^2}{R}$$ | Power in terms of voltage and resistance |
> | $$1 \text{ kWh} = 3.6 \times 10^6 \text{ J}$$ | Commercial unit of electrical energy |
> | Right Hand Thumb Rule | Thumb → current direction; fingers → magnetic field direction |
> | Fleming's Left Hand Rule | Index → B field; Middle → Current; Thumb → Force (motor) |
> | Fleming's Right Hand Rule | Thumb → Motion; Index → B field; Middle → Induced current (generator) |
> | AC frequency (India) | 50 Hz |
> | Home supply voltage (India) | 220 V AC |
> | Magnetic field in solenoid | Uniform; similar to bar magnet |
> | Electric Motor | Electrical energy → Mechanical energy |
> | AC Generator | Mechanical energy → AC electrical energy |
> | DC Generator | Mechanical energy → DC electrical energy (uses split ring) |
