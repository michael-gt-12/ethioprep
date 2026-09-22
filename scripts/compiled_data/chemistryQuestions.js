"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chemistryQuestions = void 0;
exports.chemistryQuestions = [
    // Topic: Atomic Structure & Bonding (12 questions)
    {
        topicName: "Atomic Structure & Bonding",
        year: 2023,
        stem: "What is the total number of unpaired electrons in a neutral ground-state Fe²⁺ ion? (Atomic number of Fe = 26)",
        optionA: "2",
        optionB: "3",
        optionC: "4",
        optionD: "5",
        correctOption: "c",
        explanation: "Neutral Fe is [Ar] 4s² 3d⁶. When Fe loses 2 electrons to form Fe²⁺, electrons are removed from 4s first, leaving [Ar] 3d⁶. In the 3d subshell (5 orbitals), 1 orbital has a pair and 4 have single electrons. So there are 4 unpaired electrons.",
        difficulty: "medium"
    },
    {
        topicName: "Atomic Structure & Bonding",
        year: 2023,
        stem: "Which of the following molecules has a trigonal planar molecular geometry?",
        optionA: "NH3",
        optionB: "BF3",
        optionC: "PCl3",
        optionD: "H2O",
        correctOption: "b",
        explanation: "Boron has 3 valence electrons and forms 3 single bonds with Fluorine in BF3 with no lone pairs (sp² hybridization), resulting in a trigonal planar geometry with 120° bond angles.",
        difficulty: "easy"
    },
    {
        topicName: "Atomic Structure & Bonding",
        year: 2022,
        stem: "Which element has the highest first ionization energy among the following period 3 elements?",
        optionA: "Sodium (Na)",
        optionB: "Magnesium (Mg)",
        optionC: "Phosphorus (P)",
        optionD: "Argon (Ar)",
        correctOption: "d",
        explanation: "Ionization energy generally increases across a period from left to right. Noble gases have full outer shells and maximum effective nuclear charge, so Argon has the highest first ionization energy.",
        difficulty: "easy"
    },
    {
        topicName: "Atomic Structure & Bonding",
        year: 2021,
        stem: "What type of intermolecular force is primarily responsible for the unusually high boiling point of water compared to hydrogen sulfide (H2S)?",
        optionA: "London dispersion forces",
        optionB: "Dipole-induced dipole forces",
        optionC: "Hydrogen bonding",
        optionD: "Ionic bonding",
        correctOption: "c",
        explanation: "Water molecules form extensive intermolecular hydrogen bonds due to the high electronegativity difference between oxygen and hydrogen and the presence of two lone pairs on oxygen.",
        difficulty: "easy"
    },
    // Topic: Chemical Equilibrium & Kinetics (12 questions)
    {
        topicName: "Chemical Equilibrium & Kinetics",
        year: 2023,
        stem: "For the exothermic reaction: N2(g) + 3H2(g) ⇌ 2NH3(g) (ΔH = -92 kJ/mol), which change will shift the equilibrium position to the right?",
        optionA: "Increasing temperature",
        optionB: "Decreasing total pressure",
        optionC: "Increasing total pressure",
        optionD: "Removing N2 gas",
        correctOption: "c",
        explanation: "By Le Chatelier's principle, increasing pressure favors the side with fewer gas moles (4 moles on left vs 2 moles on right), shifting equilibrium to the right towards NH3 production.",
        difficulty: "easy"
    },
    {
        topicName: "Chemical Equilibrium & Kinetics",
        year: 2022,
        stem: "What is the pH of a 0.005 M aqueous solution of barium hydroxide, Ba(OH)2, assuming complete dissociation?",
        optionA: "2.0",
        optionB: "11.7",
        optionC: "12.0",
        optionD: "13.0",
        correctOption: "c",
        explanation: "Ba(OH)2 dissociates into Ba²⁺ + 2OH⁻. Thus [OH⁻] = 2 * 0.005 M = 0.01 M = 10⁻² M. pOH = -log[OH⁻] = 2. Since pH + pOH = 14, pH = 14 - 2 = 12.0.",
        difficulty: "medium"
    },
    {
        topicName: "Chemical Equilibrium & Kinetics",
        year: 2021,
        stem: "In a zero-order chemical reaction A -> products, how does the reaction rate depend on the concentration of reactant A?",
        optionA: "The rate is directly proportional to [A]",
        optionB: "The rate is proportional to [A]²",
        optionC: "The rate is completely independent of [A]",
        optionD: "The rate is inversely proportional to [A]",
        correctOption: "c",
        explanation: "For a zero-order reaction, Rate = k [A]⁰ = k. The rate of reaction is constant and independent of the reactant concentration.",
        difficulty: "easy"
    },
    {
        topicName: "Organic Chemistry & Polymers",
        year: 2023,
        stem: "What is the IUPAC name of the organic compound CH3-CH(CH3)-CH2-CH=CH2?",
        optionA: "4-methylpent-1-ene",
        optionB: "2-methylpent-4-ene",
        optionC: "4-methylpent-2-ene",
        optionD: "2-methylpent-1-ene",
        correctOption: "a",
        explanation: "Number the longest carbon chain containing the double bond starting from the end closest to the double bond: C1=C2-C3-C4(CH3)-C5. The double bond is at position 1 and methyl substituent is at C4, giving 4-methylpent-1-ene.",
        difficulty: "medium"
    },
    {
        topicName: "Organic Chemistry & Polymers",
        year: 2023,
        stem: "Which reagent is commonly used to distinguish an aldehyde from a ketone via the formation of a silver mirror?",
        optionA: "Lucas reagent",
        optionB: "Tollens' reagent",
        optionC: "Benedict's solution",
        optionD: "Grignard reagent",
        correctOption: "b",
        explanation: "Tollens' reagent (ammoniacal silver nitrate solution) oxidizes aldehydes to carboxylate ions while reducing Ag⁺ to metallic silver (silver mirror). Ketones do not react with Tollens' reagent.",
        difficulty: "easy"
    },
    {
        topicName: "Organic Chemistry & Polymers",
        year: 2022,
        stem: "The major product formed when 2-bromobutane is heated with alcoholic KOH is:",
        optionA: "But-1-ene",
        optionB: "But-2-ene",
        optionC: "Butan-2-ol",
        optionD: "Butane",
        correctOption: "b",
        explanation: "According to Zaitsev's rule, the dehydrohalogenation of 2-bromobutane with alcoholic KOH yields the more substituted, thermodynamically more stable alkene, which is but-2-ene (major product).",
        difficulty: "medium"
    },
    {
        topicName: "Organic Chemistry & Polymers",
        year: 2021,
        stem: "Which of the following polymers is a natural addition polymer?",
        optionA: "Nylon-6,6",
        optionB: "Natural rubber (polyisoprene)",
        optionC: "Dacron (polyester)",
        optionD: "Bakelite",
        correctOption: "b",
        explanation: "Natural rubber is cis-1,4-polyisoprene, formed through the addition polymerization of isoprene monomers. Nylon and Dacron are synthetic condensation polymers.",
        difficulty: "easy"
    },
    {
        topicName: "Chemical Equilibrium & Kinetics",
        year: 2023,
        stem: "In an electrochemical cell, what happens at the anode?",
        optionA: "Reduction takes place",
        optionB: "Oxidation takes place",
        optionC: "Electrons are gained",
        optionD: "Cations are discharged",
        correctOption: "b",
        explanation: "By definition, oxidation (loss of electrons) always occurs at the anode (An Ox), while reduction occurs at the cathode (Red Cat).",
        difficulty: "easy"
    },
    {
        topicName: "Chemical Equilibrium & Kinetics",
        year: 2022,
        stem: "What is the standard cell potential E°cell for a cell consisting of Zn/Zn²⁺ (E° = -0.76 V) and Cu/Cu²⁺ (E° = +0.34 V)?",
        optionA: "-0.42 V",
        optionB: "+0.42 V",
        optionC: "+1.10 V",
        optionD: "-1.10 V",
        correctOption: "c",
        explanation: "E°cell = E°cathode - E°anode = E°(Cu²⁺/Cu) - E°(Zn²⁺/Zn) = +0.34 V - (-0.76 V) = +1.10 V.",
        difficulty: "easy"
    },
    {
        topicName: "Atomic Structure & Bonding",
        year: 2020,
        stem: "Which quantum numbers designate a 3d subshell electron?",
        optionA: "n = 3, l = 1",
        optionB: "n = 3, l = 2",
        optionC: "n = 3, l = 3",
        optionD: "n = 2, l = 2",
        correctOption: "b",
        explanation: "Principal quantum number n corresponds to shell 3, and azimuthal quantum number l represents subshells: s (l=0), p (l=1), d (l=2), f (l=3). Thus for 3d, n = 3 and l = 2.",
        difficulty: "easy"
    },
    {
        topicName: "Organic Chemistry & Polymers",
        year: 2020,
        stem: "Saponification is the alkaline hydrolysis of:",
        optionA: "Proteins",
        optionB: "Fats and oils (triglycerides)",
        optionC: "Polysaccharides",
        optionD: "Alcohols",
        correctOption: "b",
        explanation: "Saponification is the base-catalyzed hydrolysis of triglycerides (esters of glycerol and fatty acids) with sodium or potassium hydroxide to yield soap and glycerol.",
        difficulty: "easy"
    },
    {
        topicName: "Chemical Equilibrium & Kinetics",
        year: 2020,
        stem: "If the rate constant of a first-order reaction is k = 0.0693 min⁻¹, what is the half-life t1/2 of the reaction?",
        optionA: "5 min",
        optionB: "10 min",
        optionC: "15 min",
        optionD: "20 min",
        correctOption: "b",
        explanation: "For a first-order reaction: t1/2 = ln(2) / k = 0.693 / 0.0693 min⁻¹ = 10 minutes.",
        difficulty: "easy"
    },
    {
        topicName: "Atomic Structure & Bonding",
        year: 2021,
        stem: "Which of the following compounds exhibits both ionic and covalent bonding?",
        optionA: "NaCl",
        optionB: "CH4",
        optionC: "NH4Cl",
        optionD: "CO2",
        correctOption: "c",
        explanation: "In ammonium chloride (NH4Cl), the ammonium ion (NH4⁺) has covalent N-H bonds, and it is bonded ionically to chloride ions (Cl⁻).",
        difficulty: "medium"
    },
    {
        topicName: "Chemical Equilibrium & Kinetics",
        year: 2023,
        stem: "A catalyst speeds up a chemical reaction by:",
        optionA: "Increasing the enthalpy change (ΔH) of the reaction",
        optionB: "Decreasing the activation energy (Ea) through an alternative mechanism",
        optionC: "Increasing the equilibrium constant Keq",
        optionD: "Decreasing the temperature required for reaction",
        correctOption: "b",
        explanation: "A catalyst provides an alternative reaction pathway with lower activation energy (Ea). It does not affect ΔH, ΔG, or the equilibrium constant Keq.",
        difficulty: "easy"
    }
];
