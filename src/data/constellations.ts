import type { Constellation } from '../types'

// Constellation asterisms defined as polylines of [ra_hours, dec_degrees] coordinates.
// Each "line" is an array of waypoints that get connected in sequence.
// Stars are matched to the nearest catalog entry at render time.

export const CONSTELLATIONS: Constellation[] = [
  {
    abbr: 'Ori',
    name: 'Orion',
    labelPos: [5.60, -1.2],
    lines: [
      { from: [5.9194, 7.4072], to: [5.6036, -1.2019] },   // Betelgeuse → Alnilam
      { from: [5.4188, 6.3497], to: [5.5333, -0.2992] },   // Bellatrix → Mintaka
      { from: [5.5333, -0.2992], to: [5.6036, -1.2019] },  // Mintaka → Alnilam
      { from: [5.6036, -1.2019], to: [5.6795, -1.9426] },  // Alnilam → Alnitak
      { from: [5.2423, -8.2017], to: [5.6795, -1.9426] },  // Rigel → Alnitak
      { from: [4.9268, -5.9091], to: [5.6795, -1.9426] },  // Saiph → Alnitak
      { from: [5.9194, 7.4072], to: [5.5881, 9.9342] },    // Betelgeuse → Meissa
      { from: [5.4188, 6.3497], to: [5.5881, 9.9342] },    // Bellatrix → Meissa
      { from: [5.2423, -8.2017], to: [4.9268, -5.9091] },  // Rigel → Saiph
      { from: [5.9194, 7.4072], to: [5.4188, 6.3497] },    // Betelgeuse → Bellatrix
    ],
  },
  {
    abbr: 'UMa',
    name: 'Ursa Major',
    labelPos: [11.50, 55.0],
    lines: [
      { from: [11.0621, 61.7508], to: [11.0621, 56.3825] }, // Dubhe → Merak
      { from: [11.0621, 56.3825], to: [10.2834, 56.3825] }, // Merak → Phecda
      { from: [10.2834, 56.3825], to: [12.2568, 57.0326] }, // Phecda → Megrez
      { from: [12.2568, 57.0326], to: [11.0621, 61.7508] }, // Megrez → Dubhe
      { from: [12.2568, 57.0326], to: [12.9004, 55.9598] }, // Megrez → Alioth
      { from: [12.9004, 55.9598], to: [13.7923, 49.3133] }, // Alioth → Alkaid (η UMa)
    ],
  },
  {
    abbr: 'UMi',
    name: 'Ursa Minor',
    labelPos: [15.00, 78.0],
    lines: [
      { from: [2.5304, 89.2641], to: [17.5367, 86.5864] }, // Polaris → Zeta UMi
      { from: [17.5367, 86.5864], to: [16.2919, 75.7553] }, // Zeta → Epsilon
      { from: [16.2919, 75.7553], to: [15.7344, 77.7944] }, // Epsilon → Pherkad
      { from: [15.7344, 77.7944], to: [16.7660, 82.0374] }, // Pherkad → Kochab
      { from: [16.7660, 82.0374], to: [17.5367, 86.5864] }, // Kochab → Zeta (back)
    ],
  },
  {
    abbr: 'Cas',
    name: 'Cassiopeia',
    labelPos: [1.00, 61.0],
    lines: [
      { from: [0.6551, 56.5374], to: [0.1452, 59.1497] }, // Schedar → Gamma
      { from: [0.1452, 59.1497], to: [0.9452, 60.7167] }, // Gamma → Caph
      { from: [0.9452, 60.7167], to: [1.4300, 60.2353] }, // Caph → Ruchbah
      { from: [1.4300, 60.2353], to: [1.9065, 63.6700] }, // Ruchbah → Segin
    ],
  },
  {
    abbr: 'Cyg',
    name: 'Cygnus',
    labelPos: [20.50, 40.0],
    lines: [
      { from: [20.6905, 45.2803], to: [20.4181, 40.2567] }, // Deneb → Sadr
      { from: [20.4181, 40.2567], to: [19.5122, 27.9597] }, // Sadr → Delta Cyg
      { from: [19.5122, 32.6897], to: [20.4181, 40.2567] }, // Albireo → Sadr (wing)
      { from: [20.4181, 40.2567], to: [21.2157, 30.2270] }, // Sadr → Gienah (wing)
      { from: [20.4181, 40.2567], to: [20.7705, 33.9703] }, // Sadr → Epsilon
    ],
  },
  {
    abbr: 'Leo',
    name: 'Leo',
    labelPos: [10.80, 16.0],
    lines: [
      { from: [10.1395, 11.9672], to: [10.3322, 19.8414] }, // Regulus → Algieba
      { from: [10.3322, 19.8414], to: [9.7646, 23.7742] },  // Algieba → Rasalas
      { from: [9.7646, 23.7742], to: [10.8938, 34.2153] },  // Rasalas → Adhafera
      { from: [10.8938, 34.2153], to: [10.3322, 19.8414] }, // Adhafera → Algieba
      { from: [10.1395, 11.9672], to: [11.2352, 20.5236] }, // Regulus → Zosma
      { from: [11.2352, 20.5236], to: [11.8349, 14.5722] }, // Zosma → Denebola
      { from: [11.8349, 14.5722], to: [11.2352, 20.5236] }, // Denebola → Chort
    ],
  },
  {
    abbr: 'Sco',
    name: 'Scorpius',
    labelPos: [16.80, -30.0],
    lines: [
      { from: [16.0050, -22.6217], to: [16.3591, -28.2160] }, // Beta → Pi
      { from: [16.3591, -28.2160], to: [16.4901, -26.4320] }, // Pi → Antares
      { from: [16.4901, -26.4320], to: [16.8352, -34.2928] }, // Antares → Girtab
      { from: [16.8352, -34.2928], to: [16.9997, -37.1035] }, // Girtab → Upsilon
      { from: [16.9997, -37.1035], to: [17.1202, -43.2394] }, // Upsilon → Alniyat
      { from: [17.1202, -43.2394], to: [17.5603, -37.1035] }, // Alniyat → Shaula
      { from: [17.5603, -37.1035], to: [17.2082, -43.2394] }, // Shaula → Lesath
    ],
  },
  {
    abbr: 'Gem',
    name: 'Gemini',
    labelPos: [7.10, 23.0],
    lines: [
      { from: [7.5766, 31.8883], to: [6.7490, 25.1311] }, // Castor → Tejat
      { from: [7.7553, 28.0262], to: [6.6285, 16.3994] }, // Pollux → Propus
      { from: [7.5766, 31.8883], to: [7.7553, 28.0262] }, // Castor → Pollux
      { from: [7.7553, 28.0262], to: [7.0680, 20.5700] }, // Pollux → Alzirr
      { from: [6.7490, 25.1311], to: [6.3284, 22.5144] }, // Tejat → Alhena
      { from: [6.3284, 22.5144], to: [7.0680, 20.5700] }, // Alhena → Alzirr
    ],
  },
  {
    abbr: 'Tau',
    name: 'Taurus',
    labelPos: [4.50, 17.0],
    lines: [
      { from: [4.5987, 16.5093], to: [4.0404, 12.4900] }, // Aldebaran → Ain
      { from: [4.5987, 16.5093], to: [5.4382, 28.6075] }, // Aldebaran → Elnath
      { from: [5.4382, 28.6075], to: [3.7914, 24.1050] }, // Elnath → Alcyone (Pleiades)
      { from: [4.5987, 16.5093], to: [4.6838, 22.9572] }, // Aldebaran → Theta1 Tau
    ],
  },
  {
    abbr: 'Aur',
    name: 'Auriga',
    labelPos: [5.50, 42.0],
    lines: [
      { from: [5.2782, 45.9997], to: [5.9923, 44.9474] }, // Capella → Menkalinan
      { from: [5.9923, 44.9474], to: [5.0328, 43.8233] }, // Menkalinan → Theta Aur
      { from: [5.0328, 43.8233], to: [4.9016, 33.1661] }, // Theta → Delta Aur
      { from: [4.9016, 33.1661], to: [5.4382, 28.6075] }, // Delta → Elnath (Tau)
      { from: [5.4382, 28.6075], to: [5.1082, 41.2342] }, // Elnath → Iota Aur
      { from: [5.1082, 41.2342], to: [5.2782, 45.9997] }, // Iota → Capella
    ],
  },
  {
    abbr: 'Per',
    name: 'Perseus',
    labelPos: [3.40, 48.0],
    lines: [
      { from: [3.4054, 49.8611], to: [3.0795, 40.9556] }, // Mirfak → Algol
      { from: [3.4054, 49.8611], to: [3.7147, 47.7878] }, // Mirfak → Atik
      { from: [3.7147, 47.7878], to: [3.0643, 53.5061] }, // Atik → Menkib
    ],
  },
  {
    abbr: 'Boo',
    name: 'Boötes',
    labelPos: [14.60, 28.0],
    lines: [
      { from: [14.2612, 19.1822], to: [14.5317, 38.3083] }, // Arcturus → Nekkar
      { from: [14.2612, 19.1822], to: [14.7495, 27.0742] }, // Arcturus → Seginus
      { from: [14.5317, 38.3083], to: [14.7495, 27.0742] }, // Nekkar → Seginus
      { from: [14.2612, 19.1822], to: [15.0355, 40.3906] }, // Arcturus → Alkalurops
    ],
  },
  {
    abbr: 'Vir',
    name: 'Virgo',
    labelPos: [13.20, -5.0],
    lines: [
      { from: [13.4199, -11.1614], to: [13.3799, -11.1628] }, // Spica → Porrima
      { from: [13.3799, -11.1628], to: [13.0362, -5.5394] },  // Porrima → Auva
      { from: [13.0362, -5.5394], to: [13.5787, -0.5957] },   // Auva → Vindemiatrix
      { from: [13.5787, -0.5957], to: [14.7158, -5.6581] },   // Vindemiatrix → Syrma
    ],
  },
  {
    abbr: 'Lyr',
    name: 'Lyra',
    labelPos: [18.80, 36.0],
    lines: [
      { from: [18.6157, 38.7836], to: [18.7463, 37.6050] }, // Vega → Sheliak
      { from: [18.7463, 37.6050], to: [18.7463, 32.6897] }, // Sheliak → Sulafat
      { from: [18.7463, 32.6897], to: [18.9822, 32.6894] }, // Sulafat → Delta2 Lyr
      { from: [18.9822, 32.6894], to: [18.7463, 37.6050] }, // Delta2 → Sheliak (parallelogram)
    ],
  },
  {
    abbr: 'Aql',
    name: 'Aquila',
    labelPos: [19.70, 5.0],
    lines: [
      { from: [19.8460, 8.8683], to: [19.7704, 10.6133] }, // Altair → Tarazed
      { from: [19.8460, 8.8683], to: [19.6742, 3.1147] },  // Altair → Deneb Okab
      { from: [19.6742, 3.1147], to: [19.4048, 3.1147] },  // Deneb Okab → Zeta Aql
    ],
  },
  {
    abbr: 'Sgr',
    name: 'Sagittarius',
    labelPos: [18.30, -28.0],
    lines: [
      // Teapot asterism
      { from: [18.0954, -30.4239], to: [18.2938, -36.7619] }, // Ascella → Zeta
      { from: [18.2938, -36.7619], to: [18.2197, -21.0564] }, // Zeta → Kaus Borealis (spout top)
      { from: [18.2197, -21.0564], to: [18.3874, -26.9994] }, // KB → Kaus Media
      { from: [18.3874, -26.9994], to: [18.4029, -34.3846] }, // KM → Kaus Australis
      { from: [18.4029, -34.3846], to: [18.2938, -36.7619] }, // KA → Zeta
      { from: [18.4029, -34.3846], to: [18.3496, -29.8281] }, // KA → Nunki (handle bottom)
      { from: [18.3496, -29.8281], to: [18.0954, -30.4239] }, // Nunki → Ascella (handle top)
    ],
  },
  {
    abbr: 'CMa',
    name: 'Canis Major',
    labelPos: [6.90, -25.0],
    lines: [
      { from: [6.7525, -16.7161], to: [6.9771, -28.9722] }, // Sirius → Adhara
      { from: [6.7525, -16.7161], to: [6.0295, -37.0968] }, // Sirius → Mirzam
      { from: [6.7525, -16.7161], to: [7.1397, -26.3931] }, // Sirius → Wezen
      { from: [7.1397, -26.3931], to: [7.4011, -29.3031] }, // Wezen → Aludra
    ],
  },
  {
    abbr: 'Her',
    name: 'Hercules',
    labelPos: [16.80, 32.0],
    lines: [
      { from: [16.3031, 46.3133], to: [16.6882, 38.9219] }, // Rasalgethi → Sarin
      { from: [16.6882, 38.9219], to: [17.2443, 36.8094] }, // Sarin → Marsic
      { from: [17.2443, 36.8094], to: [17.0040, 30.9267] }, // Marsic → Mu Her
      { from: [17.0040, 30.9267], to: [16.6882, 31.6028] }, // Mu → Maasym
      { from: [16.6882, 31.6028], to: [16.5121, 21.4894] }, // Maasym → Cujam
      { from: [15.5782, 26.7147], to: [16.3031, 46.3133] }, // Kornephoros → Rasalgethi
    ],
  },
  {
    abbr: 'And',
    name: 'Andromeda',
    labelPos: [1.00, 37.0],
    lines: [
      { from: [0.1393, 15.1836], to: [0.2205, 29.0906] }, // Alpheratz → Mirach
      { from: [0.2205, 29.0906], to: [1.1023, 35.6212] }, // Mirach → Gamma And
      { from: [1.1023, 35.6212], to: [2.0649, 42.3297] }, // Gamma → Almach
    ],
  },
  {
    abbr: 'Peg',
    name: 'Pegasus',
    labelPos: [22.30, 18.0],
    lines: [
      // Great Square
      { from: [0.1393, 15.1836], to: [23.0629, 28.0828] }, // Alpheratz → Scheat
      { from: [23.0629, 28.0828], to: [22.8336, 24.6019] }, // Scheat → Markab
      { from: [22.8336, 24.6019], to: [23.0629, 15.2056] }, // Markab → Sadalbari
      { from: [23.0629, 15.2056], to: [0.1393, 15.1836] },  // Sadalbari → Alpheratz
      { from: [21.7444, 9.8752], to: [22.8336, 24.6019] },  // Enif → Markab
    ],
  },
  {
    abbr: 'Oph',
    name: 'Ophiuchus',
    labelPos: [17.00, 5.0],
    lines: [
      { from: [16.2400, -3.6944], to: [17.5824, 12.5603] }, // Rasalhague → Cebalrai
      { from: [17.5824, 12.5603], to: [16.6176, 9.3758] },  // Cebalrai → Sabik
      { from: [16.6176, 9.3758], to: [16.5051, 11.5717] },  // Sabik → Yed Prior
      { from: [16.5051, 11.5717], to: [16.2400, -3.6944] }, // Yed Prior → Rasalhague
    ],
  },
]
