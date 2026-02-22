// row = period row (1-7 for main table, 9-10 for lanthanides/actinides)
// col = group column (1-18)
// category: alkali-metal, alkaline-earth, transition-metal, post-transition,
//           metalloid, nonmetal, halogen, noble-gas, lanthanide, actinide

const elements = [
  // Period 1
  { number: 1,   symbol: "H",  name: "Hydrogen",      row: 1, col: 1,  category: "nonmetal" },
  { number: 2,   symbol: "He", name: "Helium",         row: 1, col: 18, category: "noble-gas" },

  // Period 2
  { number: 3,   symbol: "Li", name: "Lithium",        row: 2, col: 1,  category: "alkali-metal" },
  { number: 4,   symbol: "Be", name: "Beryllium",      row: 2, col: 2,  category: "alkaline-earth" },
  { number: 5,   symbol: "B",  name: "Boron",          row: 2, col: 13, category: "metalloid" },
  { number: 6,   symbol: "C",  name: "Carbon",         row: 2, col: 14, category: "nonmetal" },
  { number: 7,   symbol: "N",  name: "Nitrogen",       row: 2, col: 15, category: "nonmetal" },
  { number: 8,   symbol: "O",  name: "Oxygen",         row: 2, col: 16, category: "nonmetal" },
  { number: 9,   symbol: "F",  name: "Fluorine",       row: 2, col: 17, category: "halogen" },
  { number: 10,  symbol: "Ne", name: "Neon",           row: 2, col: 18, category: "noble-gas" },

  // Period 3
  { number: 11,  symbol: "Na", name: "Sodium",         row: 3, col: 1,  category: "alkali-metal" },
  { number: 12,  symbol: "Mg", name: "Magnesium",      row: 3, col: 2,  category: "alkaline-earth" },
  { number: 13,  symbol: "Al", name: "Aluminum",       row: 3, col: 13, category: "post-transition" },
  { number: 14,  symbol: "Si", name: "Silicon",        row: 3, col: 14, category: "metalloid" },
  { number: 15,  symbol: "P",  name: "Phosphorus",     row: 3, col: 15, category: "nonmetal" },
  { number: 16,  symbol: "S",  name: "Sulfur",         row: 3, col: 16, category: "nonmetal" },
  { number: 17,  symbol: "Cl", name: "Chlorine",       row: 3, col: 17, category: "halogen" },
  { number: 18,  symbol: "Ar", name: "Argon",          row: 3, col: 18, category: "noble-gas" },

  // Period 4
  { number: 19,  symbol: "K",  name: "Potassium",      row: 4, col: 1,  category: "alkali-metal" },
  { number: 20,  symbol: "Ca", name: "Calcium",        row: 4, col: 2,  category: "alkaline-earth" },
  { number: 21,  symbol: "Sc", name: "Scandium",       row: 4, col: 3,  category: "transition-metal" },
  { number: 22,  symbol: "Ti", name: "Titanium",       row: 4, col: 4,  category: "transition-metal" },
  { number: 23,  symbol: "V",  name: "Vanadium",       row: 4, col: 5,  category: "transition-metal" },
  { number: 24,  symbol: "Cr", name: "Chromium",       row: 4, col: 6,  category: "transition-metal" },
  { number: 25,  symbol: "Mn", name: "Manganese",      row: 4, col: 7,  category: "transition-metal" },
  { number: 26,  symbol: "Fe", name: "Iron",           row: 4, col: 8,  category: "transition-metal" },
  { number: 27,  symbol: "Co", name: "Cobalt",         row: 4, col: 9,  category: "transition-metal" },
  { number: 28,  symbol: "Ni", name: "Nickel",         row: 4, col: 10, category: "transition-metal" },
  { number: 29,  symbol: "Cu", name: "Copper",         row: 4, col: 11, category: "transition-metal" },
  { number: 30,  symbol: "Zn", name: "Zinc",           row: 4, col: 12, category: "transition-metal" },
  { number: 31,  symbol: "Ga", name: "Gallium",        row: 4, col: 13, category: "post-transition" },
  { number: 32,  symbol: "Ge", name: "Germanium",      row: 4, col: 14, category: "metalloid" },
  { number: 33,  symbol: "As", name: "Arsenic",        row: 4, col: 15, category: "metalloid" },
  { number: 34,  symbol: "Se", name: "Selenium",       row: 4, col: 16, category: "nonmetal" },
  { number: 35,  symbol: "Br", name: "Bromine",        row: 4, col: 17, category: "halogen" },
  { number: 36,  symbol: "Kr", name: "Krypton",        row: 4, col: 18, category: "noble-gas" },

  // Period 5
  { number: 37,  symbol: "Rb", name: "Rubidium",       row: 5, col: 1,  category: "alkali-metal" },
  { number: 38,  symbol: "Sr", name: "Strontium",      row: 5, col: 2,  category: "alkaline-earth" },
  { number: 39,  symbol: "Y",  name: "Yttrium",        row: 5, col: 3,  category: "transition-metal" },
  { number: 40,  symbol: "Zr", name: "Zirconium",      row: 5, col: 4,  category: "transition-metal" },
  { number: 41,  symbol: "Nb", name: "Niobium",        row: 5, col: 5,  category: "transition-metal" },
  { number: 42,  symbol: "Mo", name: "Molybdenum",     row: 5, col: 6,  category: "transition-metal" },
  { number: 43,  symbol: "Tc", name: "Technetium",     row: 5, col: 7,  category: "transition-metal" },
  { number: 44,  symbol: "Ru", name: "Ruthenium",      row: 5, col: 8,  category: "transition-metal" },
  { number: 45,  symbol: "Rh", name: "Rhodium",        row: 5, col: 9,  category: "transition-metal" },
  { number: 46,  symbol: "Pd", name: "Palladium",      row: 5, col: 10, category: "transition-metal" },
  { number: 47,  symbol: "Ag", name: "Silver",         row: 5, col: 11, category: "transition-metal" },
  { number: 48,  symbol: "Cd", name: "Cadmium",        row: 5, col: 12, category: "transition-metal" },
  { number: 49,  symbol: "In", name: "Indium",         row: 5, col: 13, category: "post-transition" },
  { number: 50,  symbol: "Sn", name: "Tin",            row: 5, col: 14, category: "post-transition" },
  { number: 51,  symbol: "Sb", name: "Antimony",       row: 5, col: 15, category: "metalloid" },
  { number: 52,  symbol: "Te", name: "Tellurium",      row: 5, col: 16, category: "metalloid" },
  { number: 53,  symbol: "I",  name: "Iodine",         row: 5, col: 17, category: "halogen" },
  { number: 54,  symbol: "Xe", name: "Xenon",          row: 5, col: 18, category: "noble-gas" },

  // Period 6
  { number: 55,  symbol: "Cs", name: "Cesium",         row: 6, col: 1,  category: "alkali-metal" },
  { number: 56,  symbol: "Ba", name: "Barium",         row: 6, col: 2,  category: "alkaline-earth" },
  // 57-71 are lanthanides (row 9)
  { number: 72,  symbol: "Hf", name: "Hafnium",        row: 6, col: 4,  category: "transition-metal" },
  { number: 73,  symbol: "Ta", name: "Tantalum",       row: 6, col: 5,  category: "transition-metal" },
  { number: 74,  symbol: "W",  name: "Tungsten",       row: 6, col: 6,  category: "transition-metal" },
  { number: 75,  symbol: "Re", name: "Rhenium",        row: 6, col: 7,  category: "transition-metal" },
  { number: 76,  symbol: "Os", name: "Osmium",         row: 6, col: 8,  category: "transition-metal" },
  { number: 77,  symbol: "Ir", name: "Iridium",        row: 6, col: 9,  category: "transition-metal" },
  { number: 78,  symbol: "Pt", name: "Platinum",       row: 6, col: 10, category: "transition-metal" },
  { number: 79,  symbol: "Au", name: "Gold",           row: 6, col: 11, category: "transition-metal" },
  { number: 80,  symbol: "Hg", name: "Mercury",        row: 6, col: 12, category: "transition-metal" },
  { number: 81,  symbol: "Tl", name: "Thallium",       row: 6, col: 13, category: "post-transition" },
  { number: 82,  symbol: "Pb", name: "Lead",           row: 6, col: 14, category: "post-transition" },
  { number: 83,  symbol: "Bi", name: "Bismuth",        row: 6, col: 15, category: "post-transition" },
  { number: 84,  symbol: "Po", name: "Polonium",       row: 6, col: 16, category: "post-transition" },
  { number: 85,  symbol: "At", name: "Astatine",       row: 6, col: 17, category: "halogen" },
  { number: 86,  symbol: "Rn", name: "Radon",          row: 6, col: 18, category: "noble-gas" },

  // Period 7
  { number: 87,  symbol: "Fr", name: "Francium",       row: 7, col: 1,  category: "alkali-metal" },
  { number: 88,  symbol: "Ra", name: "Radium",         row: 7, col: 2,  category: "alkaline-earth" },
  // 89-103 are actinides (row 10)
  { number: 104, symbol: "Rf", name: "Rutherfordium",  row: 7, col: 4,  category: "transition-metal" },
  { number: 105, symbol: "Db", name: "Dubnium",        row: 7, col: 5,  category: "transition-metal" },
  { number: 106, symbol: "Sg", name: "Seaborgium",     row: 7, col: 6,  category: "transition-metal" },
  { number: 107, symbol: "Bh", name: "Bohrium",        row: 7, col: 7,  category: "transition-metal" },
  { number: 108, symbol: "Hs", name: "Hassium",        row: 7, col: 8,  category: "transition-metal" },
  { number: 109, symbol: "Mt", name: "Meitnerium",     row: 7, col: 9,  category: "transition-metal" },
  { number: 110, symbol: "Ds", name: "Darmstadtium",   row: 7, col: 10, category: "transition-metal" },
  { number: 111, symbol: "Rg", name: "Roentgenium",    row: 7, col: 11, category: "transition-metal" },
  { number: 112, symbol: "Cn", name: "Copernicium",    row: 7, col: 12, category: "transition-metal" },
  { number: 113, symbol: "Nh", name: "Nihonium",       row: 7, col: 13, category: "post-transition" },
  { number: 114, symbol: "Fl", name: "Flerovium",      row: 7, col: 14, category: "post-transition" },
  { number: 115, symbol: "Mc", name: "Moscovium",      row: 7, col: 15, category: "post-transition" },
  { number: 116, symbol: "Lv", name: "Livermorium",    row: 7, col: 16, category: "post-transition" },
  { number: 117, symbol: "Ts", name: "Tennessine",     row: 7, col: 17, category: "halogen" },
  { number: 118, symbol: "Og", name: "Oganesson",      row: 7, col: 18, category: "noble-gas" },

  // Lanthanides (row 9, cols 3-17)
  { number: 57,  symbol: "La", name: "Lanthanum",      row: 9, col: 3,  category: "lanthanide" },
  { number: 58,  symbol: "Ce", name: "Cerium",         row: 9, col: 4,  category: "lanthanide" },
  { number: 59,  symbol: "Pr", name: "Praseodymium",   row: 9, col: 5,  category: "lanthanide" },
  { number: 60,  symbol: "Nd", name: "Neodymium",      row: 9, col: 6,  category: "lanthanide" },
  { number: 61,  symbol: "Pm", name: "Promethium",     row: 9, col: 7,  category: "lanthanide" },
  { number: 62,  symbol: "Sm", name: "Samarium",       row: 9, col: 8,  category: "lanthanide" },
  { number: 63,  symbol: "Eu", name: "Europium",       row: 9, col: 9,  category: "lanthanide" },
  { number: 64,  symbol: "Gd", name: "Gadolinium",     row: 9, col: 10, category: "lanthanide" },
  { number: 65,  symbol: "Tb", name: "Terbium",        row: 9, col: 11, category: "lanthanide" },
  { number: 66,  symbol: "Dy", name: "Dysprosium",     row: 9, col: 12, category: "lanthanide" },
  { number: 67,  symbol: "Ho", name: "Holmium",        row: 9, col: 13, category: "lanthanide" },
  { number: 68,  symbol: "Er", name: "Erbium",         row: 9, col: 14, category: "lanthanide" },
  { number: 69,  symbol: "Tm", name: "Thulium",        row: 9, col: 15, category: "lanthanide" },
  { number: 70,  symbol: "Yb", name: "Ytterbium",      row: 9, col: 16, category: "lanthanide" },
  { number: 71,  symbol: "Lu", name: "Lutetium",       row: 9, col: 17, category: "lanthanide" },

  // Actinides (row 10, cols 3-17)
  { number: 89,  symbol: "Ac", name: "Actinium",       row: 10, col: 3,  category: "actinide" },
  { number: 90,  symbol: "Th", name: "Thorium",        row: 10, col: 4,  category: "actinide" },
  { number: 91,  symbol: "Pa", name: "Protactinium",   row: 10, col: 5,  category: "actinide" },
  { number: 92,  symbol: "U",  name: "Uranium",        row: 10, col: 6,  category: "actinide" },
  { number: 93,  symbol: "Np", name: "Neptunium",      row: 10, col: 7,  category: "actinide" },
  { number: 94,  symbol: "Pu", name: "Plutonium",      row: 10, col: 8,  category: "actinide" },
  { number: 95,  symbol: "Am", name: "Americium",      row: 10, col: 9,  category: "actinide" },
  { number: 96,  symbol: "Cm", name: "Curium",         row: 10, col: 10, category: "actinide" },
  { number: 97,  symbol: "Bk", name: "Berkelium",      row: 10, col: 11, category: "actinide" },
  { number: 98,  symbol: "Cf", name: "Californium",    row: 10, col: 12, category: "actinide" },
  { number: 99,  symbol: "Es", name: "Einsteinium",    row: 10, col: 13, category: "actinide" },
  { number: 100, symbol: "Fm", name: "Fermium",        row: 10, col: 14, category: "actinide" },
  { number: 101, symbol: "Md", name: "Mendelevium",    row: 10, col: 15, category: "actinide" },
  { number: 102, symbol: "No", name: "Nobelium",       row: 10, col: 16, category: "actinide" },
  { number: 103, symbol: "Lr", name: "Lawrencium",     row: 10, col: 17, category: "actinide" },
];

export default elements;

// Placeholder cells shown in period 6/7 col 3 to indicate lanthanide/actinide rows
export const lanthanidePlaceholder = { row: 6, col: 3, label: "57-71" };
export const actinidePlaceholder   = { row: 7, col: 3, label: "89-103" };
