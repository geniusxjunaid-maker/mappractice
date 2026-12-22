// Generated from tools/items.json via tools/calib.py (lat/lon -> map pixels). Map space: 896 x 1200.
import type { MapChapter, MapItem } from '../types';

export const MAP_CHAPTERS: MapChapter[] = [
  {
    "id": "water-resources",
    "subject": "geography",
    "title": "Water Resources: Dams",
    "description": "Salal, Bhakra Nangal, Tehri, Rana Pratap Sagar, Sardar Sarovar, Hirakud, Nagarjuna Sagar, Tungabhadra.",
    "mode": "map"
  },
  {
    "id": "agriculture",
    "subject": "geography",
    "title": "Agriculture: Crops & Producer States",
    "description": "Major rice and wheat areas; largest producers of sugarcane, tea, coffee, rubber, cotton and jute.",
    "mode": "map"
  },
  {
    "id": "minerals-energy",
    "subject": "geography",
    "title": "Minerals & Energy Resources",
    "description": "Iron ore mines, coal mines, oil fields, thermal and nuclear power plants.",
    "mode": "map"
  },
  {
    "id": "manufacturing",
    "subject": "geography",
    "title": "Manufacturing Industries",
    "description": "Cotton textile centres, iron and steel plants, software technology parks.",
    "mode": "map"
  },
  {
    "id": "lifelines",
    "subject": "geography",
    "title": "Lifelines of National Economy",
    "description": "Major sea ports and international airports.",
    "mode": "map"
  },
  {
    "id": "nationalism",
    "subject": "history",
    "title": "Nationalism in India",
    "description": "INC sessions (Calcutta, Nagpur, Madras) and Gandhian movement centres.",
    "mode": "map"
  }
];

