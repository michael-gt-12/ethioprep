export interface SeedQuestion {
  topicName: string;
  year: number;
  stem: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOption: "a" | "b" | "c" | "d";
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
  imageUrl?: string;
}

export const physicsQuestions: SeedQuestion[] = [
  // Topic: Kinematics & Dynamics (15 questions)
  {
    topicName: "Kinematics & Dynamics",
    year: 2023,
    stem: "A car accelerates uniformly from rest to a speed of 20 m/s in 5 seconds. What is the total distance traveled by the car during this time?",
    optionA: "25 m",
    optionB: "50 m",
    optionC: "100 m",
    optionD: "200 m",
    correctOption: "b",
    explanation: "Using the kinematic equation s = ut + (1/2)at². Since u = 0, a = (v - u)/t = 20/5 = 4 m/s². Thus, s = 0.5 * 4 * 5² = 50 m. Alternatively, s = ((u + v)/2) * t = (20/2) * 5 = 50 m.",
    difficulty: "easy"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2023,
    stem: "A ball is projected horizontally from the top of a 20 m high building with an initial velocity of 15 m/s. How far from the base of the building does the ball hit the ground? (Take g = 10 m/s²)",
    optionA: "15 m",
    optionB: "30 m",
    optionC: "45 m",
    optionD: "60 m",
    correctOption: "b",
    explanation: "Time of flight depends only on vertical displacement: h = (1/2)gt² => 20 = 5t² => t = 2 s. Horizontal distance = vx * t = 15 m/s * 2 s = 30 m.",
    difficulty: "medium"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2022,
    stem: "A body of mass 5 kg is pulled along a frictionless horizontal surface by a constant horizontal force of 25 N. What is the velocity of the body after moving 8 meters from rest?",
    optionA: "4 m/s",
    optionB: "5√2 m/s",
    optionC: "4√5 m/s",
    optionD: "8 m/s",
    correctOption: "c",
    explanation: "Work done W = F * s = 25 N * 8 m = 200 J. By the work-energy theorem, W = ΔKE = (1/2)mv² => 200 = 0.5 * 5 * v² => v² = 80 => v = √80 = 4√5 m/s (approx 8.94 m/s).",
    difficulty: "medium"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2022,
    stem: "Which of the following statements is true for a projectile launched at an angle θ with the horizontal in the absence of air resistance?",
    optionA: "Its acceleration is zero at the highest point of its trajectory.",
    optionB: "Its vertical velocity component remains constant throughout.",
    optionC: "Its horizontal velocity component remains constant throughout.",
    optionD: "Its total velocity is zero at the peak.",
    correctOption: "c",
    explanation: "Since there is no horizontal force acting on the projectile (neglecting air resistance), the horizontal acceleration is zero, meaning the horizontal velocity component ux = u*cos(θ) remains constant.",
    difficulty: "easy"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2021,
    stem: "A block of mass 2 kg rests on a rough horizontal surface with coefficient of static friction μs = 0.4. What minimum horizontal force is required to set the block in motion? (Take g = 10 m/s²)",
    optionA: "4 N",
    optionB: "8 N",
    optionC: "10 N",
    optionD: "20 N",
    correctOption: "b",
    explanation: "Normal force N = mg = 2 kg * 10 m/s² = 20 N. Limiting static friction fs(max) = μs * N = 0.4 * 20 N = 8 N. Therefore, a force slightly greater than 8 N is needed.",
    difficulty: "easy"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2021,
    stem: "Two masses m1 = 3 kg and m2 = 2 kg are connected by a light inextensible cord passing over a frictionless pulley (Atwood's machine). What is the acceleration of the system? (g = 10 m/s²)",
    optionA: "1 m/s²",
    optionB: "2 m/s²",
    optionC: "4 m/s²",
    optionD: "5 m/s²",
    correctOption: "b",
    explanation: "The acceleration of Atwood's machine is given by a = (m1 - m2)g / (m1 + m2) = (3 - 2)*10 / (3 + 2) = 10 / 5 = 2 m/s².",
    difficulty: "medium"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2020,
    stem: "A 1200 kg vehicle moving at 20 m/s collides with a stationary 800 kg truck and they stick together. What is their common speed immediately after the collision?",
    optionA: "10 m/s",
    optionB: "12 m/s",
    optionC: "14 m/s",
    optionD: "16 m/s",
    correctOption: "b",
    explanation: "By conservation of linear momentum: m1*v1 + m2*v2 = (m1 + m2)*V => (1200 * 20) + 0 = (1200 + 800) * V => 24000 = 2000 * V => V = 12 m/s.",
    difficulty: "medium"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2020,
    stem: "The area under a force versus displacement (F-x) graph represents which physical quantity?",
    optionA: "Momentum",
    optionB: "Power",
    optionC: "Work done",
    optionD: "Impulse",
    correctOption: "c",
    explanation: "Work is defined as the integral of Force with respect to displacement (W = ∫ F dx). Therefore, the area under an F-x graph represents the work done by the force.",
    difficulty: "easy"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2019,
    stem: "A particle moves in a circle of radius 4 m at a constant speed of 8 m/s. What is the magnitude of its centripetal acceleration?",
    optionA: "2 m/s²",
    optionB: "8 m/s²",
    optionC: "16 m/s²",
    optionD: "32 m/s²",
    correctOption: "c",
    explanation: "Centripetal acceleration is ac = v² / r = (8 m/s)² / 4 m = 64 / 4 = 16 m/s².",
    difficulty: "easy"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2019,
    stem: "A force F = (6i + 8j) N acts on a particle displacing it by s = (3i + 4j) m. What is the work done on the particle?",
    optionA: "14 J",
    optionB: "24 J",
    optionC: "50 J",
    optionD: "100 J",
    correctOption: "c",
    explanation: "Work is the scalar dot product of force and displacement: W = F · s = (6 * 3) + (8 * 4) = 18 + 32 = 50 Joules.",
    difficulty: "medium"
  },

  // Topic: Electromagnetism & Circuits (15 questions)
  {
    topicName: "Electromagnetism & Circuits",
    year: 2023,
    stem: "Three identical resistors of resistance R = 12 Ω are connected in parallel. What is their equivalent resistance?",
    optionA: "4 Ω",
    optionB: "12 Ω",
    optionC: "24 Ω",
    optionD: "36 Ω",
    correctOption: "a",
    explanation: "For n identical resistors in parallel, Req = R / n = 12 Ω / 3 = 4 Ω.",
    difficulty: "easy"
  },
  {
    topicName: "Electromagnetism & Circuits",
    year: 2023,
    stem: "A straight wire of length 0.5 m carrying a current of 4 A is placed perpendicular to a uniform magnetic field of 0.8 T. What is the magnetic force on the wire?",
    optionA: "0.8 N",
    optionB: "1.6 N",
    optionC: "3.2 N",
    optionD: "6.4 N",
    correctOption: "b",
    explanation: "Magnetic force on a current-carrying wire is F = I * L * B * sin(θ). Since it is perpendicular, θ = 90° and sin(90°) = 1. F = 4 A * 0.5 m * 0.8 T = 1.6 N.",
    difficulty: "easy"
  },
  {
    topicName: "Electromagnetism & Circuits",
    year: 2022,
    stem: "According to Faraday's law of electromagnetic induction, what determines the magnitude of the induced electromotive force (EMF)?",
    optionA: "The total magnetic flux linked with the coil.",
    optionB: "The rate of change of magnetic flux linkage.",
    optionC: "The electrical resistance of the wire.",
    optionD: "The shape and area of the coil alone.",
    correctOption: "b",
    explanation: "Faraday's law states that ε = -N (dΦB/dt). The induced EMF is directly proportional to the time rate of change of magnetic flux through the circuit.",
    difficulty: "easy"
  },
  {
    topicName: "Electromagnetism & Circuits",
    year: 2022,
    stem: "A parallel plate capacitor with plate area A and separation d has capacitance C. If the separation between the plates is halved and a dielectric of constant k = 4 is inserted, what is the new capacitance?",
    optionA: "2C",
    optionB: "4C",
    optionC: "8C",
    optionD: "16C",
    correctOption: "c",
    explanation: "Initial capacitance C = ε0*A / d. New capacitance C' = k*ε0*A / (d/2) = 2k * (ε0*A / d) = 2 * 4 * C = 8C.",
    difficulty: "medium"
  },
  {
    topicName: "Electromagnetism & Circuits",
    year: 2021,
    stem: "An electric heater rated at 220 V, 1100 W is operated for 2 hours. How much electrical energy does it consume in kilowatt-hours (kWh)?",
    optionA: "1.1 kWh",
    optionB: "2.2 kWh",
    optionC: "4.4 kWh",
    optionD: "22 kWh",
    correctOption: "b",
    explanation: "Energy E = Power * Time. P = 1100 W = 1.1 kW. E = 1.1 kW * 2 h = 2.2 kWh.",
    difficulty: "easy"
  },
  {
    topicName: "Electromagnetism & Circuits",
    year: 2021,
    stem: "What is the magnetic field inside a long ideal solenoid of n turns per unit length carrying current I?",
    optionA: "B = μ0 * n * I",
    optionB: "B = μ0 * I / (2πr)",
    optionC: "B = μ0 * N * I / (2R)",
    optionD: "B = 0",
    correctOption: "a",
    explanation: "The magnetic field inside an ideal long solenoid is uniform and given by Ampère's law as B = μ0 * n * I.",
    difficulty: "easy"
  },
  {
    topicName: "Electromagnetism & Circuits",
    year: 2020,
    stem: "A charged particle with charge q = +2 μC moves with velocity v = 3 × 10^6 m/s parallel to a magnetic field of B = 0.5 T. What is the magnetic force experienced by the charge?",
    optionA: "0 N",
    optionB: "1.5 N",
    optionC: "3.0 N",
    optionD: "6.0 N",
    correctOption: "a",
    explanation: "Magnetic Lorentz force is F = q(v × B) = q*v*B*sin(θ). Because the particle moves parallel to the magnetic field, θ = 0° and sin(0°) = 0, so F = 0 N.",
    difficulty: "easy"
  },
  {
    topicName: "Electromagnetism & Circuits",
    year: 2020,
    stem: "In an alternating current (AC) circuit containing pure inductance L, what is the phase relationship between voltage and current?",
    optionA: "Current and voltage are in phase.",
    optionB: "Current leads voltage by 90°.",
    optionC: "Voltage leads current by 90°.",
    optionD: "Voltage leads current by 180°.",
    correctOption: "c",
    explanation: "In an inductive AC circuit (ELI), voltage leads the current by π/2 radians or 90 degrees.",
    difficulty: "medium"
  },

  // Topic: Thermodynamics & Optics (10 questions)
  {
    topicName: "Thermodynamics & Optics",
    year: 2023,
    stem: "An ideal gas expands isothermally from volume V1 to V2. Which of the following is correct regarding this process?",
    optionA: "The change in internal energy ΔU = 0",
    optionB: "No heat is exchanged (Q = 0)",
    optionC: "The pressure of the gas remains constant",
    optionD: "Work done by the gas is zero",
    correctOption: "a",
    explanation: "In an isothermal process for an ideal gas, temperature remains constant. Since internal energy U depends solely on temperature, ΔU = 0, and Q = W.",
    difficulty: "easy"
  },
  {
    topicName: "Thermodynamics & Optics",
    year: 2023,
    stem: "A Carnot heat engine operates between temperatures of 600 K and 300 K. What is the maximum theoretical thermal efficiency of this engine?",
    optionA: "25%",
    optionB: "50%",
    optionC: "67%",
    optionD: "75%",
    correctOption: "b",
    explanation: "Carnot efficiency η = 1 - (Tc / Th) = 1 - (300 K / 600 K) = 1 - 0.5 = 0.5 or 50%.",
    difficulty: "easy"
  },
  {
    topicName: "Thermodynamics & Optics",
    year: 2022,
    stem: "Light travels from crown glass (index of refraction n = 1.50) into air (n = 1.00). What is the critical angle for total internal reflection?",
    optionA: "30.0°",
    optionB: "41.8°",
    optionC: "48.6°",
    optionD: "60.0°",
    correctOption: "b",
    explanation: "Snell's law at the critical angle gives sin(θc) = n2 / n1 = 1.00 / 1.50 = 2/3 ≈ 0.6667. θc = arcsin(0.6667) ≈ 41.8°.",
    difficulty: "medium"
  },
  {
    topicName: "Thermodynamics & Optics",
    year: 2022,
    stem: "A converging lens has a focal length of +15 cm. An object is placed 30 cm in front of the lens. What is the image distance and nature?",
    optionA: "+15 cm, virtual and erect",
    optionB: "+30 cm, real and inverted",
    optionC: "+60 cm, real and inverted",
    optionD: "-30 cm, virtual and inverted",
    correctOption: "b",
    explanation: "Using the thin lens formula 1/f = 1/do + 1/di => 1/15 = 1/30 + 1/di => 1/di = 1/15 - 1/30 = 1/30 => di = +30 cm. Because di is positive, the image is real and inverted, and same size since do = 2f.",
    difficulty: "medium"
  },
  {
    topicName: "Thermodynamics & Optics",
    year: 2021,
    stem: "Which law of thermodynamics establishes the concept of entropy and states that heat cannot spontaneously flow from a colder to a hotter body?",
    optionA: "Zeroth Law",
    optionB: "First Law",
    optionC: "Second Law",
    optionD: "Third Law",
    correctOption: "c",
    explanation: "The Second Law of Thermodynamics (Clausius statement and Kelvin-Planck statement) defines entropy and dictates the direction of spontaneous thermodynamic processes.",
    difficulty: "easy"
  },
  {
    topicName: "Thermodynamics & Optics",
    year: 2020,
    stem: "In Young's double-slit experiment, the slit separation is d = 0.2 mm, the screen distance is D = 1.0 m, and light of wavelength λ = 600 nm is used. What is the fringe width (distance between adjacent bright fringes)?",
    optionA: "1.5 mm",
    optionB: "3.0 mm",
    optionC: "4.5 mm",
    optionD: "6.0 mm",
    correctOption: "b",
    explanation: "Fringe width β = λ * D / d = (600 × 10^-9 m * 1.0 m) / (0.2 × 10^-3 m) = 3 × 10^-3 m = 3.0 mm.",
    difficulty: "medium"
  },
  {
    topicName: "Thermodynamics & Optics",
    year: 2019,
    stem: "A monoatomic ideal gas absorbs 500 J of heat while expanding isobarically at a constant pressure of 100 kPa. If its volume increases by 2.0 × 10⁻³ m³, what is the change in internal energy?",
    optionA: "200 J",
    optionB: "300 J",
    optionC: "500 J",
    optionD: "700 J",
    correctOption: "b",
    explanation: "Work done W = P * ΔV = 100,000 Pa * 2.0 × 10⁻³ m³ = 200 J. From the first law of thermodynamics: ΔU = Q - W = 500 J - 200 J = 300 J.",
    difficulty: "medium"
  },
  {
    topicName: "Thermodynamics & Optics",
    year: 2019,
    stem: "Which of the following optical phenomena demonstrates the wave nature of light rather than particle nature?",
    optionA: "Photoelectric effect",
    optionB: "Diffraction",
    optionC: "Compton scattering",
    optionD: "Blackbody radiation",
    correctOption: "b",
    explanation: "Diffraction, along with interference and polarization, are definitive wave phenomena. Photoelectric effect and Compton effect demonstrate the particle (photon) nature of light.",
    difficulty: "easy"
  },
  {
    topicName: "Thermodynamics & Optics",
    year: 2021,
    stem: "An object is placed 10 cm in front of a concave mirror of focal length 20 cm. What is the magnification of the image produced?",
    optionA: "-2",
    optionB: "+2",
    optionC: "+0.5",
    optionD: "-0.5",
    correctOption: "b",
    explanation: "Using mirror formula 1/f = 1/do + 1/di => 1/(-20) = 1/10 + 1/di... for concave mirror f = +20 cm. 1/20 = 1/10 + 1/di => 1/di = 1/20 - 1/10 = -1/20 => di = -20 cm (virtual). Magnification m = -di/do = -(-20)/10 = +2.",
    difficulty: "hard"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2023,
    stem: "A 0.5 kg stone is whirled in a vertical circle of radius 1.2 m at a constant speed of 6 m/s. What is the tension in the string at the lowest point of the circle? (g = 10 m/s²)",
    optionA: "10 N",
    optionB: "15 N",
    optionC: "20 N",
    optionD: "25 N",
    correctOption: "c",
    explanation: "At the lowest point, tension T - mg = m*v²/r => T = mg + m*v²/r = (0.5 * 10) + (0.5 * 36 / 1.2) = 5 + 15 = 20 N.",
    difficulty: "medium"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2022,
    stem: "A spring with spring constant k = 200 N/m is compressed by 0.1 m from its equilibrium position. What is the elastic potential energy stored in the spring?",
    optionA: "1 J",
    optionB: "2 J",
    optionC: "10 J",
    optionD: "20 J",
    correctOption: "a",
    explanation: "Elastic potential energy is PE = (1/2)kx² = 0.5 * 200 N/m * (0.1 m)² = 100 * 0.01 = 1.0 Joule.",
    difficulty: "easy"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2021,
    stem: "A rocket is launched vertically upward. At burnout, it has velocity v and height h. Which expression gives the maximum height H attained by the rocket? (Neglect air resistance)",
    optionA: "H = h + v²/(2g)",
    optionB: "H = h + v²/g",
    optionC: "H = h + 2gv²",
    optionD: "H = v²/(2g)",
    correctOption: "a",
    explanation: "After burnout, the rocket moves freely under gravity. By conservation of energy, the additional height climbed is Δh = v²/(2g). Total maximum height H = h + v²/(2g).",
    difficulty: "medium"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2020,
    stem: "What is the dimensional formula for gravitational constant G?",
    optionA: "[M⁻¹ L³ T⁻²]",
    optionB: "[M¹ L³ T⁻²]",
    optionC: "[M⁻¹ L² T⁻¹]",
    optionD: "[M L² T⁻²]",
    correctOption: "a",
    explanation: "From Newton's law F = G*m1*m2 / r² => G = F*r² / m² = [M L T⁻²][L²] / [M²] = [M⁻¹ L³ T⁻²].",
    difficulty: "medium"
  },
  {
    topicName: "Electromagnetism & Circuits",
    year: 2023,
    stem: "A galvanometer of resistance 50 Ω gives full-scale deflection for a current of 10 mA. To convert it into an ammeter reading up to 5 A, what shunt resistance is required?",
    optionA: "0.100 Ω",
    optionB: "0.102 Ω",
    optionC: "0.200 Ω",
    optionD: "0.500 Ω",
    correctOption: "a",
    explanation: "Shunt resistance S = (Ig * G) / (I - Ig) = (0.01 A * 50 Ω) / (5 - 0.01) = 0.5 / 4.99 ≈ 0.100 Ω.",
    difficulty: "hard"
  },
  {
    topicName: "Electromagnetism & Circuits",
    year: 2022,
    stem: "Two point charges +4 μC and -1 μC are placed in air 30 cm apart. At what distance from the -1 μC charge along the line joining them is the net electric field zero?",
    optionA: "10 cm",
    optionB: "20 cm",
    optionC: "30 cm",
    optionD: "60 cm",
    correctOption: "c",
    explanation: "Let the distance from -1 μC charge be x (outside the charges, on the side of the smaller charge). E1 = E2 => k*4/(30 + x)² = k*1/x² => 2/(30 + x) = 1/x => 2x = 30 + x => x = 30 cm.",
    difficulty: "hard"
  },
  {
    topicName: "Electromagnetism & Circuits",
    year: 2021,
    stem: "What is the electric potential at the center of a square of side 0.2 m having four equal charges of +2 μC placed at its four corners?",
    optionA: "0 V",
    optionB: "2.54 × 10⁵ V",
    optionC: "5.09 × 10⁵ V",
    optionD: "1.02 × 10⁶ V",
    correctOption: "c",
    explanation: "Distance from each corner to center is r = (s/√2) = 0.2 / 1.414 = 0.1414 m. Total potential V = 4 * (k*q/r) = 4 * (9 × 10⁹ * 2 × 10⁻⁶ / 0.1414) ≈ 5.09 × 10⁵ V.",
    difficulty: "medium"
  },
  {
    topicName: "Electromagnetism & Circuits",
    year: 2020,
    stem: "An AC source is given by V = 282.8 sin(314 t) Volts. What is the root mean square (RMS) voltage and frequency of this source?",
    optionA: "Vrms = 200 V, f = 50 Hz",
    optionB: "Vrms = 282.8 V, f = 50 Hz",
    optionC: "Vrms = 200 V, f = 60 Hz",
    optionD: "Vrms = 141.4 V, f = 50 Hz",
    correctOption: "a",
    explanation: "Peak voltage V0 = 282.8 V, so Vrms = V0 / √2 = 282.8 / 1.414 = 200 V. Angular frequency ω = 2πf = 314 rad/s => f = 314 / (2 * 3.14) = 50 Hz.",
    difficulty: "medium"
  },
  {
    topicName: "Kinematics & Dynamics",
    year: 2022,
    stem: "A 2 kg block slides down a 30° inclined plane of length 4 m from rest. If the plane is frictionless, what is its kinetic energy at the bottom? (g = 10 m/s²)",
    optionA: "20 J",
    optionB: "40 J",
    optionC: "60 J",
    optionD: "80 J",
    correctOption: "b",
    explanation: "Vertical height h = L * sin(30°) = 4 m * 0.5 = 2 m. By conservation of mechanical energy: KE = PE_initial = m*g*h = 2 kg * 10 m/s² * 2 m = 40 Joules.",
    difficulty: "easy"
  },
  {
    topicName: "Thermodynamics & Optics",
    year: 2023,
    stem: "Which thermodynamic process takes place without any heat transfer between the system and its surroundings?",
    optionA: "Isobaric",
    optionB: "Isochoric",
    optionC: "Isothermal",
    optionD: "Adiabatic",
    correctOption: "d",
    explanation: "An adiabatic process is one in which no heat enters or leaves the system (Q = 0). Thus, ΔU = -W.",
    difficulty: "easy"
  },
  {
    topicName: "Electromagnetism & Circuits",
    year: 2019,
    stem: "What is the magnetic force between two parallel long wires separated by distance d carrying currents I1 and I2 in the same direction?",
    optionA: "Repulsive with force proportional to 1/d²",
    optionB: "Attractive with force proportional to 1/d",
    optionC: "Repulsive with force proportional to 1/d",
    optionD: "Zero",
    correctOption: "b",
    explanation: "Parallel currents in the same direction attract each other with force per unit length F/L = (μ0 * I1 * I2) / (2πd), which is proportional to 1/d.",
    difficulty: "medium"
  },
  {
    topicName: "Thermodynamics & Optics",
    year: 2020,
    stem: "What happens to the wavelength and frequency of light as it passes from air into water (n = 1.33)?",
    optionA: "Frequency decreases, wavelength remains constant.",
    optionB: "Frequency remains constant, wavelength decreases.",
    optionC: "Both frequency and wavelength decrease.",
    optionD: "Both frequency and wavelength increase.",
    correctOption: "b",
    explanation: "The frequency of light is determined solely by the source and does not change when moving between media. The wave speed decreases (v = c/n), so wavelength decreases proportionally (λ = v/f = λ0/n).",
    difficulty: "easy"
  }
];