export const MAP_ITEMS: MapItem[] = [
  {
    "id": "dam-salal",
    "chapterId": "water-resources",
    "name": "Salal Dam",
    "kind": "Dam",
    "alias": [
      "salal"
    ],
    "hint": "Jammu & Kashmir (Chenab River)",
    "fact": "Salal Dam is on the Chenab River in Reasi district, Jammu & Kashmir.",
    "x": 249,
    "y": 247,
    "short": "Salal Dam"
  },
  {
    "id": "dam-bhakra",
    "chapterId": "water-resources",
    "name": "Bhakra Nangal Dam",
    "kind": "Dam",
    "alias": [
      "bhakra",
      "bhakra nangal",
      "nangal"
    ],
    "hint": "Himachal Pradesh–Punjab border (Satluj River)",
    "fact": "Bhakra Nangal is on the Satluj River at the Himachal Pradesh–Punjab border.",
    "x": 299,
    "y": 305,
    "short": "Bhakra Nangal Dam"
  },
  {
    "id": "dam-tehri",
    "chapterId": "water-resources",
    "name": "Tehri Dam",
    "kind": "Dam",
    "alias": [
      "tehri"
    ],
    "hint": "Uttarakhand (Bhagirathi River)",
    "fact": "Tehri Dam is on the Bhagirathi River in Uttarakhand.",
    "x": 360,
    "y": 338,
    "short": "Tehri Dam"
  },
  {
    "id": "dam-rps",
    "chapterId": "water-resources",
    "name": "Rana Pratap Sagar Dam",
    "kind": "Dam",
    "alias": [
      "rana pratap sagar",
      "rana pratap",
      "rps"
    ],
    "hint": "Rajasthan (Chambal River)",
    "fact": "Rana Pratap Sagar is on the Chambal River in Rajasthan.",
    "x": 273,
    "y": 511,
    "short": "Rana Pratap Sagar Dam"
  },
  {
    "id": "dam-sardar",
    "chapterId": "water-resources",
    "name": "Sardar Sarovar Dam",
    "kind": "Dam",
    "alias": [
      "sardar sarovar",
      "sardar"
    ],
    "hint": "Gujarat (Narmada River)",
    "fact": "Sardar Sarovar is on the Narmada River in Gujarat.",
    "x": 217,
    "y": 608,
    "short": "Sardar Sarovar Dam"
  },
  {
    "id": "dam-hirakud",
    "chapterId": "water-resources",
    "name": "Hirakud Dam",
    "kind": "Dam",
    "alias": [
      "hirakud"
    ],
    "hint": "Odisha (Mahanadi River)",
    "fact": "Hirakud Dam is on the Mahanadi River near Sambalpur, Odisha.",
    "x": 521,
    "y": 627,
    "short": "Hirakud Dam"
  },
  {
    "id": "dam-nagarjuna",
    "chapterId": "water-resources",
    "name": "Nagarjuna Sagar Dam",
    "kind": "Dam",
    "alias": [
      "nagarjuna sagar",
      "nagarjuna"
    ],
    "hint": "Telangana–Andhra Pradesh border (Krishna River)",
    "fact": "Nagarjuna Sagar is on the Krishna River on the Telangana–Andhra Pradesh border.",
    "x": 380,
    "y": 796,
    "short": "Nagarjuna Sagar Dam"
  },
  {
    "id": "dam-tungabhadra",
    "chapterId": "water-resources",
    "name": "Tungabhadra Dam",
    "kind": "Dam",
    "alias": [
      "tungabhadra"
    ],
    "hint": "Karnataka (Tungabhadra River)",
    "fact": "Tungabhadra Dam is near Hosapete in Karnataka on the Tungabhadra River.",
    "x": 288,
    "y": 843,
    "short": "Tungabhadra Dam"
  },
  {
    "id": "crop-rice",
    "chapterId": "agriculture",
    "name": "Rice: major growing areas",
    "kind": "Crop",
    "alias": [
      "rice"
    ],
    "hint": "Plains and deltas with high rainfall or irrigation",
    "fact": "Rice grows in the Ganga plains, the eastern and southern coastal plains and deltas, Assam and irrigated Punjab.",
    "targets": [
      {
        "label": "West Bengal",
        "x": 622,
        "y": 559,
        "r": 38
      },
      {
        "label": "Odisha",
        "x": 540,
        "y": 658,
        "r": 40
      },
      {
        "label": "Andhra Pradesh coast",
        "x": 418,
        "y": 805,
        "r": 34
      },
      {
        "label": "Punjab",
        "x": 271,
        "y": 321,
        "r": 26
      },
      {
        "label": "Uttar Pradesh",
        "x": 437,
        "y": 452,
        "r": 50
      },
      {
        "label": "Assam",
        "x": 739,
        "y": 456,
        "r": 34
      }
    ],
    "short": "Rice",
    "ask": "Mark a major rice-growing area"
  },
  {
    "id": "crop-wheat",
    "chapterId": "agriculture",
    "name": "Wheat: major growing areas",
    "kind": "Crop",
    "alias": [
      "wheat"
    ],
    "hint": "Ganga–Satluj plains and the Deccan black soil belt in the north-west and centre",
    "fact": "Wheat is a rabi crop grown mainly in the Ganga–Satluj plains (Punjab, Haryana, Uttar Pradesh) and parts of Madhya Pradesh and Rajasthan.",
    "targets": [
      {
        "label": "Punjab",
        "x": 271,
        "y": 321,
        "r": 26
      },
      {
        "label": "Haryana",
        "x": 292,
        "y": 379,
        "r": 24
      },
      {
        "label": "Uttar Pradesh",
        "x": 422,
        "y": 452,
        "r": 50
      },
      {
        "label": "Madhya Pradesh",
        "x": 347,
        "y": 558,
        "r": 45
      },
      {
        "label": "Rajasthan",
        "x": 224,
        "y": 459,
        "r": 40
      }
    ],
    "short": "Wheat",
    "ask": "Mark a major wheat-growing area"
  },
  {
    "id": "crop-sugarcane",
    "chapterId": "agriculture",
    "name": "Sugarcane: largest producer",
    "kind": "Crop",
    "alias": [
      "uttar pradesh",
      "up"
    ],
    "hint": "North India",
    "fact": "Uttar Pradesh is the largest sugarcane producing state of India.",
    "targets": [
      {
        "label": "Uttar Pradesh",
        "x": 422,
        "y": 452,
        "r": 50
      }
    ],
    "short": "Sugarcane",
    "ask": "Mark the largest sugarcane-producing state"
  },
  {
    "id": "crop-tea",
    "chapterId": "agriculture",
    "name": "Tea: largest producer",
    "kind": "Crop",
    "alias": [
      "assam"
    ],
    "hint": "North-east India (Brahmaputra valley)",
    "fact": "Assam is the largest tea producing state; tea needs warm, humid climate and well-drained hill slopes.",
    "targets": [
      {
        "label": "Assam",
        "x": 748,
        "y": 452,
        "r": 36
      }
    ],
    "short": "Tea",
    "ask": "Mark the largest tea-producing state"
  },
  {
    "id": "crop-coffee",
    "chapterId": "agriculture",
    "name": "Coffee: largest producer",
    "kind": "Crop",
    "alias": [
      "karnataka"
    ],
    "hint": "Southern plateau (Western Ghats hills)",
    "fact": "Karnataka (Kodagu, Chikmagalur) is the largest coffee producing state; the Arabica variety is grown on the Baba Budan hills.",
    "targets": [
      {
        "label": "Karnataka",
        "x": 274,
        "y": 861,
        "r": 50
      }
    ],
    "short": "Coffee",
    "ask": "Mark the largest coffee-producing state"
  },
  {
    "id": "crop-rubber",
    "chapterId": "agriculture",
    "name": "Rubber: largest producer",
    "kind": "Crop",
    "alias": [
      "kerala"
    ],
    "hint": "South-west coast",
    "fact": "Kerala is the largest producer of natural rubber.",
    "targets": [
      {
        "label": "Kerala",
        "x": 290,
        "y": 1012,
        "r": 30
      }
    ],
    "short": "Rubber",
    "ask": "Mark the largest rubber-producing state"
  },
  {
    "id": "crop-cotton",
    "chapterId": "agriculture",
    "name": "Cotton: largest producer",
    "kind": "Crop",
    "alias": [
      "gujarat"
    ],
    "hint": "Black soil (regur) region of west India",
    "fact": "Gujarat is the largest cotton producer; Maharashtra has the largest cotton area. Cotton grows best in black soil.",
    "targets": [
      {
        "label": "Gujarat",
        "x": 161,
        "y": 582,
        "r": 42
      },
      {
        "label": "Maharashtra",
        "x": 281,
        "y": 670,
        "r": 40
      }
    ],
    "short": "Cotton",
    "ask": "Mark the largest cotton-producing state"
  },
  {
    "id": "crop-jute",
    "chapterId": "agriculture",
    "name": "Jute: largest producer",
    "kind": "Crop",
    "alias": [
      "west bengal",
      "bengal"
    ],
    "hint": "Ganga–Brahmaputra delta region",
    "fact": "West Bengal is the largest producer of jute, the 'golden fibre'.",
    "targets": [
      {
        "label": "West Bengal",
        "x": 626,
        "y": 549,
        "r": 38
      }
    ],
    "short": "Jute",
    "ask": "Mark the largest jute-producing state"
  },
  {
    "id": "min-mayurbhanj",
    "chapterId": "minerals-energy",
    "name": "Mayurbhanj",
    "kind": "Iron ore mine",
    "alias": [
      "mayurbhanj"
    ],
    "hint": "Odisha",
    "fact": "Mayurbhanj–Keonjhar belt in Odisha is a major iron ore mining region.",
    "x": 584,
    "y": 604,
    "short": "Mayurbhanj"
  },
  {
    "id": "min-durg",
    "chapterId": "minerals-energy",
    "name": "Durg (Dalli-Rajhara)",
    "kind": "Iron ore mine",
    "alias": [
      "durg",
      "dalli rajhara",
      "rajhara"
    ],
    "hint": "Chhattisgarh",
    "fact": "Durg (Dalli-Rajhara) in Chhattisgarh supplies iron ore to the Bhilai Steel Plant.",
    "x": 439,
    "y": 660,
    "short": "Durg (Dalli-Rajhara)"
  },
  {
    "id": "min-bailadila",
    "chapterId": "minerals-energy",
    "name": "Bailadila",
    "kind": "Iron ore mine",
    "alias": [
      "bailadila",
      "bacheli"
    ],
    "hint": "Southern Chhattisgarh (Bastar)",
    "fact": "Bailadila range in Bastar, Chhattisgarh, has high-grade hematite ore exported via Visakhapatnam.",
    "x": 439,
    "y": 725,
    "short": "Bailadila"
  },
  {
    "id": "min-bellary",
    "chapterId": "minerals-energy",
    "name": "Bellary",
    "kind": "Iron ore mine",
    "alias": [
      "bellary",
      "ballari"
    ],
    "hint": "Karnataka",
    "fact": "Bellary–Hospet region in Karnataka is a major iron ore belt.",
    "x": 306,
    "y": 848,
    "short": "Bellary"
  },
  {
    "id": "min-kudremukh",
    "chapterId": "minerals-energy",
    "name": "Kudremukh",
    "kind": "Iron ore mine",
    "alias": [
      "kudremukh"
    ],
    "hint": "Western Ghats, Karnataka",
    "fact": "Kudremukh in the Western Ghats of Karnataka has magnetite ore.",
    "x": 253,
    "y": 922,
    "short": "Kudremukh"
  },
  {
    "id": "min-raniganj",
    "chapterId": "minerals-energy",
    "name": "Raniganj",
    "kind": "Coal mine",
    "alias": [
      "raniganj"
    ],
    "hint": "West Bengal",
    "fact": "Raniganj in West Bengal is the oldest coalfield of India.",
    "x": 606,
    "y": 546,
    "short": "Raniganj"
  },
  {
    "id": "min-bokaro",
    "chapterId": "minerals-energy",
    "name": "Bokaro",
    "kind": "Coal mine",
    "alias": [
      "bokaro"
    ],
    "hint": "Jharkhand",
    "fact": "Bokaro coalfield in Jharkhand is in the Damodar valley.",
    "x": 573,
    "y": 545,
    "short": "Bokaro"
  },
  {
    "id": "min-talcher",
    "chapterId": "minerals-energy",
    "name": "Talcher",
    "kind": "Coal mine",
    "alias": [
      "talcher"
    ],
    "hint": "Odisha",
    "fact": "Talcher coalfield is in Odisha (Mahanadi valley).",
    "x": 552,
    "y": 644,
    "short": "Talcher"
  },
  {
    "id": "min-neyveli",
    "chapterId": "minerals-energy",
    "name": "Neyveli",
    "kind": "Coal mine",
    "alias": [
      "neyveli"
    ],
    "hint": "Tamil Nadu",
    "fact": "Neyveli in Tamil Nadu is the main lignite (brown coal) field.",
    "x": 389,
    "y": 967,
    "short": "Neyveli"
  },
  {
    "id": "min-digboi",
    "chapterId": "minerals-energy",
    "name": "Digboi",
    "kind": "Oil field",
    "alias": [
      "digboi"
    ],
    "hint": "Upper Assam",
    "fact": "Digboi in Assam is one of the oldest oil fields of India.",
    "x": 810,
    "y": 421,
    "short": "Digboi"
  },
  {
    "id": "min-naharkatia",
    "chapterId": "minerals-energy",
    "name": "Naharkatia",
    "kind": "Oil field",
    "alias": [
      "naharkatia"
    ],
    "hint": "Upper Assam",
    "fact": "Naharkatia is an oil field in Assam, close to Digboi.",
    "x": 803,
    "y": 424,
    "short": "Naharkatia"
  },
  {
    "id": "min-mumbaihigh",
    "chapterId": "minerals-energy",
    "name": "Mumbai High",
    "kind": "Oil field",
    "alias": [
      "mumbai high",
      "bombay high"
    ],
    "hint": "Arabian Sea, off the Mumbai coast",
    "fact": "Mumbai High is an offshore oil field in the Arabian Sea and India's largest oil producer.",
    "x": 144,
    "y": 696,
    "short": "Mumbai High"
  },
  {
    "id": "min-bassein",
    "chapterId": "minerals-energy",
    "name": "Bassein",
    "kind": "Oil field",
    "alias": [
      "bassein",
      "bassien",
      "basin"
    ],
    "hint": "Arabian Sea, off Mumbai",
    "fact": "Bassein is an offshore oil and gas field off the Mumbai coast.",
    "x": 167,
    "y": 692,
    "short": "Bassein"
  },
  {
    "id": "min-kalol",
    "chapterId": "minerals-energy",
    "name": "Kalol",
    "kind": "Oil field",
    "alias": [
      "kalol"
    ],
    "hint": "Gujarat",
    "fact": "Kalol is an oil field in Gujarat.",
    "x": 181,
    "y": 563,
    "short": "Kalol"
  },
  {
    "id": "min-ankleshwar",
    "chapterId": "minerals-energy",
    "name": "Ankleshwar",
    "kind": "Oil field",
    "alias": [
      "ankleshwar",
      "ankaleshwar"
    ],
    "hint": "Gujarat",
    "fact": "Ankleshwar is an oil field in Gujarat.",
    "x": 195,
    "y": 615,
    "short": "Ankleshwar"
  },
  {
    "id": "min-namrup",
    "chapterId": "minerals-energy",
    "name": "Namrup",
    "kind": "Thermal power plant",
    "alias": [
      "namrup"
    ],
    "hint": "Upper Assam",
    "fact": "Namrup is a thermal power plant in Assam.",
    "x": 802,
    "y": 427,
    "short": "Namrup"
  },
  {
    "id": "min-singrauli",
    "chapterId": "minerals-energy",
    "name": "Singrauli",
    "kind": "Thermal power plant",
    "alias": [
      "singrauli"
    ],
    "hint": "Madhya Pradesh–Uttar Pradesh border",
    "fact": "Singrauli is a thermal power hub on the Madhya Pradesh–Uttar Pradesh border.",
    "x": 487,
    "y": 537,
    "short": "Singrauli"
  },
  {
    "id": "min-ramagundam",
    "chapterId": "minerals-energy",
    "name": "Ramagundam",
    "kind": "Thermal power plant",
    "alias": [
      "ramagundam"
    ],
    "hint": "Telangana",
    "fact": "Ramagundam is a thermal power plant in Telangana.",
    "x": 388,
    "y": 720,
    "short": "Ramagundam"
  },
  {
    "id": "min-narora",
    "chapterId": "minerals-energy",
    "name": "Narora",
    "kind": "Nuclear power plant",
    "alias": [
      "narora"
    ],
    "hint": "Uttar Pradesh",
    "fact": "Narora Atomic Power Station is in Uttar Pradesh.",
    "x": 358,
    "y": 409,
    "short": "Narora"
  },
  {
    "id": "min-kakrapara",
    "chapterId": "minerals-energy",
    "name": "Kakrapara",
    "kind": "Nuclear power plant",
    "alias": [
      "kakrapara"
    ],
    "hint": "Gujarat",
    "fact": "Kakrapara Atomic Power Station is in Gujarat.",
    "x": 205,
    "y": 628,
    "short": "Kakrapara"
  },
  {
    "id": "min-tarapur",
    "chapterId": "minerals-energy",
    "name": "Tarapur",
    "kind": "Nuclear power plant",
    "alias": [
      "tarapur"
    ],
    "hint": "Maharashtra",
    "fact": "Tarapur is India's first nuclear power station, in Maharashtra.",
    "x": 181,
    "y": 673,
    "short": "Tarapur"
  },
  {
    "id": "min-kalpakkam",
    "chapterId": "minerals-energy",
    "name": "Kalpakkam",
    "kind": "Nuclear power plant",
    "alias": [
      "kalpakkam"
    ],
    "hint": "Tamil Nadu coast",
    "fact": "Kalpakkam Atomic Power Station is on the Tamil Nadu coast.",
    "x": 409,
    "y": 933,
    "short": "Kalpakkam"
  },
  {
    "id": "ind-mumbai-tex",
    "chapterId": "manufacturing",
    "name": "Mumbai",
    "kind": "Cotton textile centre",
    "alias": [
      "mumbai",
      "bombay"
    ],
    "hint": "Maharashtra coast",
    "fact": "Mumbai is the leading cotton textile centre of India.",
    "x": 185,
    "y": 697,
    "short": "Mumbai"
  },
  {
    "id": "ind-indore",
    "chapterId": "manufacturing",
    "name": "Indore",
    "kind": "Cotton textile centre",
    "alias": [
      "indore"
    ],
    "hint": "Madhya Pradesh",
    "fact": "Indore is a cotton textile centre in Madhya Pradesh.",
    "x": 281,
    "y": 581,
    "short": "Indore"
  },
  {
    "id": "ind-surat",
    "chapterId": "manufacturing",
    "name": "Surat",
    "kind": "Cotton textile centre",
    "alias": [
      "surat"
    ],
    "hint": "Gujarat",
    "fact": "Surat is a cotton textile and synthetic fabric centre in Gujarat.",
    "x": 190,
    "y": 630,
    "short": "Surat"
  },
  {
    "id": "ind-kanpur",
    "chapterId": "manufacturing",
    "name": "Kanpur",
    "kind": "Cotton textile centre",
    "alias": [
      "kanpur"
    ],
    "hint": "Uttar Pradesh",
    "fact": "Kanpur is a major cotton textile centre of Uttar Pradesh.",
    "x": 418,
    "y": 464,
    "short": "Kanpur"
  },
  {
    "id": "ind-coimbatore",
    "chapterId": "manufacturing",
    "name": "Coimbatore",
    "kind": "Cotton textile centre",
    "alias": [
      "coimbatore"
    ],
    "hint": "Tamil Nadu",
    "fact": "Coimbatore is a cotton textile centre of Tamil Nadu.",
    "x": 306,
    "y": 992,
    "short": "Coimbatore"
  },
  {
    "id": "ind-durgapur",
    "chapterId": "manufacturing",
    "name": "Durgapur",
    "kind": "Iron & steel plant",
    "alias": [
      "durgapur"
    ],
    "hint": "West Bengal",
    "fact": "Durgapur Steel Plant is in West Bengal.",
    "x": 611,
    "y": 548,
    "short": "Durgapur"
  },
  {
    "id": "ind-bokaro-steel",
    "chapterId": "manufacturing",
    "name": "Bokaro",
    "kind": "Iron & steel plant",
    "alias": [
      "bokaro"
    ],
    "hint": "Jharkhand",
    "fact": "Bokaro Steel Plant is in Jharkhand.",
    "x": 580,
    "y": 547,
    "short": "Bokaro"
  },
  {
    "id": "ind-jamshedpur",
    "chapterId": "manufacturing",
    "name": "Jamshedpur",
    "kind": "Iron & steel plant",
    "alias": [
      "jamshedpur",
      "tisco"
    ],
    "hint": "Jharkhand",
    "fact": "Jamshedpur (TISCO) is India's first private-sector iron and steel plant, in Jharkhand.",
    "x": 579,
    "y": 576,
    "short": "Jamshedpur"
  },
  {
    "id": "ind-bhilai",
    "chapterId": "manufacturing",
    "name": "Bhilai",
    "kind": "Iron & steel plant",
    "alias": [
      "bhilai"
    ],
    "hint": "Chhattisgarh",
    "fact": "Bhilai Steel Plant is in Chhattisgarh.",
    "x": 449,
    "y": 638,
    "short": "Bhilai"
  },
  {
    "id": "ind-vijayanagar",
    "chapterId": "manufacturing",
    "name": "Vijayanagar",
    "kind": "Iron & steel plant",
    "alias": [
      "vijayanagar",
      "vijaynagar"
    ],
    "hint": "Karnataka",
    "fact": "Vijayanagar Steel Plant is in Karnataka.",
    "x": 298,
    "y": 847,
    "short": "Vijayanagar"
  },
  {
    "id": "ind-salem",
    "chapterId": "manufacturing",
    "name": "Salem",
    "kind": "Iron & steel plant",
    "alias": [
      "salem"
    ],
    "hint": "Tamil Nadu",
    "fact": "Salem Steel Plant is in Tamil Nadu.",
    "x": 346,
    "y": 968,
    "short": "Salem"
  },
  {
    "id": "ind-noida",
    "chapterId": "manufacturing",
    "name": "Noida",
    "kind": "Software technology park",
    "alias": [
      "noida"
    ],
    "hint": "Near Delhi, Uttar Pradesh",
    "fact": "Noida is a software technology park near Delhi.",
    "x": 326,
    "y": 396,
    "short": "Noida"
  },
  {
    "id": "ind-gandhinagar",
    "chapterId": "manufacturing",
    "name": "Gandhinagar",
    "kind": "Software technology park",
    "alias": [
      "gandhinagar"
    ],
    "hint": "Gujarat",
    "fact": "Gandhinagar is a software technology park in Gujarat.",
    "x": 185,
    "y": 564,
    "short": "Gandhinagar"
  },
  {
    "id": "ind-mumbai-stp",
    "chapterId": "manufacturing",
    "name": "Mumbai (STP)",
    "kind": "Software technology park",
    "alias": [
      "mumbai",
      "bombay"
    ],
    "hint": "Maharashtra coast",
    "fact": "Mumbai has a software technology park.",
    "x": 185,
    "y": 697,
    "short": "Mumbai (STP)"
  },
  {
    "id": "ind-pune",
    "chapterId": "manufacturing",
    "name": "Pune",
    "kind": "Software technology park",
    "alias": [
      "pune",
      "poona"
    ],
    "hint": "Maharashtra",
    "fact": "Pune is a software technology park in Maharashtra.",
    "x": 213,
    "y": 717,
    "short": "Pune"
  },
  {
    "id": "ind-hyderabad",
    "chapterId": "manufacturing",
    "name": "Hyderabad",
    "kind": "Software technology park",
    "alias": [
      "hyderabad"
    ],
    "hint": "Telangana",
    "fact": "Hyderabad is a major software technology park.",
    "x": 355,
    "y": 766,
    "short": "Hyderabad"
  },
  {
    "id": "ind-bengaluru",
    "chapterId": "manufacturing",
    "name": "Bengaluru",
    "kind": "Software technology park",
    "alias": [
      "bengaluru",
      "bangalore"
    ],
    "hint": "Karnataka",
    "fact": "Bengaluru is India's leading software technology hub.",
    "x": 328,
    "y": 924,
    "short": "Bengaluru"
  },
  {
    "id": "ind-chennai",
    "chapterId": "manufacturing",
    "name": "Chennai",
    "kind": "Software technology park",
    "alias": [
      "chennai",
      "madras"
    ],
    "hint": "Tamil Nadu coast",
    "fact": "Chennai has a software technology park.",
    "x": 412,
    "y": 915,
    "short": "Chennai"
  },
  {
    "id": "ind-tvm",
    "chapterId": "manufacturing",
    "name": "Thiruvananthapuram",
    "kind": "Software technology park",
    "alias": [
      "thiruvananthapuram",
      "trivandrum"
    ],
    "hint": "Kerala",
    "fact": "Thiruvananthapuram (Technopark) is in Kerala.",
    "x": 303,
    "y": 1072,
    "short": "Thiruvananthapuram"
  },
  {
    "id": "ind-kolkata",
    "chapterId": "manufacturing",
    "name": "Kolkata",
    "kind": "Software technology park",
    "alias": [
      "kolkata",
      "calcutta"
    ],
    "hint": "West Bengal",
    "fact": "Kolkata has a software technology park.",
    "x": 635,
    "y": 578,
    "short": "Kolkata"
  },
  {
    "id": "port-kandla",
    "chapterId": "lifelines",
    "name": "Kandla",
    "kind": "Sea port",
    "alias": [
      "kandla"
    ],
    "hint": "Gujarat (Gulf of Kutch)",
    "fact": "Kandla is a major port in Gujarat, a tidal port.",
    "x": 111,
    "y": 571,
    "short": "Kandla"
  },
  {
    "id": "port-mumbai",
    "chapterId": "lifelines",
    "name": "Mumbai",
    "kind": "Sea port",
    "alias": [
      "mumbai",
      "bombay"
    ],
    "hint": "Maharashtra",
    "fact": "Mumbai is the biggest port of India with a natural harbour.",
    "x": 184,
    "y": 702,
    "short": "Mumbai"
  },
  {
    "id": "port-marmagao",
    "chapterId": "lifelines",
    "name": "Marmagao",
    "kind": "Sea port",
    "alias": [
      "marmagao",
      "mormugao"
    ],
    "hint": "Goa",
    "fact": "Marmagao in Goa is the premier iron ore exporting port.",
    "x": 209,
    "y": 837,
    "short": "Marmagao"
  },
  {
    "id": "port-newmangalore",
    "chapterId": "lifelines",
    "name": "New Mangalore",
    "kind": "Sea port",
    "alias": [
      "new mangalore",
      "mangalore"
    ],
    "hint": "Karnataka",
    "fact": "New Mangalore in Karnataka exports iron ore from Kudremukh.",
    "x": 239,
    "y": 932,
    "short": "New Mangalore"
  },
  {
    "id": "port-kochi",
    "chapterId": "lifelines",
    "name": "Kochi",
    "kind": "Sea port",
    "alias": [
      "kochi",
      "cochin"
    ],
    "hint": "Kerala",
    "fact": "Kochi is a port on the Kerala coast with a natural harbour.",
    "x": 282,
    "y": 1026,
    "short": "Kochi"
  },
  {
    "id": "port-tuticorin",
    "chapterId": "lifelines",
    "name": "Tuticorin",
    "kind": "Sea port",
    "alias": [
      "tuticorin",
      "thoothukudi"
    ],
    "hint": "Tamil Nadu",
    "fact": "Tuticorin (Thoothukudi) is a major port in Tamil Nadu.",
    "x": 343,
    "y": 1061,
    "short": "Tuticorin"
  },
  {
    "id": "port-chennai",
    "chapterId": "lifelines",
    "name": "Chennai",
    "kind": "Sea port",
    "alias": [
      "chennai",
      "madras"
    ],
    "hint": "Tamil Nadu",
    "fact": "Chennai is one of the oldest artificial ports of India.",
    "x": 413,
    "y": 914,
    "short": "Chennai"
  },
  {
    "id": "port-vizag",
    "chapterId": "lifelines",
    "name": "Visakhapatnam",
    "kind": "Sea port",
    "alias": [
      "visakhapatnam",
      "vishakhapatnam",
      "vizag"
    ],
    "hint": "Andhra Pradesh",
    "fact": "Visakhapatnam is the deepest landlocked harbour in Andhra Pradesh.",
    "x": 495,
    "y": 758,
    "short": "Visakhapatnam"
  },
  {
    "id": "port-paradwip",
    "chapterId": "lifelines",
    "name": "Paradwip",
    "kind": "Sea port",
    "alias": [
      "paradwip",
      "paradip"
    ],
    "hint": "Odisha",
    "fact": "Paradwip in Odisha is a major port exporting iron ore.",
    "x": 574,
    "y": 661,
    "short": "Paradwip"
  },
  {
    "id": "port-haldia",
    "chapterId": "lifelines",
    "name": "Haldia",
    "kind": "Sea port",
    "alias": [
      "haldia"
    ],
    "hint": "West Bengal",
    "fact": "Haldia was developed to relieve congestion at Kolkata port.",
    "x": 625,
    "y": 596,
    "short": "Haldia"
  },
  {
    "id": "port-kolkata",
    "chapterId": "lifelines",
    "name": "Kolkata",
    "kind": "Sea port",
    "alias": [
      "kolkata",
      "calcutta"
    ],
    "hint": "West Bengal",
    "fact": "Kolkata is a riverine port on the Hugli River.",
    "x": 633,
    "y": 579,
    "short": "Kolkata"
  },
  {
    "id": "air-amritsar",
    "chapterId": "lifelines",
    "name": "Amritsar (Raja Sansi)",
    "kind": "International airport",
    "alias": [
      "amritsar",
      "raja sansi"
    ],
    "hint": "Punjab",
    "fact": "Raja Sansi International Airport is at Amritsar.",
    "x": 250,
    "y": 294,
    "short": "Amritsar (Raja Sansi)"
  },
  {
    "id": "air-delhi",
    "chapterId": "lifelines",
    "name": "Delhi (Indira Gandhi)",
    "kind": "International airport",
    "alias": [
      "delhi",
      "new delhi",
      "igi"
    ],
    "hint": "Delhi",
    "fact": "Indira Gandhi International Airport is at Delhi.",
    "x": 319,
    "y": 396,
    "short": "Delhi (Indira Gandhi)"
  },
  {
    "id": "air-mumbai",
    "chapterId": "lifelines",
    "name": "Mumbai (Chhatrapati Shivaji)",
    "kind": "International airport",
    "alias": [
      "mumbai",
      "bombay"
    ],
    "hint": "Maharashtra",
    "fact": "Chhatrapati Shivaji International Airport is at Mumbai.",
    "x": 185,
    "y": 697,
    "short": "Mumbai (Chhatrapati Shivaji)"
  },
  {
    "id": "air-chennai",
    "chapterId": "lifelines",
    "name": "Chennai (Meenambakkam)",
    "kind": "International airport",
    "alias": [
      "chennai",
      "madras",
      "meenambakkam"
    ],
    "hint": "Tamil Nadu",
    "fact": "Meenambakkam International Airport is at Chennai.",
    "x": 409,
    "y": 918,
    "short": "Chennai (Meenambakkam)"
  },
  {
    "id": "air-kolkata",
    "chapterId": "lifelines",
    "name": "Kolkata (Netaji Subhash Chandra Bose)",
    "kind": "International airport",
    "alias": [
      "kolkata",
      "calcutta",
      "dum dum"
    ],
    "hint": "West Bengal",
    "fact": "Netaji Subhas Chandra Bose International Airport is at Kolkata.",
    "x": 637,
    "y": 575,
    "short": "Kolkata (Netaji Subhash Chandra Bose)"
  },
  {
    "id": "air-hyderabad",
    "chapterId": "lifelines",
    "name": "Hyderabad (Rajiv Gandhi)",
    "kind": "International airport",
    "alias": [
      "hyderabad"
    ],
    "hint": "Telangana",
    "fact": "Rajiv Gandhi International Airport is at Hyderabad.",
    "x": 353,
    "y": 771,
    "short": "Hyderabad (Rajiv Gandhi)"
  },
  {
    "id": "inc-calcutta",
    "chapterId": "nationalism",
    "name": "Calcutta",
    "kind": "INC session",
    "alias": [
      "calcutta",
      "kolkata"
    ],
    "hint": "West Bengal",
    "fact": "Calcutta session (Sept 1920): the Congress agreed to launch the Non-Cooperation Movement.",
    "x": 635,
    "y": 578,
    "short": "Calcutta"
  },
  {
    "id": "inc-nagpur",
    "chapterId": "nationalism",
    "name": "Nagpur",
    "kind": "INC session",
    "alias": [
      "nagpur"
    ],
    "hint": "Maharashtra",
    "fact": "Nagpur session (Dec 1920): the Non-Cooperation programme was adopted.",
    "x": 379,
    "y": 637,
    "short": "Nagpur"
  },
  {
    "id": "inc-madras",
    "chapterId": "nationalism",
    "name": "Madras",
    "kind": "INC session",
    "alias": [
      "madras",
      "chennai"
    ],
    "hint": "Tamil Nadu coast",
    "fact": "Madras session (1927): the Congress decided to boycott the Simon Commission.",
    "x": 412,
    "y": 915,
    "short": "Madras"
  },
  {
    "id": "mov-champaran",
    "chapterId": "nationalism",
    "name": "Champaran",
    "kind": "Movement centre",
    "alias": [
      "champaran",
      "motihari"
    ],
    "hint": "Bihar",
    "fact": "Champaran (1917): Gandhi's first Satyagraha, against the oppressive indigo plantation system.",
    "x": 548,
    "y": 452,
    "short": "Champaran"
  },
  {
    "id": "mov-kheda",
    "chapterId": "nationalism",
    "name": "Kheda",
    "kind": "Movement centre",
    "alias": [
      "kheda",
      "kaira"
    ],
    "hint": "Gujarat",
    "fact": "Kheda (1917): Satyagraha supporting peasants who could not pay revenue after crop failure.",
    "x": 186,
    "y": 579,
    "short": "Kheda"
  },
  {
    "id": "mov-ahmedabad",
    "chapterId": "nationalism",
    "name": "Ahmedabad",
    "kind": "Movement centre",
    "alias": [
      "ahmedabad"
    ],
    "hint": "Gujarat",
    "fact": "Ahmedabad (1918): Satyagraha among cotton mill workers.",
    "x": 183,
    "y": 571,
    "short": "Ahmedabad"
  },
  {
    "id": "mov-amritsar",
    "chapterId": "nationalism",
    "name": "Amritsar",
    "kind": "Movement centre",
    "alias": [
      "amritsar"
    ],
    "hint": "Punjab",
    "fact": "Amritsar: Jallianwala Bagh massacre, 13 April 1919.",
    "x": 252,
    "y": 297,
    "short": "Amritsar"
  },
  {
    "id": "mov-chauri",
    "chapterId": "nationalism",
    "name": "Chauri Chaura",
    "kind": "Movement centre",
    "alias": [
      "chauri chaura"
    ],
    "hint": "Uttar Pradesh (Gorakhpur)",
    "fact": "Chauri Chaura (1922): violence led Gandhi to call off the Non-Cooperation Movement.",
    "x": 511,
    "y": 454,
    "short": "Chauri Chaura"
  },
  {
    "id": "mov-dandi",
    "chapterId": "nationalism",
    "name": "Dandi",
    "kind": "Movement centre",
    "alias": [
      "dandi"
    ],
    "hint": "Gujarat coast",
    "fact": "Dandi (April 1930): Gandhi broke the salt law, starting the Civil Disobedience Movement.",
    "x": 189,
    "y": 639,
    "short": "Dandi"
  }
];
