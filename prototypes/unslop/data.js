const RAILWAY_DATA = {
 "meta": {
  "lastUpdated": "2026-12-15"
 },
 "lines": [
  {
   "id": "nscr",
   "name": "North-South Commuter Railway",
   "shortName": "NSCR",
   "status": "Under construction",
   "summary": "147 km from Clark, Pampanga to Calamba, Laguna. No section carries passengers yet.",
   "note": "No public source gives a whole-line completion figure for 2026. The DOTr chief put the seven Valenzuela to Malolos stations at more than 80% on average (Daily Tribune, Dec 7, 2026). Opening dates for Valenzuela to Malolos differ between sources: December 2027 (Palace, JICA), Q1 2028 and March or April 2028 (DOTr officials in later reports).",
   "completion": {
    "value": null,
    "sourceIds": []
   },
   "targetPartial": {
    "text": "Dec 2027 to Apr 2028, Valenzuela to Malolos (sources differ)",
    "sourceIds": [
     "nscr-8",
     "nscr-9",
     "nscr-5",
     "nscr-3"
    ]
   },
   "targetFull": {
    "text": "Q3 2033",
    "sourceIds": [
     "nscr-8",
     "nscr-9"
    ]
   },
   "rollingStock": {
    "status": "3 of 13 trainsets delivered",
    "detail": "First order; a 4th has arrived in the country. 51 commuter sets planned.",
    "asOf": "2026-09-25",
    "sourceIds": [
     "nscr-9",
     "nscr-11"
    ]
   },
   "segments": [
    {
     "id": "nscr-p2",
     "name": "Malolos to Clark",
     "note": "PNR Clark Phase 2. 53 km",
     "status": "Under construction",
     "completion": {
      "value": 70.06,
      "asOf": "2026-05-27",
      "asOfBasis": "reported",
      "sourceIds": [
       "nscr-14"
      ]
     },
     "targetOpening": {
      "text": "Q4 2028",
      "sourceIds": [
       "nscr-8",
       "nscr-14"
      ]
     }
    },
    {
     "id": "nscr-p1",
     "name": "Tutuban to Malolos",
     "note": "PNR Clark Phase 1. 38 km. Depot and seven Valenzuela to Malolos stations \"nearly 90 percent\" (Nov 2026)",
     "status": "Under construction",
     "completion": {
      "value": null,
      "sourceIds": []
     },
     "targetOpening": {
      "text": "Valenzuela to Malolos: Dec 2027 to Apr 2028. Rest: Q4 2031",
      "sourceIds": [
       "nscr-8",
       "nscr-3",
       "nscr-6"
      ]
     }
    },
    {
     "id": "nscr-south",
     "name": "Manila to Calamba",
     "note": "South Commuter. About 55 km. 4 of 19 station sites cleared as of Dec 2025",
     "status": "Early works",
     "completion": {
      "value": null,
      "sourceIds": []
     },
     "targetOpening": {
      "text": "Alabang to Calamba: Q4 2031",
      "sourceIds": [
       "nscr-8",
       "nscr-17"
      ]
     }
    }
   ],
   "stations": [
    {
     "id": "nscr-new-clark-city",
     "name": "New Clark City",
     "city": "Capas, Tarlac",
     "segmentId": "nscr-p2",
     "structure": null,
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": null,
     "lng": null,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1"
     ],
     "status": "Proposed"
    },
    {
     "id": "nscr-clark-airport",
     "name": "Clark International Airport",
     "city": "Mabalacat, Pampanga",
     "segmentId": "nscr-p2",
     "structure": "Underground",
     "packageId": "N-04",
     "contractor": "EEI / Acciona",
     "interchanges": [
      "Clark International Airport"
     ],
     "amenities": [],
     "lat": 15.19881,
     "lng": 120.55656,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ],
     "completion": {
      "value": 73.29,
      "basis": "station",
      "asOf": "2026-09",
      "sourceIds": [
       "nscr-10",
       "nscr-11"
      ]
     },
     "components": {
      "civil": {
       "ongoing": true,
       "note": "First main support girder installed (reported Feb 2026)",
       "sourceIds": [
        "nscr-18"
       ]
      }
     },
     "note": "The whole N-04 package was 87.34% as of Aug 2026."
    },
    {
     "id": "nscr-clark",
     "name": "Clark",
     "city": "Mabalacat, Pampanga",
     "segmentId": "nscr-p2",
     "structure": "Elevated",
     "packageId": "N-03 or N-04 (package boundary)",
     "contractor": "Italian-Thai Development (N-03) / EEI-Acciona (N-04)",
     "interchanges": [],
     "amenities": [],
     "lat": 15.1758,
     "lng": 120.5816,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-angeles",
     "name": "Angeles",
     "city": "Angeles City, Pampanga",
     "segmentId": "nscr-p2",
     "structure": "Elevated",
     "packageId": "N-03",
     "contractor": "Italian-Thai Development",
     "interchanges": [],
     "amenities": [],
     "lat": 15.14489,
     "lng": 120.59097,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-san-fernando",
     "name": "San Fernando",
     "city": "San Fernando, Pampanga",
     "segmentId": "nscr-p2",
     "structure": "Elevated",
     "packageId": "N-02",
     "contractor": "Acciona / DL E&C",
     "interchanges": [],
     "amenities": [],
     "lat": 15.02683,
     "lng": 120.68671,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-apalit",
     "name": "Apalit",
     "city": "Apalit, Pampanga",
     "segmentId": "nscr-p2",
     "structure": "Elevated",
     "packageId": "N-01",
     "contractor": "Megawide / Hyundai E&C / Dong-ah Geological",
     "interchanges": [],
     "amenities": [],
     "lat": 14.9448,
     "lng": 120.74935,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-calumpit",
     "name": "Calumpit",
     "city": "Calumpit, Bulacan",
     "segmentId": "nscr-p2",
     "structure": "Elevated",
     "packageId": "N-01",
     "contractor": "Megawide / Hyundai E&C / Dong-ah Geological",
     "interchanges": [],
     "amenities": [],
     "lat": 14.91628,
     "lng": 120.76593,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-malolos",
     "name": "Malolos",
     "city": "Malolos, Bulacan",
     "segmentId": "nscr-p1",
     "structure": "Elevated",
     "packageId": "CP02",
     "contractor": "Sumitomo Mitsui Construction",
     "interchanges": [],
     "amenities": [],
     "lat": 14.8553,
     "lng": 120.8133,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ],
     "completion": {
      "value": 93,
      "approx": true,
      "basis": "station",
      "asOf": "2026-12-07",
      "asOfBasis": "reported",
      "sourceIds": [
       "nscr-3",
       "nscr-4"
      ],
      "note": "About 93% per Daily Tribune; Philippine Star gives a 70 to 90% range."
     },
     "components": {
      "trackwork": {
       "ongoing": true,
       "note": "Track installation underway on Valenzuela to Malolos",
       "sourceIds": [
        "nscr-3"
       ]
      }
     }
    },
    {
     "id": "nscr-guiguinto",
     "name": "Guiguinto",
     "city": "Guiguinto, Bulacan",
     "segmentId": "nscr-p1",
     "structure": "Elevated",
     "packageId": "CP02",
     "contractor": "Sumitomo Mitsui Construction",
     "interchanges": [],
     "amenities": [],
     "lat": 14.82997,
     "lng": 120.88395,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ],
     "completion": {
      "value": 93,
      "approx": true,
      "basis": "station",
      "asOf": "2026-12-07",
      "asOfBasis": "reported",
      "sourceIds": [
       "nscr-3",
       "nscr-4"
      ],
      "note": "About 93% per Daily Tribune; Philippine Star gives a 70 to 90% range."
     },
     "components": {
      "trackwork": {
       "ongoing": true,
       "note": "Track installation underway on Valenzuela to Malolos",
       "sourceIds": [
        "nscr-3"
       ]
      }
     }
    },
    {
     "id": "nscr-balagtas",
     "name": "Balagtas",
     "city": "Balagtas, Bulacan",
     "segmentId": "nscr-p1",
     "structure": "Elevated",
     "packageId": "CP02",
     "contractor": "Sumitomo Mitsui Construction",
     "interchanges": [],
     "amenities": [],
     "lat": 14.82521,
     "lng": 120.90603,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ],
     "completion": {
      "value": 98,
      "basis": "station",
      "asOf": "2026-12-07",
      "asOfBasis": "reported",
      "sourceIds": [
       "nscr-3",
       "nscr-4"
      ]
     },
     "components": {
      "trackwork": {
       "ongoing": true,
       "note": "Track installation underway on Valenzuela to Malolos",
       "sourceIds": [
        "nscr-3"
       ]
      }
     }
    },
    {
     "id": "nscr-bocaue",
     "name": "Bocaue",
     "city": "Bocaue, Bulacan",
     "segmentId": "nscr-p1",
     "structure": "Elevated",
     "packageId": "CP01 or CP02 (package boundary)",
     "contractor": "Taisei / DMCI (CP01) / Sumitomo Mitsui Construction (CP02)",
     "interchanges": [],
     "amenities": [],
     "lat": 14.80034,
     "lng": 120.93155,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ],
     "completion": {
      "range": [
       65,
       70
      ],
      "basis": "group",
      "asOf": "2026-12-07",
      "asOfBasis": "reported",
      "sourceIds": [
       "nscr-3",
       "nscr-4"
      ],
      "note": "Daily Tribune gives 65 to 70% for this group of stations; Philippine Star gives 70 to 90%."
     },
     "components": {
      "trackwork": {
       "ongoing": true,
       "note": "Track installation underway on Valenzuela to Malolos",
       "sourceIds": [
        "nscr-3"
       ]
      }
     }
    },
    {
     "id": "nscr-marilao",
     "name": "Marilao",
     "city": "Marilao, Bulacan",
     "segmentId": "nscr-p1",
     "structure": "Elevated",
     "packageId": "CP01",
     "contractor": "Taisei / DMCI",
     "interchanges": [],
     "amenities": [],
     "lat": 14.76373,
     "lng": 120.94968,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ],
     "completion": {
      "range": [
       65,
       70
      ],
      "basis": "group",
      "asOf": "2026-12-07",
      "asOfBasis": "reported",
      "sourceIds": [
       "nscr-3",
       "nscr-4"
      ],
      "note": "Daily Tribune gives 65 to 70% for this group of stations; Philippine Star gives 70 to 90%."
     },
     "components": {
      "trackwork": {
       "ongoing": true,
       "note": "Track installation underway on Valenzuela to Malolos",
       "sourceIds": [
        "nscr-3"
       ]
      }
     }
    },
    {
     "id": "nscr-meycauayan",
     "name": "Meycauayan",
     "city": "Meycauayan, Bulacan",
     "segmentId": "nscr-p1",
     "structure": "Elevated",
     "packageId": "CP01",
     "contractor": "Taisei / DMCI",
     "interchanges": [],
     "amenities": [],
     "lat": 14.73861,
     "lng": 120.96056,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ],
     "completion": {
      "range": [
       65,
       70
      ],
      "basis": "group",
      "asOf": "2026-12-07",
      "asOfBasis": "reported",
      "sourceIds": [
       "nscr-3",
       "nscr-4"
      ],
      "note": "Daily Tribune gives 65 to 70% for this group of stations; Philippine Star gives 70 to 90%."
     },
     "components": {
      "trackwork": {
       "ongoing": true,
       "note": "Track installation underway on Valenzuela to Malolos",
       "sourceIds": [
        "nscr-3"
       ]
      }
     }
    },
    {
     "id": "nscr-valenzuela",
     "name": "Valenzuela (Malanday)",
     "city": "Valenzuela",
     "segmentId": "nscr-p1",
     "structure": "Elevated",
     "packageId": "CP01",
     "contractor": "Taisei / DMCI",
     "interchanges": [],
     "amenities": [],
     "lat": 14.70859,
     "lng": 120.96028,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ],
     "completion": {
      "range": [
       65,
       70
      ],
      "basis": "group",
      "asOf": "2026-12-07",
      "asOfBasis": "reported",
      "sourceIds": [
       "nscr-3",
       "nscr-4"
      ],
      "note": "Daily Tribune gives 65 to 70% for this group of stations; Philippine Star gives 70 to 90%."
     },
     "components": {
      "trackwork": {
       "ongoing": true,
       "note": "Track installation underway on Valenzuela to Malolos",
       "sourceIds": [
        "nscr-3"
       ]
      }
     },
     "note": "The Malanday main depot is beside this station."
    },
    {
     "id": "nscr-caloocan",
     "name": "Caloocan",
     "city": "Caloocan",
     "segmentId": "nscr-p1",
     "structure": "Elevated",
     "packageId": "CP06",
     "contractor": "Not yet awarded (bidding)",
     "interchanges": [],
     "amenities": [],
     "lat": 14.65694,
     "lng": 120.97361,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2",
      "nscr-7"
     ],
     "status": "Construction pending"
    },
    {
     "id": "nscr-solis",
     "name": "Solis",
     "city": "Manila",
     "segmentId": "nscr-p1",
     "structure": "Elevated",
     "packageId": "CP06",
     "contractor": "Not yet awarded (bidding)",
     "interchanges": [
      "LRT-1 Abad Santos"
     ],
     "amenities": [],
     "lat": 14.62715,
     "lng": 120.97558,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2",
      "nscr-7"
     ],
     "status": "Construction pending"
    },
    {
     "id": "nscr-tutuban",
     "name": "Tutuban",
     "city": "Manila",
     "segmentId": "nscr-p1",
     "structure": null,
     "packageId": "CP05 or CP06 (sources differ)",
     "contractor": "Not yet awarded (bidding)",
     "interchanges": [
      "LRT-2 Tutuban (planned)"
     ],
     "amenities": [],
     "lat": 14.6114,
     "lng": 120.9732,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2",
      "nscr-7"
     ],
     "status": "Construction pending"
    },
    {
     "id": "nscr-blumentritt",
     "name": "Blumentritt",
     "city": "Manila",
     "segmentId": "nscr-south",
     "structure": "Elevated",
     "packageId": "S-01",
     "contractor": "PT Adhi Karya / PT PP",
     "interchanges": [
      "LRT-1 Blumentritt"
     ],
     "amenities": [],
     "lat": 14.62259,
     "lng": 120.98478,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-espana",
     "name": "España",
     "city": "Manila",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-02",
     "contractor": "Acciona / DMCI",
     "interchanges": [],
     "amenities": [],
     "lat": 14.61221,
     "lng": 120.99689,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-santa-mesa",
     "name": "Santa Mesa",
     "city": "Manila",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-02",
     "contractor": "Acciona / DMCI",
     "interchanges": [
      "LRT-2 Pureza",
      "Pasig River Ferry"
     ],
     "amenities": [],
     "lat": 14.60076,
     "lng": 121.01035,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-paco",
     "name": "Paco",
     "city": "Manila",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-02 or S-03a (package boundary)",
     "contractor": "Acciona-DMCI / Leighton-First Balfour",
     "interchanges": [],
     "amenities": [],
     "lat": 14.57917,
     "lng": 120.99917,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-buendia",
     "name": "Buendia",
     "city": "Makati",
     "segmentId": "nscr-south",
     "structure": "Elevated",
     "packageId": "S-03a or S-03b (sources differ)",
     "contractor": "Leighton Contractors (Asia) / First Balfour",
     "interchanges": [],
     "amenities": [],
     "lat": 14.55735,
     "lng": 121.0081,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-edsa",
     "name": "EDSA",
     "city": "Makati",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-03a or S-03b (sources differ)",
     "contractor": "Leighton Contractors (Asia) / First Balfour",
     "interchanges": [
      "MRT-3 Magallanes"
     ],
     "amenities": [],
     "lat": 14.54176,
     "lng": 121.0165,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2",
      "nscr-17"
     ],
     "status": "Station site cleared (Dec 2025)"
    },
    {
     "id": "nscr-senate-deped",
     "name": "Senate-DepEd",
     "city": "Taguig",
     "segmentId": "nscr-south",
     "structure": "Elevated",
     "packageId": "S-03b",
     "contractor": "Leighton Contractors (Asia) / First Balfour",
     "interchanges": [
      "Metro Manila Subway"
     ],
     "amenities": [],
     "lat": 14.5239,
     "lng": 121.02614,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ],
     "note": "Formerly Nichols."
    },
    {
     "id": "nscr-fti",
     "name": "FTI",
     "city": "Taguig",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-03b or S-03c (package boundary)",
     "contractor": "Leighton-First Balfour / Adhi Karya-PP",
     "interchanges": [
      "Metro Manila Subway"
     ],
     "amenities": [],
     "lat": 14.5068,
     "lng": 121.03536,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-bicutan",
     "name": "Bicutan",
     "city": "Parañaque",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-03c",
     "contractor": "PT Adhi Karya / PT PP",
     "interchanges": [
      "Metro Manila Subway"
     ],
     "amenities": [],
     "lat": 14.48748,
     "lng": 121.04571,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-sucat",
     "name": "Sucat",
     "city": "Muntinlupa",
     "segmentId": "nscr-south",
     "structure": "Elevated",
     "packageId": "S-03c or S-04 (package boundary)",
     "contractor": "Adhi Karya-PP / Hyundai E&C-Dong-ah",
     "interchanges": [],
     "amenities": [],
     "lat": 14.45214,
     "lng": 121.05093,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-alabang",
     "name": "Alabang",
     "city": "Muntinlupa",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-04",
     "contractor": "Hyundai E&C / Dong-ah Geological",
     "interchanges": [],
     "amenities": [],
     "lat": 14.41957,
     "lng": 121.04768,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-muntinlupa",
     "name": "Muntinlupa",
     "city": "Muntinlupa",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-04",
     "contractor": "Hyundai E&C / Dong-ah Geological",
     "interchanges": [],
     "amenities": [],
     "lat": 14.38951,
     "lng": 121.0475,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-san-pedro",
     "name": "San Pedro",
     "city": "San Pedro, Laguna",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-04 or S-05 (package boundary)",
     "contractor": "Hyundai E&C / Dong-ah Geological",
     "interchanges": [],
     "amenities": [],
     "lat": 14.36167,
     "lng": 121.05528,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-pacita",
     "name": "Pacita",
     "city": "San Pedro, Laguna",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-05",
     "contractor": "Hyundai E&C / Dong-ah Geological",
     "interchanges": [],
     "amenities": [],
     "lat": 14.34694,
     "lng": 121.06361,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-binan",
     "name": "Biñan",
     "city": "Biñan, Laguna",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-05",
     "contractor": "Hyundai E&C / Dong-ah Geological",
     "interchanges": [],
     "amenities": [],
     "lat": 14.3314,
     "lng": 121.08118,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    },
    {
     "id": "nscr-santa-rosa",
     "name": "Santa Rosa",
     "city": "Santa Rosa, Laguna",
     "segmentId": "nscr-south",
     "structure": "Elevated",
     "packageId": "S-05",
     "contractor": "Hyundai E&C / Dong-ah Geological",
     "interchanges": [],
     "amenities": [],
     "lat": 14.3061,
     "lng": 121.1098,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2",
      "nscr-17"
     ],
     "status": "Station site cleared (Dec 2025)",
     "note": "Map point is the old PNR station; the new station is planned elsewhere in the city."
    },
    {
     "id": "nscr-cabuyao",
     "name": "Cabuyao",
     "city": "Cabuyao, Laguna",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-05 or S-06 (package boundary)",
     "contractor": "Hyundai E&C / Dong-ah Geological",
     "interchanges": [],
     "amenities": [],
     "lat": 14.28,
     "lng": 121.1262,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2",
      "nscr-17"
     ],
     "status": "Station site cleared (Dec 2025)"
    },
    {
     "id": "nscr-banlic",
     "name": "Banlic",
     "city": "Calamba, Laguna",
     "segmentId": "nscr-south",
     "structure": "Elevated",
     "packageId": "S-06",
     "contractor": "Hyundai E&C / Dong-ah Geological",
     "interchanges": [],
     "amenities": [],
     "lat": 14.22389,
     "lng": 121.14889,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2",
      "nscr-17"
     ],
     "note": "The Banlic depot (package S-07) is nearby; its site was cleared as of Dec 2025."
    },
    {
     "id": "nscr-calamba",
     "name": "Calamba",
     "city": "Calamba, Laguna",
     "segmentId": "nscr-south",
     "structure": null,
     "packageId": "S-06",
     "contractor": "Hyundai E&C / Dong-ah Geological",
     "interchanges": [],
     "amenities": [],
     "lat": 14.20695,
     "lng": 121.15808,
     "coordApprox": true,
     "sourceIds": [
      "nscr-1",
      "nscr-2"
     ]
    }
   ],
   "alignments": [
    [
     "nscr-clark-airport",
     "nscr-clark",
     "nscr-angeles",
     "nscr-san-fernando",
     "nscr-apalit",
     "nscr-calumpit",
     "nscr-malolos",
     "nscr-guiguinto",
     "nscr-balagtas",
     "nscr-bocaue",
     "nscr-marilao",
     "nscr-meycauayan",
     "nscr-valenzuela",
     "nscr-caloocan",
     "nscr-solis",
     "nscr-tutuban"
    ],
    [
     "nscr-solis",
     "nscr-blumentritt",
     "nscr-espana",
     "nscr-santa-mesa",
     "nscr-paco",
     "nscr-buendia",
     "nscr-edsa",
     "nscr-senate-deped",
     "nscr-fti",
     "nscr-bicutan",
     "nscr-sucat",
     "nscr-alabang",
     "nscr-muntinlupa",
     "nscr-san-pedro",
     "nscr-pacita",
     "nscr-binan",
     "nscr-santa-rosa",
     "nscr-cabuyao",
     "nscr-banlic",
     "nscr-calamba"
    ]
   ]
  },
  {
   "id": "mmsp",
   "name": "Metro Manila Subway",
   "shortName": "MMSP",
   "status": "Under construction",
   "summary": "33 km underground from Valenzuela to Bicutan, with a spur to NAIA Terminal 3. 17 stations.",
   "note": "The DOTr gave two figures in July 2026: about 60% overall project progress and 32% construction progress. They measure different things. Full-opening dates differ between sources, from Q3 2031 to 2032.",
   "completion": {
    "value": 60,
    "approx": true,
    "asOf": "2026-07-27",
    "asOfBasis": "reported",
    "sourceIds": [
     "mmsp-1",
     "mmsp-2"
    ],
    "note": "Overall project progress. Construction progress alone was 32%."
   },
   "targetPartial": {
    "text": "Demo run by Q1 2028, East Valenzuela to Quirino Highway",
    "sourceIds": [
     "mmsp-10",
     "mmsp-12"
    ]
   },
   "targetFull": {
    "text": "Q3 2031 to 2032 (sources differ)",
    "sourceIds": [
     "mmsp-3",
     "mmsp-10",
     "mmsp-12"
    ]
   },
   "rollingStock": {
    "status": "Ordered",
    "detail": "30 eight-car trainsets. No delivery reported.",
    "sourceIds": [
     "mmsp-3",
     "mmsp-18"
    ]
   },
   "segments": [
    {
     "id": "mmsp-cp101",
     "name": "East Valenzuela to North Avenue",
     "note": "Package CP101, with the Valenzuela depot. Tunnelling 71%, stations 62%, depot buildings 27%",
     "status": "Under construction",
     "completion": {
      "value": 62,
      "basis": "package",
      "asOf": "2026-11-16",
      "asOfBasis": "reported",
      "sourceIds": [
       "mmsp-6"
      ]
     },
     "targetLabel": "Target",
     "targetOpening": {
      "text": "Demo run to Quirino Highway by Q1 2028",
      "sourceIds": [
       "mmsp-10",
       "mmsp-12"
      ]
     }
    },
    {
     "id": "mmsp-main",
     "name": "Quezon Avenue to Bicutan",
     "note": "Packages CP102 to CP108. First tunnel reached Quezon Avenue in Sep 2026",
     "status": "Under construction",
     "completion": {
      "value": null,
      "sourceIds": []
     },
     "targetOpening": {
      "text": "Q3 2031 to 2032",
      "sourceIds": [
       "mmsp-3",
       "mmsp-10"
      ]
     }
    },
    {
     "id": "mmsp-naia",
     "name": "NAIA Terminal 3 spur",
     "note": "Package CP109. Groundbreaking Sep 2026",
     "status": "Early works",
     "completion": {
      "value": null,
      "sourceIds": []
     },
     "targetOpening": {
      "text": null,
      "sourceIds": []
     }
    }
   ],
   "stations": [
    {
     "id": "mmsp-east-valenzuela",
     "name": "East Valenzuela",
     "city": "Valenzuela",
     "segmentId": "mmsp-cp101",
     "structure": "Underground",
     "packageId": "CP101",
     "contractor": "Shimizu / Fujita / Takenaka / EEI",
     "interchanges": [],
     "amenities": [],
     "lat": 14.7012,
     "lng": 121.01609,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18",
      "mmsp-1"
     ],
     "completion": {
      "value": 62,
      "basis": "package",
      "asOf": "2026-11-16",
      "asOfBasis": "reported",
      "sourceIds": [
       "mmsp-6"
      ]
     },
     "components": {
      "civil": {
       "value": 62,
       "note": "Station construction across package CP101",
       "sourceIds": [
        "mmsp-6"
       ]
      }
     },
     "note": "Inside the Valenzuela depot. Tunnels to Quirino Highway are fully excavated."
    },
    {
     "id": "mmsp-quirino-highway",
     "name": "Quirino Highway",
     "city": "Quezon City",
     "segmentId": "mmsp-cp101",
     "structure": "Underground",
     "packageId": "CP101",
     "contractor": "Shimizu / Fujita / Takenaka / EEI",
     "interchanges": [],
     "amenities": [],
     "lat": 14.68951,
     "lng": 121.02834,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18",
      "mmsp-1"
     ],
     "completion": {
      "value": 62,
      "basis": "package",
      "asOf": "2026-11-16",
      "asOfBasis": "reported",
      "sourceIds": [
       "mmsp-6"
      ]
     },
     "components": {
      "civil": {
       "value": 62,
       "note": "Station construction across package CP101",
       "sourceIds": [
        "mmsp-6"
       ]
      }
     }
    },
    {
     "id": "mmsp-tandang-sora",
     "name": "Tandang Sora",
     "city": "Quezon City",
     "segmentId": "mmsp-cp101",
     "structure": "Underground",
     "packageId": "CP101",
     "contractor": "Shimizu / Fujita / Takenaka / EEI",
     "interchanges": [],
     "amenities": [],
     "lat": 14.6751,
     "lng": 121.0322,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18",
      "mmsp-1",
      "mmsp-2"
     ],
     "completion": {
      "value": 62,
      "basis": "package",
      "asOf": "2026-11-16",
      "asOfBasis": "reported",
      "sourceIds": [
       "mmsp-6"
      ]
     },
     "components": {
      "civil": {
       "value": 62,
       "note": "Station construction across package CP101",
       "sourceIds": [
        "mmsp-6"
       ]
      }
     },
     "note": "Tunnels to North Avenue are complete."
    },
    {
     "id": "mmsp-north-avenue",
     "name": "North Avenue",
     "city": "Quezon City",
     "segmentId": "mmsp-cp101",
     "structure": "Underground",
     "packageId": "CP101",
     "contractor": "Shimizu / Fujita / Takenaka / EEI",
     "interchanges": [
      "LRT-1",
      "MRT-3",
      "MRT-7"
     ],
     "amenities": [],
     "lat": 14.657,
     "lng": 121.0362,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18",
      "mmsp-1"
     ],
     "completion": {
      "value": 62,
      "basis": "package",
      "asOf": "2026-11-16",
      "asOfBasis": "reported",
      "sourceIds": [
       "mmsp-6"
      ]
     },
     "components": {
      "civil": {
       "value": 62,
       "note": "Station construction across package CP101",
       "sourceIds": [
        "mmsp-6"
       ]
      }
     }
    },
    {
     "id": "mmsp-quezon-avenue",
     "name": "Quezon Avenue",
     "city": "Quezon City",
     "segmentId": "mmsp-main",
     "structure": null,
     "packageId": "CP102",
     "contractor": "Nishimatsu / DMCI",
     "interchanges": [
      "MRT-3 Quezon Avenue"
     ],
     "amenities": [],
     "lat": 14.6454,
     "lng": 121.0377,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18",
      "mmsp-4"
     ],
     "note": "The southbound tunnel from North Avenue broke through here in Sep 2026."
    },
    {
     "id": "mmsp-east-avenue",
     "name": "East Avenue",
     "city": "Quezon City",
     "segmentId": "mmsp-main",
     "structure": null,
     "packageId": "CP102",
     "contractor": "Nishimatsu / DMCI",
     "interchanges": [],
     "amenities": [],
     "lat": 14.6365,
     "lng": 121.0514,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18"
     ]
    },
    {
     "id": "mmsp-anonas",
     "name": "Anonas",
     "city": "Quezon City",
     "segmentId": "mmsp-main",
     "structure": null,
     "packageId": "CP103",
     "contractor": "Sumitomo Mitsui Construction",
     "interchanges": [
      "LRT-2 Anonas"
     ],
     "amenities": [],
     "lat": 14.6274,
     "lng": 121.0639,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18"
     ]
    },
    {
     "id": "mmsp-camp-aguinaldo",
     "name": "Camp Aguinaldo",
     "city": "Quezon City",
     "segmentId": "mmsp-main",
     "structure": null,
     "packageId": "CP103",
     "contractor": "Sumitomo Mitsui Construction",
     "interchanges": [],
     "amenities": [],
     "lat": 14.612,
     "lng": 121.0698,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18"
     ]
    },
    {
     "id": "mmsp-ortigas",
     "name": "Ortigas",
     "city": "Pasig",
     "segmentId": "mmsp-main",
     "structure": "Underground",
     "packageId": "CP104",
     "contractor": "Tokyu / Tobishima / Megawide",
     "interchanges": [
      "MRT-4 (planned)"
     ],
     "amenities": [],
     "lat": 14.58742,
     "lng": 121.06426,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18"
     ],
     "components": {
      "civil": {
       "ongoing": true,
       "note": "Site demolition 88.15% (reported Feb 14, 2026)",
       "sourceIds": [
        "mmsp-9"
       ]
      }
     }
    },
    {
     "id": "mmsp-shaw",
     "name": "Shaw Boulevard",
     "city": "Pasig",
     "segmentId": "mmsp-main",
     "structure": "Underground",
     "packageId": "CP104",
     "contractor": "Tokyu / Tobishima / Megawide",
     "interchanges": [],
     "amenities": [],
     "lat": 14.5765,
     "lng": 121.0621,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18"
     ],
     "components": {
      "civil": {
       "ongoing": true,
       "note": "Excavation 40.77% (reported Feb 14, 2026)",
       "sourceIds": [
        "mmsp-9"
       ]
      }
     }
    },
    {
     "id": "mmsp-kalayaan",
     "name": "Kalayaan Avenue",
     "city": "Taguig",
     "segmentId": "mmsp-main",
     "structure": "Underground",
     "packageId": "CP105",
     "contractor": "Nishimatsu / DMCI",
     "interchanges": [],
     "amenities": [],
     "lat": 14.558436,
     "lng": 121.056018,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18"
     ],
     "components": {
      "civil": {
       "ongoing": true,
       "note": "Groundbreaking Feb 13, 2026",
       "sourceIds": [
        "mmsp-9",
        "mmsp-14"
       ]
      }
     }
    },
    {
     "id": "mmsp-bgc",
     "name": "Bonifacio Global City",
     "city": "Taguig",
     "segmentId": "mmsp-main",
     "structure": "Underground",
     "packageId": "CP105",
     "contractor": "Nishimatsu / DMCI",
     "interchanges": [],
     "amenities": [],
     "lat": 14.549355,
     "lng": 121.05483,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18"
     ],
     "components": {
      "civil": {
       "ongoing": true,
       "note": "Groundbreaking Feb 13, 2026",
       "sourceIds": [
        "mmsp-9",
        "mmsp-14"
       ]
      }
     }
    },
    {
     "id": "mmsp-lawton",
     "name": "Lawton",
     "city": "Taguig",
     "segmentId": "mmsp-main",
     "structure": null,
     "packageId": "CP108",
     "contractor": "Not yet awarded",
     "interchanges": [],
     "amenities": [],
     "lat": 14.5354,
     "lng": 121.0393,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18",
      "mmsp-8"
     ],
     "status": "Contract not yet awarded"
    },
    {
     "id": "mmsp-senate-deped",
     "name": "Senate-DepEd",
     "city": "Taguig",
     "segmentId": "mmsp-main",
     "structure": null,
     "packageId": "CP108",
     "contractor": "Not yet awarded",
     "interchanges": [
      "NSCR"
     ],
     "amenities": [],
     "lat": 14.5235,
     "lng": 121.0263,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18",
      "mmsp-8"
     ],
     "status": "Contract not yet awarded"
    },
    {
     "id": "mmsp-fti",
     "name": "FTI",
     "city": "Taguig",
     "segmentId": "mmsp-main",
     "structure": "Underground",
     "packageId": "S-03b (NSCR package)",
     "contractor": "Leighton Contractors (Asia) / First Balfour",
     "interchanges": [
      "NSCR"
     ],
     "amenities": [],
     "lat": 14.5064,
     "lng": 121.0355,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18"
     ],
     "components": {
      "civil": {
       "ongoing": true,
       "note": "Diaphragm wall works started (reported Oct 24, 2025)",
       "sourceIds": [
        "mmsp-15"
       ]
      }
     }
    },
    {
     "id": "mmsp-bicutan",
     "name": "Bicutan",
     "city": "Parañaque",
     "segmentId": "mmsp-main",
     "structure": null,
     "packageId": "S-03b (NSCR package)",
     "contractor": "Leighton Contractors (Asia) / First Balfour",
     "interchanges": [
      "NSCR"
     ],
     "amenities": [],
     "lat": 14.4879,
     "lng": 121.0454,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18"
     ]
    },
    {
     "id": "mmsp-naia-t3",
     "name": "NAIA Terminal 3",
     "city": "Pasay",
     "segmentId": "mmsp-naia",
     "structure": "Underground",
     "packageId": "CP109",
     "contractor": "Taisei / DMCI",
     "interchanges": [
      "NAIA Terminal 3"
     ],
     "amenities": [],
     "lat": 14.5207,
     "lng": 121.0148,
     "coordApprox": true,
     "sourceIds": [
      "mmsp-18",
      "mmsp-8"
     ],
     "components": {
      "civil": {
       "ongoing": true,
       "note": "Groundbreaking Sep 2026",
       "sourceIds": [
        "mmsp-3"
       ]
      }
     }
    }
   ],
   "alignments": [
    [
     "mmsp-east-valenzuela",
     "mmsp-quirino-highway",
     "mmsp-tandang-sora",
     "mmsp-north-avenue",
     "mmsp-quezon-avenue",
     "mmsp-east-avenue",
     "mmsp-anonas",
     "mmsp-camp-aguinaldo",
     "mmsp-ortigas",
     "mmsp-shaw",
     "mmsp-kalayaan",
     "mmsp-bgc",
     "mmsp-lawton",
     "mmsp-senate-deped",
     "mmsp-fti",
     "mmsp-bicutan"
    ],
    [
     "mmsp-senate-deped",
     "mmsp-naia-t3"
    ]
   ]
  },
  {
   "id": "mrt7",
   "name": "MRT Line 7",
   "shortName": "MRT-7",
   "status": "Under construction",
   "summary": "22 km from North Avenue, Quezon City to San Jose del Monte, Bulacan. 14 stations. Not yet operating.",
   "note": "Sources differ on the whole line: the DOTr said 89% in July 2026, and San Miguel said 84.42% on its August 2026 earnings call. No public source gives a figure for any single station. The first 12 stations show the one group figure that exists, about 87% (DOTr chief, May 2026). He also said seven of them, counting from Tandang Sora, were around 95%, but did not name them, so the tracker assigns that figure to no station.",
   "completion": {
    "range": [
     84.42,
     89
    ],
    "asOf": "2026-08-17",
    "asOfBasis": "reported",
    "sourceIds": [
     "mrt7-14",
     "mrt7-15"
    ],
    "note": "DOTr: 89% (Jul 28, 2026). San Miguel: 84.42% (Aug 17, 2026). An earlier report gave 86.5% as of March 2026."
   },
   "targetPartial": {
    "text": "Q2 2027, North Avenue to Sacred Heart (12 stations)",
    "sourceIds": [
     "mrt7-6",
     "mrt7-8"
    ]
   },
   "targetFull": {
    "text": "2028",
    "sourceIds": [
     "mrt7-6",
     "mrt7-8",
     "mrt7-5"
    ]
   },
   "rollingStock": {
    "status": "35 of 36 trainsets delivered",
    "detail": "As of Mar 4, 2025. A test run took place on Commonwealth Avenue on Apr 27, 2026. Rolling stock progress was reported at 89.91% in March 2026.",
    "sourceIds": [
     "mrt7-w1",
     "mrt7-13",
     "mrt7-12",
     "mrt7-21"
    ]
   },
   "segments": [
    {
     "id": "mrt7-first12",
     "name": "North Avenue to Sacred Heart",
     "note": "12 stations",
     "status": "Under construction",
     "completion": {
      "value": 87,
      "approx": true,
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ]
     },
     "targetOpening": {
      "text": "Q2 2027",
      "sourceIds": [
       "mrt7-6",
       "mrt7-8"
      ]
     }
    },
    {
     "id": "mrt7-last2",
     "name": "Tala to San Jose del Monte",
     "note": "2 stations. Delayed by right-of-way issues",
     "status": "Under construction",
     "completion": {
      "value": null,
      "sourceIds": []
     },
     "targetOpening": {
      "text": "2028",
      "sourceIds": [
       "mrt7-8",
       "mrt7-6"
      ]
     }
    }
   ],
   "stations": [
    {
     "id": "mrt7-north-avenue",
     "name": "North Avenue",
     "city": "Quezon City",
     "segmentId": "mrt7-first12",
     "structure": "Elevated",
     "packageId": null,
     "contractor": null,
     "interchanges": [
      "LRT-1",
      "MRT-3",
      "Metro Manila Subway (planned)"
     ],
     "amenities": [],
     "lat": 14.65583333,
     "lng": 121.02805556,
     "coordApprox": true,
     "status": "Under construction",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-w4",
      "mrt7-17",
      "mrt7-18"
     ],
     "completion": {
      "value": 87,
      "approx": true,
      "basis": "group",
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ],
      "note": "The DOTr chief gave about 87% for the first 12 stations together. No source gives a figure for this station alone."
     },
     "note": "Connects to the Common Station, a separate DOTr project that was 67.98% complete as of February 2026 and aims for partial operations in Q1 2028."
    },
    {
     "id": "mrt7-qmc",
     "name": "Quezon Memorial Circle",
     "city": "Quezon City",
     "segmentId": "mrt7-first12",
     "structure": "Below ground level (depressed)",
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": 14.6523,
     "lng": 121.0475,
     "coordApprox": true,
     "status": "Under construction",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-w4"
     ],
     "completion": {
      "value": 87,
      "approx": true,
      "basis": "group",
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ],
      "note": "The DOTr chief gave about 87% for the first 12 stations together. No source gives a figure for this station alone."
     }
    },
    {
     "id": "mrt7-university-avenue",
     "name": "University Avenue",
     "city": "Quezon City",
     "segmentId": "mrt7-first12",
     "structure": "Below ground level (depressed)",
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": 14.65503,
     "lng": 121.05491,
     "coordApprox": true,
     "status": "Under construction",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-w4"
     ],
     "completion": {
      "value": 87,
      "approx": true,
      "basis": "group",
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ],
      "note": "The DOTr chief gave about 87% for the first 12 stations together. No source gives a figure for this station alone."
     }
    },
    {
     "id": "mrt7-tandang-sora",
     "name": "Tandang Sora",
     "city": "Quezon City",
     "segmentId": "mrt7-first12",
     "structure": "Elevated",
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": 14.66342,
     "lng": 121.06742,
     "coordApprox": true,
     "status": "Under construction",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-w4"
     ],
     "completion": {
      "value": 87,
      "approx": true,
      "basis": "group",
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ],
      "note": "The DOTr chief gave about 87% for the first 12 stations together. No source gives a figure for this station alone."
     }
    },
    {
     "id": "mrt7-don-antonio",
     "name": "Don Antonio",
     "city": "Quezon City",
     "segmentId": "mrt7-first12",
     "structure": "Elevated",
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": 14.67699,
     "lng": 121.08263,
     "coordApprox": true,
     "status": "Under construction",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-w4"
     ],
     "completion": {
      "value": 87,
      "approx": true,
      "basis": "group",
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ],
      "note": "The DOTr chief gave about 87% for the first 12 stations together. No source gives a figure for this station alone."
     }
    },
    {
     "id": "mrt7-batasan",
     "name": "Batasan",
     "city": "Quezon City",
     "segmentId": "mrt7-first12",
     "structure": "Elevated",
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": 14.68508,
     "lng": 121.08625,
     "coordApprox": true,
     "status": "Almost complete (Jun 2025)",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-w4",
      "mrt7-16"
     ],
     "completion": {
      "value": 87,
      "approx": true,
      "basis": "group",
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ],
      "note": "The DOTr chief gave about 87% for the first 12 stations together. No source gives a figure for this station alone."
     },
     "note": "At a DOTr inspection in June 2025 the gates, ticket counters and platforms were ready for use."
    },
    {
     "id": "mrt7-manggahan",
     "name": "Manggahan",
     "city": "Quezon City",
     "segmentId": "mrt7-first12",
     "structure": "At-Grade",
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": 14.6975,
     "lng": 121.08722222,
     "coordApprox": true,
     "status": "Under construction",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-w4"
     ],
     "completion": {
      "value": 87,
      "approx": true,
      "basis": "group",
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ],
      "note": "The DOTr chief gave about 87% for the first 12 stations together. No source gives a figure for this station alone."
     }
    },
    {
     "id": "mrt7-dona-carmen",
     "name": "Doña Carmen",
     "city": "Quezon City",
     "segmentId": "mrt7-first12",
     "structure": "Elevated",
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": 14.7051,
     "lng": 121.07827,
     "coordApprox": true,
     "status": "Under construction",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-w4"
     ],
     "completion": {
      "value": 87,
      "approx": true,
      "basis": "group",
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ],
      "note": "The DOTr chief gave about 87% for the first 12 stations together. No source gives a figure for this station alone."
     }
    },
    {
     "id": "mrt7-regalado",
     "name": "Regalado Avenue",
     "city": "Quezon City",
     "segmentId": "mrt7-first12",
     "structure": "Elevated",
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": 14.70649,
     "lng": 121.06811,
     "coordApprox": true,
     "status": "Under construction",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-w4"
     ],
     "completion": {
      "value": 87,
      "approx": true,
      "basis": "group",
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ],
      "note": "The DOTr chief gave about 87% for the first 12 stations together. No source gives a figure for this station alone."
     }
    },
    {
     "id": "mrt7-mindanao-avenue",
     "name": "Mindanao Avenue",
     "city": "Quezon City",
     "segmentId": "mrt7-first12",
     "structure": "Elevated",
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": 14.73278,
     "lng": 121.06111,
     "coordApprox": true,
     "status": "Under construction",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-w4"
     ],
     "completion": {
      "value": 87,
      "approx": true,
      "basis": "group",
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ],
      "note": "The DOTr chief gave about 87% for the first 12 stations together. No source gives a figure for this station alone."
     }
    },
    {
     "id": "mrt7-quirino",
     "name": "Quirino",
     "city": "Quezon City",
     "segmentId": "mrt7-first12",
     "structure": "Elevated",
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": 14.73546,
     "lng": 121.06692,
     "coordApprox": true,
     "status": "Under construction",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-w4"
     ],
     "completion": {
      "value": 87,
      "approx": true,
      "basis": "group",
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ],
      "note": "The DOTr chief gave about 87% for the first 12 stations together. No source gives a figure for this station alone."
     }
    },
    {
     "id": "mrt7-sacred-heart",
     "name": "Sacred Heart",
     "city": "Caloocan",
     "segmentId": "mrt7-first12",
     "structure": "Elevated",
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": 14.75388889,
     "lng": 121.08502778,
     "coordApprox": true,
     "status": "Under construction",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-w4",
      "mrt7-19"
     ],
     "completion": {
      "value": 87,
      "approx": true,
      "basis": "group",
      "asOf": "2026-05-31",
      "asOfBasis": "reported",
      "sourceIds": [
       "mrt7-5"
      ],
      "note": "The DOTr chief gave about 87% for the first 12 stations together. No source gives a figure for this station alone."
     },
     "note": "Temporary end of the line until Tala and San Jose del Monte open. Still under construction on Jul 28, 2026."
    },
    {
     "id": "mrt7-tala",
     "name": "Tala",
     "city": "Caloocan",
     "segmentId": "mrt7-last2",
     "structure": "Elevated",
     "packageId": null,
     "contractor": null,
     "interchanges": [
      "Tala bus terminal"
     ],
     "amenities": [],
     "lat": null,
     "lng": null,
     "coordApprox": true,
     "status": "Under construction",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-8",
      "mrt7-20"
     ],
     "note": "The DOTr said in August 2025 that civil works would start in 2026 and finish by Q4 2028."
    },
    {
     "id": "mrt7-sjdm",
     "name": "San Jose del Monte",
     "city": "San Jose del Monte, Bulacan",
     "segmentId": "mrt7-last2",
     "structure": "Elevated",
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": null,
     "lng": null,
     "coordApprox": true,
     "status": "Under preparation",
     "sourceIds": [
      "mrt7-w1",
      "mrt7-8",
      "mrt7-20"
     ],
     "note": "The DOTr said in August 2025 that civil works would start in 2026 and finish by Q4 2028."
    }
   ]
  },
  {
   "id": "lrt1-cavite",
   "name": "LRT-1 Cavite Extension",
   "shortName": "LRT-1 Cavite",
   "status": "Partially operational",
   "summary": "11.7 km from Baclaran to Niog, Bacoor. The first five stations opened on Nov 16, 2024. Work on the rest has not started.",
   "note": "As of Aug 31, 2026 the LRTA reported Phase 2 at 0% with no construction contractor appointed. No report of an actual construction start was found. Dates for the full extension differ: before 2028 (LRTA commitment) or 2031 (other listings).",
   "completion": {
    "value": 74.74,
    "asOf": "2026-08-31",
    "sourceIds": [
     "lrt1-1"
    ]
   },
   "targetPartial": {
    "text": "Opened Nov 16, 2024 (5 stations)",
    "sourceIds": [
     "lrt1-1",
     "lrt1-4"
    ]
   },
   "targetFull": {
    "text": "2028 to 2031 (sources differ)",
    "sourceIds": [
     "lrt1-4",
     "lrt1-w5"
    ]
   },
   "rollingStock": {
    "status": "Delivered",
    "detail": "30 four-car trains (120 cars); rolling stock reported 100%",
    "sourceIds": [
     "lrt1-1"
    ]
   },
   "segments": [
    {
     "id": "lrt1-p1",
     "name": "Phase 1: Redemptorist-Aseana to Dr. Santos",
     "note": "5 stations",
     "status": "Operational",
     "completion": {
      "value": 100,
      "basis": "phase",
      "asOf": "2026-08-31",
      "sourceIds": [
       "lrt1-1"
      ]
     },
     "targetLabel": "Opened",
     "targetOpening": {
      "text": "Nov 16, 2024",
      "sourceIds": [
       "lrt1-1",
       "lrt1-4"
      ]
     }
    },
    {
     "id": "lrt1-p2",
     "name": "Phase 2: Las Piñas and Zapote",
     "note": "No contractor appointed. Right-of-way under 70% (Feb 2026)",
     "status": "Pre-construction",
     "completion": {
      "value": 0,
      "basis": "phase",
      "asOf": "2026-08-31",
      "sourceIds": [
       "lrt1-1"
      ]
     },
     "targetOpening": {
      "text": null,
      "sourceIds": []
     }
    },
    {
     "id": "lrt1-p3",
     "name": "Phase 3: to Niog",
     "note": "Includes Talaba, added in 2025. Niog right-of-way 100% acquired",
     "status": "Pre-construction",
     "completion": {
      "value": null,
      "sourceIds": []
     },
     "targetOpening": {
      "text": null,
      "sourceIds": []
     }
    }
   ],
   "stations": [
    {
     "id": "lrt1-redemptorist",
     "name": "Redemptorist-Aseana",
     "city": "Parañaque",
     "segmentId": "lrt1-p1",
     "structure": "Elevated",
     "packageId": "Package 1",
     "contractor": "Bouygues (civil works) / Alstom (signalling)",
     "interchanges": [],
     "amenities": [],
     "lat": 14.53028,
     "lng": 120.99294,
     "coordApprox": true,
     "sourceIds": [
      "lrt1-w5",
      "lrt1-w7",
      "lrt1-4"
     ],
     "status": "Operational",
     "completion": {
      "value": 100,
      "basis": "phase",
      "asOf": "2026-08-31",
      "sourceIds": [
       "lrt1-1"
      ]
     },
     "components": {
      "civil": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "roofing": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "elevators": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "platformDoors": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "trackwork": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      }
     }
    },
    {
     "id": "lrt1-mia-road",
     "name": "MIA Road",
     "city": "Parañaque",
     "segmentId": "lrt1-p1",
     "structure": "Elevated",
     "packageId": "Package 1",
     "contractor": "Bouygues (civil works) / Alstom (signalling)",
     "interchanges": [],
     "amenities": [],
     "lat": 14.51843,
     "lng": 120.99299,
     "coordApprox": true,
     "sourceIds": [
      "lrt1-w5",
      "lrt1-w7",
      "lrt1-4"
     ],
     "status": "Operational",
     "completion": {
      "value": 100,
      "basis": "phase",
      "asOf": "2026-08-31",
      "sourceIds": [
       "lrt1-1"
      ]
     },
     "components": {
      "civil": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "roofing": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "elevators": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "platformDoors": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "trackwork": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      }
     }
    },
    {
     "id": "lrt1-pitx",
     "name": "PITX",
     "city": "Parañaque",
     "segmentId": "lrt1-p1",
     "structure": "Elevated",
     "packageId": "Package 1",
     "contractor": "Bouygues (civil works) / Alstom (signalling)",
     "interchanges": [
      "PITX bus terminal"
     ],
     "amenities": [],
     "lat": 14.50848,
     "lng": 120.99128,
     "coordApprox": true,
     "sourceIds": [
      "lrt1-w5",
      "lrt1-w7",
      "lrt1-4"
     ],
     "status": "Operational",
     "completion": {
      "value": 100,
      "basis": "phase",
      "asOf": "2026-08-31",
      "sourceIds": [
       "lrt1-1"
      ]
     },
     "components": {
      "civil": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "roofing": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "elevators": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "platformDoors": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "trackwork": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      }
     }
    },
    {
     "id": "lrt1-ninoy-aquino",
     "name": "Ninoy Aquino Avenue",
     "city": "Parañaque",
     "segmentId": "lrt1-p1",
     "structure": "Elevated",
     "packageId": "Package 1",
     "contractor": "Bouygues (civil works) / Alstom (signalling)",
     "interchanges": [],
     "amenities": [],
     "lat": 14.49864,
     "lng": 120.99436,
     "coordApprox": true,
     "sourceIds": [
      "lrt1-w5",
      "lrt1-w7",
      "lrt1-4"
     ],
     "status": "Operational",
     "completion": {
      "value": 100,
      "basis": "phase",
      "asOf": "2026-08-31",
      "sourceIds": [
       "lrt1-1"
      ]
     },
     "components": {
      "civil": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "roofing": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "elevators": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "platformDoors": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "trackwork": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      }
     }
    },
    {
     "id": "lrt1-dr-santos",
     "name": "Dr. Santos",
     "city": "Parañaque",
     "segmentId": "lrt1-p1",
     "structure": "Elevated",
     "packageId": "Package 1",
     "contractor": "Bouygues (civil works) / Alstom (signalling)",
     "interchanges": [],
     "amenities": [],
     "lat": 14.4853,
     "lng": 120.98956,
     "coordApprox": true,
     "sourceIds": [
      "lrt1-w5",
      "lrt1-w7",
      "lrt1-4"
     ],
     "status": "Operational",
     "completion": {
      "value": 100,
      "basis": "phase",
      "asOf": "2026-08-31",
      "sourceIds": [
       "lrt1-1"
      ]
     },
     "components": {
      "civil": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "roofing": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "elevators": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "platformDoors": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      },
      "trackwork": {
       "status": "Completed",
       "note": "Phase 1 reported 100% complete and in service",
       "sourceIds": [
        "lrt1-1"
       ]
      }
     }
    },
    {
     "id": "lrt1-las-pinas",
     "name": "Las Piñas",
     "city": "Las Piñas",
     "segmentId": "lrt1-p2",
     "structure": null,
     "packageId": "Package 2",
     "contractor": "None appointed",
     "interchanges": [],
     "amenities": [],
     "lat": null,
     "lng": null,
     "coordApprox": true,
     "sourceIds": [
      "lrt1-w5",
      "lrt1-2"
     ],
     "status": "Pre-construction",
     "completion": {
      "value": 0,
      "basis": "phase",
      "asOf": "2026-08-31",
      "sourceIds": [
       "lrt1-1"
      ]
     },
     "note": "Land donation agreement for the station site signed Sep 2026."
    },
    {
     "id": "lrt1-zapote",
     "name": "Zapote",
     "city": "Bacoor, Cavite",
     "segmentId": "lrt1-p2",
     "structure": "At-Grade",
     "packageId": "Package 2",
     "contractor": "None appointed",
     "interchanges": [],
     "amenities": [],
     "lat": 14.472026,
     "lng": 120.96748,
     "coordApprox": true,
     "sourceIds": [
      "lrt1-w5",
      "lrt1-w9"
     ],
     "status": "Pre-construction",
     "completion": {
      "value": 0,
      "basis": "phase",
      "asOf": "2026-08-31",
      "sourceIds": [
       "lrt1-1"
      ]
     }
    },
    {
     "id": "lrt1-talaba",
     "name": "Talaba",
     "city": "Bacoor, Cavite",
     "segmentId": "lrt1-p3",
     "structure": null,
     "packageId": null,
     "contractor": null,
     "interchanges": [],
     "amenities": [],
     "lat": null,
     "lng": null,
     "coordApprox": true,
     "sourceIds": [
      "lrt1-w5"
     ],
     "status": "Planned",
     "note": "A ninth station announced Jun 16, 2025."
    },
    {
     "id": "lrt1-niog",
     "name": "Niog",
     "city": "Bacoor, Cavite",
     "segmentId": "lrt1-p3",
     "structure": "Elevated",
     "packageId": "Package 3",
     "contractor": "None appointed",
     "interchanges": [
      "LRT-6 (proposed)"
     ],
     "amenities": [],
     "lat": null,
     "lng": null,
     "coordApprox": true,
     "sourceIds": [
      "lrt1-w5",
      "lrt1-w10",
      "lrt1-8"
     ],
     "status": "Pre-construction",
     "note": "Right-of-way reported 100% acquired (Feb 2026)."
    }
   ]
  }
 ],
 "references": {
  "nscr-1": {
   "claim": "NSCR station list, contract packages, contractors, line structure",
   "source": "Wikipedia: North-South Commuter Railway",
   "date": "2026-12-09",
   "type": "Reference",
   "url": "https://en.wikipedia.org/wiki/North%E2%80%93South_Commuter_Railway"
  },
  "nscr-2": {
   "claim": "NSCR station map positions and structure types (individual station articles)",
   "source": "Wikipedia: NSCR station articles (example: Balagtas)",
   "date": "2026-12-09",
   "type": "Reference",
   "url": "https://en.wikipedia.org/wiki/Balagtas_station"
  },
  "nscr-3": {
   "claim": "Balagtas 98%; Guiguinto and Malolos about 93%; other Valenzuela to Malolos stations 65 to 70%; seven-station average above 80%; March or April 2028 target; track installation underway",
   "source": "Daily Tribune",
   "date": "2026-12-07",
   "type": "News Article",
   "url": "https://tribune.net.ph/2026/12/07/seven-bulacan-rail-stations-target-2028-operations"
  },
  "nscr-4": {
   "claim": "Balagtas 98%; six other Valenzuela to Malolos stations 70 to 90%",
   "source": "The Philippine Star",
   "date": "2026-12-08",
   "type": "News Article",
   "url": "https://www.philstar.com/nation/2026/12/08/2575277/nscr-valenzuela-malolos-rail-stations-98-complete"
  },
  "nscr-5": {
   "claim": "Valenzuela to Malolos to be completed Q1 2028",
   "source": "Daily Tribune",
   "date": "2026-11-16",
   "type": "News Article",
   "url": "https://tribune.net.ph/2026/11/16/dotr-eyes-completion-of-nscr"
  },
  "nscr-6": {
   "claim": "Malanday depot and seven Valenzuela to Malolos stations \"nearly 90 percent\"",
   "source": "Context.ph",
   "date": "2026-11-29",
   "type": "News Article",
   "url": "https://context.ph/2026/11/29/fast-tracked-nscr-nears-completion-promising-25-minute-valenzuela-to-malolos-trips-by-2028/"
  },
  "nscr-7": {
   "claim": "CP06 bidding opened: 8.063 km elevated section with Solis and Tutuban stations; bids due Feb 24, 2027",
   "source": "Context.ph",
   "date": "2026-11-26",
   "type": "News Article",
   "url": "https://context.ph/2026/11/26/dotr-opens-bidding-for-major-metro-manila-segment-of-nscr/"
  },
  "nscr-8": {
   "claim": "Palace timeline: Dec 2027 Valenzuela to Malolos; Q4 2028 Malolos to Clark; Q4 2031 Clark to Solis and Alabang to Calamba; Q3 2033 full line",
   "source": "Daily Tribune",
   "date": "2026-09-17",
   "type": "News Article",
   "url": "https://tribune.net.ph/2026/09/17/palace-nscr-full-operations-delayed-by-one-year"
  },
  "nscr-9": {
   "claim": "Third trainset turned over at Malanday depot; fourth has arrived; 13 sets in first order; seven expected by Sep 2027",
   "source": "JICA Philippines",
   "date": "2026-09-25",
   "type": "Official Report",
   "url": "https://www.jica.go.jp/english/overseas/philippine/information/press/2026/JICA_NSCR_ThirdTrainsetTurnover.html"
  },
  "nscr-10": {
   "claim": "Package N-04 87.34% as of Aug 2026; Clark airport underground station 73.29%",
   "source": "Context.ph",
   "date": "2026-09-30",
   "type": "News Article",
   "url": "https://context.ph/2026/09/30/nscr-on-track-to-partial-2027-opening/"
  },
  "nscr-11": {
   "claim": "Clark underground station 73.29% (DOTr); 51 commuter and 7 airport express trainsets planned",
   "source": "BusinessMirror",
   "date": "2026-09-30",
   "type": "News Article",
   "url": "https://businessmirror.com.ph/2026/09/30/clark-underground-station-of-nscr-is-73-29-done-dotr/"
  },
  "nscr-14": {
   "claim": "Malolos to Clark construction 70.06%; contractors by section; October 2028 partial opening",
   "source": "The Manila Times",
   "date": "2026-05-27",
   "type": "News Article",
   "url": "https://www.manilatimes.net/2026/05/27/regions/adb-eyes-north-south-rail-as-ph-banner-project/2351759"
  },
  "nscr-17": {
   "claim": "4 of 19 South Commuter station sites cleared as of Dec 2025 (EDSA, Cabuyao, Santa Rosa, Banlic depot); package S-03B details",
   "source": "Daily Tribune",
   "date": "2026-03-07",
   "type": "News Article",
   "url": "https://tribune.net.ph/2026/03/07/beyond-the-pnr-tracks-long-wait-for-tomorrows-railway"
  },
  "nscr-18": {
   "claim": "First girder installed under package N-04; first rail welding at Mabalacat depot",
   "source": "Daily Tribune",
   "date": "2026-02-02",
   "type": "News Article",
   "url": "https://tribune.net.ph/2026/02/02/nscr-extension-advances-as-girders-rise-rail-welding-begins"
  },
  "nscr-23": {
   "claim": "South Commuter: 54.6 km Blumentritt to Calamba, 18 stations",
   "source": "Asian Development Bank",
   "date": "",
   "type": "Official Report",
   "url": "https://www.adb.org/where-we-work/philippines/south-commuter-railway-project"
  },
  "mmsp-1": {
   "claim": "About 60% overall project progress, 32% construction progress; Valenzuela to Quirino Highway and North Avenue to Tandang Sora tunnels complete; demo run by 2028",
   "source": "The Manila Times",
   "date": "2026-07-27",
   "type": "News Article",
   "url": "https://www.manilatimes.net/2026/07/27/news/national/metro-subway-demo-run-set-for-2028-dotr/2391680"
  },
  "mmsp-2": {
   "claim": "\"Around 60 percent complete\" (DOTr); Tandang Sora station under construction",
   "source": "The Philippine Star",
   "date": "2026-07-27",
   "type": "News Article",
   "url": "https://www.philstar.com/nation/2026/07/27/2544983/metro-manila-subway-construction-60-percent-complete-dotr"
  },
  "mmsp-3": {
   "claim": "NAIA Terminal 3 station groundbreaking; completion targeted Q3 2031; 30 eight-car trains",
   "source": "The Philippine Star",
   "date": "2026-09-17",
   "type": "News Article",
   "url": "https://philstar.com/nation/2026/09/17/2556754/marcos-breaks-ground-subways-naia-station"
  },
  "mmsp-4": {
   "claim": "Tunnel boring machine reached Quezon Avenue from North Avenue (package CP102)",
   "source": "JICA Philippines",
   "date": "2026-09-23",
   "type": "Official Report",
   "url": "https://www.jica.go.jp/english/overseas/philippine/information/press/2026/JICA_MMSP_TunnelBreakthroughCP102.html"
  },
  "mmsp-6": {
   "claim": "Package CP101 62% overall: tunnelling 71%, station construction 62%, depot buildings 27%; final tunnel boring machine launched",
   "source": "The Tunnelling Journal",
   "date": "2026-11-16",
   "type": "Contractor/Drone Update",
   "url": "https://tunnellingjournal.com/final-tbm-launched-for-metro-manila-cp101/"
  },
  "mmsp-8": {
   "claim": "NAIA spur contract (CP109) awarded to Taisei-DMCI; CP108 the only package not yet awarded",
   "source": "The Philippine Star",
   "date": "2026-04-06",
   "type": "News Article",
   "url": "https://www.philstar.com/business/2026/04/06/2518877/dmci-bags-p16-billion-contract-build-naia-subway-line"
  },
  "mmsp-9": {
   "claim": "Kalayaan and BGC groundbreaking; Shaw Boulevard excavation 40.77%; Ortigas demolition 88.15%",
   "source": "The Philippine Star",
   "date": "2026-02-14",
   "type": "News Article",
   "url": "https://www.philstar.com/headlines/2026/02/14/2507894/metro-manila-subway-project-moving-quickly-president-marcos"
  },
  "mmsp-10": {
   "claim": "Demo run targeted Q1 2028, East Valenzuela to Quirino Highway; full operations 2032 or Q4 2031",
   "source": "GMA Integrated News",
   "date": "2026-01-24",
   "type": "News Article",
   "url": "https://www.gmanetwork.com/news/topstories/metro/974000/dotr-eyes-metro-manila-subway-demo-run-in-q1-2028/story/"
  },
  "mmsp-12": {
   "claim": "Demo run Q1 2028; full operations 2031; 30 train sets",
   "source": "Philippine News Agency via SunStar",
   "date": "2026-03-27",
   "type": "Official Report",
   "url": "https://www.sunstar.com.ph/manila/metro-manila-subway-construction-on-track"
  },
  "mmsp-14": {
   "claim": "Package CP105 (Kalayaan Avenue and BGC stations) awarded to Nishimatsu-DMCI",
   "source": "The Philippine Star",
   "date": "2025-11-21",
   "type": "News Article",
   "url": "https://www.philstar.com/nation/2025/11/21/2488884/taguig-subway-deal-awarded-dmci-partner"
  },
  "mmsp-15": {
   "claim": "Diaphragm wall works started for the underground FTI station",
   "source": "The Philippine Star",
   "date": "2025-10-24",
   "type": "News Article",
   "url": "https://www.philstar.com/business/2025/10/24/2482005/first-balfour-leighton-asia-start-crucial-part-philippines-largest-railway-project"
  },
  "mmsp-18": {
   "claim": "Subway station list, cities, transfers, map positions, contract packages and contractors",
   "source": "Wikipedia: Metro Manila Subway",
   "date": "2026-12-09",
   "type": "Reference",
   "url": "https://en.wikipedia.org/wiki/Metro_Manila_Subway"
  },
  "mrt7-1": {
   "claim": "MRT-7 86.5% complete as of March 2026; 12 stations in Q2 2027; last two by 2028",
   "source": "Gulf News",
   "date": "2026-08-04",
   "type": "News Article",
   "url": "https://gulfnews.com/business/energy/manila-mrt-7-nears-finish-line-as-government-approves-changes-35-minute-commute-in-sight-instead-of-3-hrs-1.500630676"
  },
  "mrt7-5": {
   "claim": "About 87% for the first 12 stations and around 95% for seven of them, counting from Tandang Sora (DOTr chief); all 14 stations kept; Tala and San Jose del Monte in 2028",
   "source": "Daily Tribune",
   "date": "2026-05-31",
   "type": "News Article",
   "url": "https://tribune.net.ph/2026/05/31/dotr-debunks-sjdm-station-removal-from-mrt-7-says-full-route-to-be-finished-in-2028"
  },
  "mrt7-6": {
   "claim": "DOTr commits to 12 stations operating by Q2 2027; Tala and San Jose del Monte in 2028",
   "source": "GMA News",
   "date": "2026-09-03",
   "type": "News Article",
   "url": "https://www.gmanetwork.com/news/topstories/metro/1000982/dotr-commits-to-have-12-mrt-7-stations-operational-by-q2-2027/story/"
  },
  "mrt7-8": {
   "claim": "12 of 14 stations by Q2 2027; Tala and San Jose del Monte delayed to 2028 by right-of-way issues",
   "source": "DZRH",
   "date": "2026-07-23",
   "type": "News Article",
   "url": "https://www.dzrh.com.ph/post/12-mrt-7-stations-set-to-open-by-q2-in-2027-dotr"
  },
  "mrt7-12": {
   "claim": "Train test run on Commonwealth Avenue on Apr 27, 2026",
   "source": "Daily Tribune",
   "date": "2026-04-28",
   "type": "News Article",
   "url": "https://tribune.net.ph/amp/story/2026/04/28/mrt7-train-2"
  },
  "mrt7-13": {
   "claim": "Fleet of 36 train sets (108 cars); 22 km; 14 stations",
   "source": "SMC Infrastructure",
   "date": "",
   "type": "Official Report",
   "url": "https://smcinfrastructure.com.ph/our-businesses/railways/mass-rail-transit-7-mrt7"
  },
  "mrt7-14": {
   "claim": "DOTr: MRT-7 is 89% complete",
   "source": "BusinessWorld",
   "date": "2026-07-28",
   "type": "News Article",
   "url": "https://bworldonline.com/economy/2026/07/28/766521/nscr-mrt-7-on-track-to-start-some-operations-by-2027-dotr/"
  },
  "mrt7-15": {
   "claim": "San Miguel: MRT-7 overall completion 84.42%, civil works and site development ongoing (Q2 2026 earnings call, Aug 17, 2026)",
   "source": "San Miguel Corporation earnings call transcript (StockAnalysis)",
   "date": "2026-08-17",
   "type": "Official Report",
   "url": "https://stockanalysis.com/quote/pse/SMC/transcripts/686853-q2-2026/"
  },
  "mrt7-16": {
   "claim": "Batasan station almost complete at a DOTr inspection; gates, ticket counters and platforms ready",
   "source": "Top Gear Philippines",
   "date": "2025-06-13",
   "type": "News Article",
   "url": "https://www.topgear.com.ph/news/motoring-news/mrt-7-to-open-by-2027-a6888-20250613"
  },
  "mrt7-17": {
   "claim": "Common Station 67.98% complete as of February 2026; MRT-7 85.44% as of February 2026",
   "source": "Philippine Daily Inquirer",
   "date": "2026-04-11",
   "type": "News Article",
   "url": "https://business.inquirer.net/584590/lrmc-set-to-take-over-common-station-project"
  },
  "mrt7-18": {
   "claim": "Common station partial operations targeted for Q1 2028; full completion 2030",
   "source": "Manila Bulletin",
   "date": "2026-07-30",
   "type": "News Article",
   "url": "https://mb.com.ph/2026/07/30/after-years-of-delays-common-station-gets-new-partial-2028-opening-target"
  },
  "mrt7-19": {
   "claim": "Sacred Heart station still under construction on Jul 28, 2026 (photo report)",
   "source": "Daily Tribune",
   "date": "2026-07-28",
   "type": "News Article",
   "url": "https://tribune.net.ph/2026/07/28/mrt-7-sacred-heart-station"
  },
  "mrt7-20": {
   "claim": "DOTr: civil works for Tala and San Jose del Monte stations to start in 2026 and finish by Q4 2028",
   "source": "Daily Tribune",
   "date": "2025-08-26",
   "type": "News Article",
   "url": "https://tribune.net.ph/2025/08/25/final-mrt-7-stops-set"
  },
  "mrt7-21": {
   "claim": "San Miguel has completed 82.1% of MRT-7; rolling stock 89.91%, civil works 80.84%",
   "source": "The Philippine Star",
   "date": "2026-03-06",
   "type": "News Article",
   "url": "https://www.philstar.com/business/2026/03/06/2512268/mrt-7-pins-location-bus-terminal-link"
  },
  "mrt7-w1": {
   "claim": "MRT-7 station list, structure types, cities; 35 train sets delivered as of Mar 4, 2025",
   "source": "Wikipedia: MRT Line 7 (Metro Manila)",
   "date": "2026-12-11",
   "type": "Reference",
   "url": "https://en.wikipedia.org/wiki/MRT_Line_7_(Metro_Manila)"
  },
  "mrt7-w4": {
   "claim": "MRT-7 station map positions (individual station articles)",
   "source": "Wikipedia: station articles",
   "date": "2026-12-15",
   "type": "Reference",
   "url": "https://en.wikipedia.org/wiki/List_of_Manila_LRT_and_MRT_stations"
  },
  "lrt1-1": {
   "claim": "LRT-1 Cavite Extension overall 74.74%; Phase 1 100%; Phase 2 0.00%; rolling stock 100%; depot 100%; right-of-way 96.68%; no contractor yet for Packages 2 and 3",
   "source": "LRTA: Status Report of Key Projects as of Aug 31, 2026",
   "date": "2026-08-31",
   "type": "Official Report",
   "url": "https://www.lrta.gov.ph/wp-content/uploads/2026/09/Status-of-LRT-Projects-as-of-August-2026.pdf"
  },
  "lrt1-2": {
   "claim": "Land donation agreement signed for the Las Piñas station site",
   "source": "LRTA",
   "date": "2026-09-14",
   "type": "Official Report",
   "url": "https://www.lrta.gov.ph/lrta-villar-group-sign-moa-for-right-of-way-donation-for-lrt-1-las-pinas-station/"
  },
  "lrt1-4": {
   "claim": "LRTA commits to finish the whole extension before 2028; five Phase 1 stations operating; Las Piñas, Zapote and Niog pending",
   "source": "GMA News",
   "date": "2026-09-10",
   "type": "News Article",
   "url": "https://www.gmanetwork.com/news/money/companies/1001958/lrta-villars-sign-moa-on-right-of-way-to-build-lrt-1-las-pi-as-station/story/"
  },
  "lrt1-7": {
   "claim": "DOTr to Congress: Phase 2 construction to start before the end of 2026",
   "source": "Manila Bulletin",
   "date": "2026-09-03",
   "type": "News Article",
   "url": "https://mb.com.ph/2026/09/03/cavite-leg-of-lrt-1-extension-to-break-ground-before-years-end-lopez-assures-solons"
  },
  "lrt1-8": {
   "claim": "Right-of-way: Package 3 (Niog) 100% acquired; Package 2 (Las Piñas, Zapote) under 70%",
   "source": "The Manila Times via Newswav",
   "date": "2026-02-26",
   "type": "News Article",
   "url": "https://newswav.com/article/lrt-line-1-cavite-extension-right-of-way-almost-complete-A2602_rvWszr"
  },
  "lrt1-w5": {
   "claim": "Extension station order; Talaba station announced Jun 16, 2025; contractors; 2031 listed for Phases 2 and 3",
   "source": "Wikipedia: LRT Line 1 (Metro Manila)",
   "date": "2026-12-12",
   "type": "Reference",
   "url": "https://en.wikipedia.org/wiki/LRT_Line_1_(Metro_Manila)"
  },
  "lrt1-w7": {
   "claim": "Phase 1 stations: elevated, opened Nov 16, 2024, map positions",
   "source": "Wikipedia: station articles",
   "date": "2026-11-10",
   "type": "Reference",
   "url": "https://en.wikipedia.org/wiki/Dr._Santos_station"
  },
  "lrt1-w9": {
   "claim": "Zapote station: at-grade, in Bacoor, at the satellite depot; map position",
   "source": "Wikipedia: Zapote station",
   "date": "2026-08-23",
   "type": "Reference",
   "url": "https://en.wikipedia.org/wiki/Zapote_station"
  },
  "lrt1-w10": {
   "claim": "Niog station: elevated, Aguinaldo Highway at Niog Road; LRT-6 transfer proposed",
   "source": "Wikipedia: Niog station",
   "date": "2026-08-23",
   "type": "Reference",
   "url": "https://en.wikipedia.org/wiki/Niog_station"
  }
 },
 "news": {
  "categories": [
   {
    "id": "progress",
    "label": "Progress"
   },
   {
    "id": "schedule",
    "label": "Schedule"
   },
   {
    "id": "funding",
    "label": "Funding and contracts"
   },
   {
    "id": "planning",
    "label": "Plans and studies"
   },
   {
    "id": "news",
    "label": "Other news"
   }
  ],
  "items": [
   {
    "url": "https://www.manilatimes.net/2026/12/20/news/national/senate-secures-p19128b-for-2-major-rail-projects/2494800",
    "title": "Senate secures P191.28B for 2 major rail projects",
    "summary": "The 2027 budget approved by the bicameral committee gives P123.84 billion to the NSCR and P67.44 billion to the Metro Manila Subway Phase 1 as government counterpart funding, the Senate President said.",
    "source": "The Manila Times",
    "date": "2026-12-20",
    "category": "funding",
    "lines": [
     "nscr",
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/1013143/senate-secures-funding-for-nscr-subway-projects-during-budget-bicam-sp-gatchalian/story/",
    "title": "Senate secures funding for NSCR, Subway projects during budget bicam — SP Gatchalian",
    "summary": "The Senate President said the bicameral committee kept full funding for both projects in the 2027 budget: P123.84 billion for the NSCR and P67.44 billion for the subway.",
    "source": "GMA News",
    "date": "2026-12-19",
    "category": "funding",
    "lines": [
     "nscr",
     "mmsp"
    ]
   },
   {
    "url": "https://tribune.net.ph/2026/12/16/p347b-restored-for-rail-projects",
    "title": "P34.7B restored for rail projects",
    "summary": "Congress restored P34.70 billion for the NSCR and the subway, for a combined P191.29 billion in the proposed 2027 budget. Of that, P139.39 billion is programmed and P51.89 billion is unprogrammed.",
    "source": "Daily Tribune",
    "date": "2026-12-17",
    "category": "funding",
    "lines": [
     "nscr",
     "mmsp"
    ]
   },
   {
    "url": "https://mb.com.ph/2026/12/15/bicam-oks-dotr-deped-allocations-in-2027-budget",
    "title": "Bicam OKs DOTr, DepEd allocations in 2027 budget",
    "summary": "The bicameral committee agreed on P93.84 billion in regular appropriations for the NSCR and P45.55 billion for the subway. Both keep their full proposed funding once unprogrammed appropriations are counted, the Senate finance chair said.",
    "source": "Manila Bulletin",
    "date": "2026-12-15",
    "category": "funding",
    "lines": [
     "nscr",
     "mmsp"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2026/12/15/business/corporate-news/aboitiz-8-other-firms-eyeing-north-south-railway-package-dotr/2489862",
    "title": "Aboitiz, 8 other firms eyeing North-South railway package — DOTr",
    "summary": "Nine companies have shown interest in bidding for NSCR Package CP06, which covers 8.063 km of elevated track and the Solis and Tutuban stations. Bids are due on Feb. 24, 2027.",
    "source": "The Manila Times",
    "date": "2026-12-15",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://bworldonline.com/corporate/2026/12/14/801046/megawide-consunji-firms-eye-another-nscr-contract/",
    "title": "Megawide, Consunji firms eye another NSCR contract",
    "summary": "Megawide and D.M. Consunji are among nine companies interested in NSCR Contract Package 6, which includes the Solis and Tutuban stations. The deadline for bids on the separate operations and maintenance contract has moved to January 2027.",
    "source": "BusinessWorld",
    "date": "2026-12-14",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://manilastandard.net/business/transport-tourism/314830787/9-firms-eye-nscr-segment-in-metro-manila.html",
    "title": "9 firms eye NSCR segment in Metro Manila",
    "summary": "The DOTr named nine local and foreign companies interested in NSCR Package CP06 in Manila and Caloocan. The prime contractor must be Japanese under JICA rules, and bids open on Feb. 24, 2027.",
    "source": "Manila Standard",
    "date": "2026-12-14",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2026/12/10/2575733/dotr-taps-p12-billion-adb-loan-training-rail-managers",
    "title": "DOTr taps P1.2 billion ADB loan for training of rail managers",
    "summary": "The ADB is lending the DOTr $18.22 million, about P1.17 billion, for consultants to train the managers of big railway projects such as the NSCR, which the article says is about four years behind.",
    "source": "The Philippine Star",
    "date": "2026-12-10",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://tribune.net.ph/2026/12/08/nscr-train",
    "title": "NSCR Train",
    "summary": "Photo of an NSCR train parked at the Malanday depot in Valenzuela. The caption repeats the transport secretary's statement that Balagtas station is 98 percent complete.",
    "source": "Daily Tribune",
    "date": "2026-12-08",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2026/12/08/2575277/nscr-valenzuela-malolos-rail-stations-98-complete",
    "summary": "Balagtas 98%; six other Valenzuela to Malolos stations 70 to 90%",
    "source": "The Philippine Star",
    "date": "2026-12-08",
    "category": "progress",
    "lines": [
     "nscr"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://tribune.net.ph/2026/12/07/seven-bulacan-rail-stations-target-2028-operations",
    "summary": "Balagtas 98%; Guiguinto and Malolos about 93%; other Valenzuela to Malolos stations 65 to 70%; seven-station average above 80%; March or April 2028 target; track installation underway",
    "source": "Daily Tribune",
    "date": "2026-12-07",
    "category": "progress",
    "lines": [
     "nscr"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.manilatimes.net/2026/12/03/news/national/mrt-7-common-station-fully-operational-by-march-2028/2482015",
    "title": "‘MRT-7, common station fully operational by March 2028’",
    "summary": "Public Works Secretary Giovanni Lopez said MRT-7 and the common station in Quezon City are expected to be fully operational by March 2028.",
    "source": "The Manila Times",
    "date": "2026-12-03",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://mb.com.ph/2026/12/02/dotr-seeks-18-million-malolos-clark-railway-consultant-amid-nscr-delays",
    "title": "DOTr seeks $18-million Malolos-Clark railway consultant amid NSCR delays",
    "summary": "The DOTr is seeking a consultant for up to $18.22 million, funded from the ADB loan, to strengthen its project office and help the Malolos to Clark segment finish on time and within budget.",
    "source": "Manila Bulletin",
    "date": "2026-12-02",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://context.ph/2026/11/29/fast-tracked-nscr-nears-completion-promising-25-minute-valenzuela-to-malolos-trips-by-2028/",
    "summary": "Malanday depot and seven Valenzuela to Malolos stations \"nearly 90 percent\"",
    "source": "Context.ph",
    "date": "2026-11-29",
    "category": "schedule",
    "lines": [
     "nscr"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://context.ph/2026/11/26/dotr-opens-bidding-for-major-metro-manila-segment-of-nscr/",
    "summary": "CP06 bidding opened: 8.063 km elevated section with Solis and Tutuban stations; bids due Feb 24, 2027",
    "source": "Context.ph",
    "date": "2026-11-26",
    "category": "news",
    "lines": [
     "nscr"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://bworldonline.com/corporate/2026/11/24/796415/meralco-to-relocate-power-facilities-for-lrt-1-cavite-extension/",
    "title": "Meralco to relocate power facilities for LRT-1 Cavite extension",
    "summary": "Meralco said its agreement with the LRTA covers relocating affected power facilities and providing the electrical infrastructure to energize new stations of the Cavite extension.",
    "source": "BusinessWorld",
    "date": "2026-11-24",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.lrta.gov.ph/lrta-meralco-sign-agreement-on-utility-relocation-electrification-of-relocation-areas-for-lrt-1-cavite-extension/",
    "title": "LRTA, Meralco sign agreement on utility relocation, electrification of relocation areas for LRT-1 Cavite Extension",
    "summary": "The LRTA and Meralco signed an agreement on November 23, 2026 to relocate utilities affected by construction of Phases 2 and 3 of the Cavite extension.",
    "source": "Light Rail Transit Authority",
    "date": "2026-11-23",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2026/11/19/2571175/nscr-valenzuela-malolos-segment-operational-2028",
    "title": "NSCR Valenzuela-Malolos segment operational by 2028",
    "summary": "Transportation Secretary Vince Dizon said the NSCR's Malolos to Valenzuela segment is scheduled to be operational by the first quarter of 2028, with the Malanday depot and stations almost 90 percent finished.",
    "source": "The Philippine Star",
    "date": "2026-11-19",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://tribune.net.ph/2026/11/16/dotr-eyes-completion-of-nscr",
    "summary": "Valenzuela to Malolos to be completed Q1 2028",
    "source": "Daily Tribune",
    "date": "2026-11-16",
    "category": "schedule",
    "lines": [
     "nscr"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://tunnellingjournal.com/final-tbm-launched-for-metro-manila-cp101/",
    "summary": "Package CP101 62% overall: tunnelling 71%, station construction 62%, depot buildings 27%; final tunnel boring machine launched",
    "source": "The Tunnelling Journal",
    "date": "2026-11-16",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.gmanetwork.com/news/serbisyopubliko/transportation/1008062/traffic-advisory-traffic-slowdown-expected-in-metro-manila-due-to-tunnel-boring-machines/story/",
    "title": "TRAFFIC ADVISORY: Traffic slowdown expected in Metro Manila due to Tunnel Boring Machines transport",
    "summary": "A tunnel boring machine was to be moved from a stockyard on Julia Vargas Avenue in Pasig to Shaw Boulevard Station, to dig the tunnels between the Shaw Boulevard and Ortigas Avenue stations.",
    "source": "GMA News",
    "date": "2026-11-03",
    "category": "news",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.topgear.com.ph/news/motoring-news/nscr-timetable-october-2026-a6888-20261015",
    "title": "Partially open by 2027, complete by 2033: DOTr shares updated NSCR timeline",
    "summary": "The DOTr's updated timeline has the 27km Malanday to Malolos segment opening by 2027 and the full line complete by 2033, with four train sets already delivered.",
    "source": "Top Gear Philippines",
    "date": "2026-10-15",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2026/10/02/regions/nscr-project-on-right-track-recto/2437029",
    "title": "NSCR project on right track – Recto",
    "summary": "After an inspection with Executive Secretary Ralph Recto, the DOTr said Contract Package N-04 of the NSCR extension was at 87.34 percent as of August 2026 and Clark Station at 73.29 percent.",
    "source": "The Manila Times",
    "date": "2026-10-02",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://context.ph/2026/09/30/nscr-on-track-to-partial-2027-opening/",
    "summary": "Package N-04 87.34% as of Aug 2026; Clark airport underground station 73.29%",
    "source": "Context.ph",
    "date": "2026-09-30",
    "category": "progress",
    "lines": [
     "nscr"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://businessmirror.com.ph/2026/09/30/clark-underground-station-of-nscr-is-73-29-done-dotr/",
    "summary": "Clark underground station 73.29% (DOTr); 51 commuter and 7 airport express trainsets planned",
    "source": "BusinessMirror",
    "date": "2026-09-30",
    "category": "progress",
    "lines": [
     "nscr"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.jica.go.jp/english/overseas/philippine/information/press/2026/JICA_NSCR_ThirdTrainsetTurnover.html",
    "summary": "Third trainset turned over at Malanday depot; fourth has arrived; 13 sets in first order; seven expected by Sep 2027",
    "source": "JICA Philippines",
    "date": "2026-09-25",
    "category": "progress",
    "lines": [
     "nscr"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.manilatimes.net/2026/09/23/news/marcos-lopez-inspect-metro-manila-subway-projects-first-tunnel-breakthrough/2431068",
    "title": "Marcos, Lopez inspect Metro Manila Subway Project’s first tunnel breakthrough",
    "summary": "President Marcos and Secretary Lopez inspected the tunnel boring machine breakthrough that completed the southbound tunnel between North Avenue and Quezon Avenue stations.",
    "source": "The Manila Times",
    "date": "2026-09-23",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.dzrh.com.ph/post/marcos-inspects-construction-of-metro-manila-subway-project-hails-tunnel-breakthrough",
    "title": "Marcos inspects construction of Metro Manila Subway Project, hails tunnel breakthrough",
    "summary": "A tunnel boring machine finished digging between North Avenue and Quezon Avenue stations, and President Marcos marked the breakthrough at the site.",
    "source": "DZRH",
    "date": "2026-09-23",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://bettergov.ph/news/6418",
    "title": "PBBM highlights Metro Manila Subway progress; first tunnel boring breakthrough at Quezon Ave. station",
    "summary": "The first tunnel boring machine under contract package 102 broke through at Quezon Avenue station, and the subway was put at around 60 percent overall.",
    "source": "Presidential Communications Office",
    "date": "2026-09-23",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.jica.go.jp/english/overseas/philippine/information/press/2026/JICA_MMSP_TunnelBreakthroughCP102.html",
    "summary": "Tunnel boring machine reached Quezon Avenue from North Avenue (package CP102)",
    "source": "JICA Philippines",
    "date": "2026-09-23",
    "category": "news",
    "lines": [
     "mmsp"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/1002709/north-south-commuter-railway-full-operation-timeline-revised-to-2033/story/",
    "title": "North-south Commuter Railway full operation timeline revised to 2033",
    "summary": "Malacañang said the NSCR's full operations were now expected by 2033 instead of 2032, citing budget constraints, procurement difficulties and right-of-way issues.",
    "source": "GMA News",
    "date": "2026-09-17",
    "category": "schedule",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://bettergov.ph/news/6393",
    "title": "EDC approves new timeline for North-South Commuter Railway project",
    "summary": "The Economy and Development Council approved a new NSCR timeline, with first partial operation in December 2027 and full Clark to Calamba operation in the third quarter of 2033.",
    "source": "Presidential Communications Office",
    "date": "2026-09-17",
    "category": "schedule",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://tribune.net.ph/2026/09/17/palace-nscr-full-operations-delayed-by-one-year",
    "summary": "Palace timeline: Dec 2027 Valenzuela to Malolos; Q4 2028 Malolos to Clark; Q4 2031 Clark to Solis and Alabang to Calamba; Q3 2033 full line",
    "source": "Daily Tribune",
    "date": "2026-09-17",
    "category": "schedule",
    "lines": [
     "nscr"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://philstar.com/nation/2026/09/17/2556754/marcos-breaks-ground-subways-naia-station",
    "summary": "NAIA Terminal 3 station groundbreaking; completion targeted Q3 2031; 30 eight-car trains",
    "source": "The Philippine Star",
    "date": "2026-09-17",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://mb.com.ph/2026/09/16/work-with-urgency-marcos-asks-contractors-to-finish-metro-manila-subway-on-time",
    "title": "'Work with urgency': Marcos asks contractors to finish Metro Manila Subway on time",
    "summary": "President Marcos led the groundbreaking of Contract Package 109 at NAIA Terminal 3 and said the whole subway had reached nearly 60 percent overall progress.",
    "source": "Manila Bulletin",
    "date": "2026-09-16",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.jica.go.jp/english/overseas/philippine/information/press/2026/JICA_MMSPCP109_Groundbreaking.html",
    "title": "Bringing Metro Manila Closer to the World: Subway Breaks Ground at NAIA Terminal 3",
    "summary": "JICA reports the groundbreaking for the subway's NAIA Terminal 3 station, Contract Package 109, to be built by the Taisei-DMCI joint venture.",
    "source": "JICA",
    "date": "2026-09-16",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://bettergov.ph/news/6383",
    "title": "President Marcos: Railway projects key to improving mobility, connectivity nationwide",
    "summary": "At the groundbreaking of the NAIA Terminal 3 station, the President said the subway had reached nearly 60 percent overall progress and all station-area right-of-way for contract package 109 was secured.",
    "source": "Presidential Communications Office",
    "date": "2026-09-16",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.lrta.gov.ph/lrta-villar-group-sign-moa-for-right-of-way-donation-for-lrt-1-las-pinas-station/",
    "summary": "Land donation agreement signed for the Las Piñas station site",
    "source": "LRTA",
    "date": "2026-09-14",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/nation/2026/09/13/2555896/new-nscr-trainset-arrives-philippines",
    "title": "New NSCR trainset arrives in Philippines",
    "summary": "The DOTr announced the arrival of another eight-car trainset for the NSCR, which it said is the fourth for the Malolos to Tutuban segment.",
    "source": "The Philippine Star",
    "date": "2026-09-13",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/1001958/lrta-villars-sign-moa-on-right-of-way-to-build-lrt-1-las-pi-as-station/story/",
    "summary": "LRTA commits to finish the whole extension before 2028; five Phase 1 stations operating; Las Piñas, Zapote and Niog pending",
    "source": "GMA News",
    "date": "2026-09-10",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://bworldonline.com/economy/2026/09/09/775803/lrt-1-las-pinas-construction-timeline-estimated-at-3-years/",
    "title": "LRT-1 Las Piñas construction timeline estimated at 3 years",
    "summary": "The LRTA administrator estimated that the Las Piñas station would take three years, including demolition, acquisition, design and construction, once the permit to enter is in hand.",
    "source": "BusinessWorld",
    "date": "2026-09-09",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://businessmirror.com.ph/2026/09/08/lrt-cavite-extension-project-gets-%E2%82%B11-17-b-in-proposed-2027-national-government-budget/",
    "title": "Extension gets an allocation in the proposed 2027 budget",
    "source": "BusinessMirror",
    "date": "2026-09-08",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://bettergov.ph/news/6264",
    "title": "PBBM admin eyes P197.3B rail budget for 2027 to strengthen the country’s transportation sector",
    "summary": "The proposed 2027 budget sets aside P197.3 billion for rail, including P123.84 billion for NSCR, P67.44 billion for the subway and P1.17 billion for the LRT-1 Cavite Extension.",
    "source": "Presidential Communications Office",
    "date": "2026-09-07",
    "category": "funding",
    "lines": [
     "nscr",
     "mmsp",
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/1000982/dotr-commits-to-have-12-mrt-7-stations-operational-by-q2-2027/story/",
    "summary": "DOTr commits to 12 stations operating by Q2 2027; Tala and San Jose del Monte in 2028",
    "source": "GMA News",
    "date": "2026-09-03",
    "category": "schedule",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://mb.com.ph/2026/09/03/cavite-leg-of-lrt-1-extension-to-break-ground-before-years-end-lopez-assures-solons",
    "summary": "DOTr to Congress: Phase 2 construction to start before the end of 2026",
    "source": "Manila Bulletin",
    "date": "2026-09-03",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ],
    "cited": false,
    "unchecked": true
   },
   {
    "url": "https://www.lrta.gov.ph/wp-content/uploads/2026/09/Status-of-LRT-Projects-as-of-August-2026.pdf",
    "summary": "LRT-1 Cavite Extension overall 74.74%; Phase 1 100%; Phase 2 0.00%; rolling stock 100%; depot 100%; right-of-way 96.68%; no contractor yet for Packages 2 and 3",
    "source": "LRTA: Status Report of Key Projects as of Aug 31, 2026",
    "date": "2026-08-31",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.manilatimes.net/2026/08/27/news/national/third-8-car-trainset-for-nscr-arrives/2412761",
    "title": "Third 8-car trainset for NSCR arrives",
    "summary": "The DOTr said the third eight-car trainset for the NSCR's Malolos to Tutuban segment arrived in the Philippines and would be moved to the Malanday depot after customs processing.",
    "source": "The Manila Times",
    "date": "2026-08-27",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2026/08/25/2551582/lrt-1-las-pias-line-hurdles-resolved",
    "title": "LRT-1 Las Piñas line hurdles resolved",
    "summary": "The LRTA said pre-construction work for Phase 2 moved forward in July after the Las Piñas station location was settled and financial aid was paid to informal settlers.",
    "source": "The Philippine Star",
    "date": "2026-08-25",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://stockanalysis.com/quote/pse/SMC/transcripts/686853-q2-2026/",
    "summary": "San Miguel: MRT-7 overall completion 84.42%, civil works and site development ongoing (Q2 2026 earnings call, Aug 17, 2026)",
    "source": "San Miguel Corporation earnings call transcript (StockAnalysis)",
    "date": "2026-08-17",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/997723/dotr-secures-villar-group-s-land-donation-for-lrt-1-cavite-extension/story/",
    "title": "DOTr secures Villar Group's land donation for LRT-1 Cavite extension",
    "summary": "The transport department said it reached an agreement with the Villar Group on three non-negotiable terms for donating land needed for the Las Piñas alignment.",
    "source": "GMA News",
    "date": "2026-08-07",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://mb.com.ph/2026/08/07/construction-on-lrt-1-extension-set-for-early-2027-after-villar-land-deal",
    "title": "Construction on LRT-1 extension set for early 2027 after Villar land deal",
    "summary": "The acting transport secretary said construction of the extension to Cavite is expected to begin early next year after the Villar family agreed to the terms for donating land.",
    "source": "Manila Bulletin",
    "date": "2026-08-07",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://gulfnews.com/business/energy/manila-mrt-7-nears-finish-line-as-government-approves-changes-35-minute-commute-in-sight-instead-of-3-hrs-1.500630676",
    "summary": "MRT-7 86.5% complete as of March 2026; 12 stations in Q2 2027; last two by 2028",
    "source": "Gulf News",
    "date": "2026-08-04",
    "category": "news",
    "lines": [
     "mrt7"
    ],
    "cited": false,
    "unchecked": true
   },
   {
    "url": "https://mb.com.ph/2026/07/30/after-years-of-delays-common-station-gets-new-partial-2028-opening-target",
    "summary": "Common station partial operations targeted for Q1 2028; full completion 2030",
    "source": "Manila Bulletin",
    "date": "2026-07-30",
    "category": "news",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://bworldonline.com/economy/2026/07/28/766521/nscr-mrt-7-on-track-to-start-some-operations-by-2027-dotr/",
    "summary": "DOTr: MRT-7 is 89% complete",
    "source": "BusinessWorld",
    "date": "2026-07-28",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://tribune.net.ph/2026/07/28/mrt-7-sacred-heart-station",
    "summary": "Sacred Heart station still under construction on Jul 28, 2026 (photo report)",
    "source": "Daily Tribune",
    "date": "2026-07-28",
    "category": "news",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/nation/2026/07/27/2545122/12-mrt-7-stations-set-open-next-year-vows-marcos",
    "title": "12 MRT-7 stations set to open next year, vows Marcos",
    "summary": "In his State of the Nation Address, President Marcos said 12 stations of MRT-7 would open next year.",
    "source": "The Philippine Star",
    "date": "2026-07-27",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2026/07/27/news/national/metro-subway-demo-run-set-for-2028-dotr/2391680",
    "summary": "About 60% overall project progress, 32% construction progress; Valenzuela to Quirino Highway and North Avenue to Tandang Sora tunnels complete; demo run by 2028",
    "source": "The Manila Times",
    "date": "2026-07-27",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/nation/2026/07/27/2544983/metro-manila-subway-construction-60-percent-complete-dotr",
    "summary": "\"Around 60 percent complete\" (DOTr); Tandang Sora station under construction",
    "source": "The Philippine Star",
    "date": "2026-07-27",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://bworldonline.com/corporate/2026/07/24/765612/dotr-says-lrt-1-cavite-extension-cleared-key-right-of-way-hurdle/",
    "title": "DoTr says LRT-1 Cavite extension cleared key right-of-way hurdle",
    "summary": "The acting transport secretary said a key right-of-way issue on the Cavite extension alignment had been resolved, after the Ombudsman ordered a probe into claims the Villar siblings were blocking the project.",
    "source": "BusinessWorld",
    "date": "2026-07-24",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/995885/villars-willing-to-donate-land-for-lrt-1-cavite-extension-says-dotr/story/",
    "title": "Villars willing to donate land for LRT-1 Cavite extension, says DOTr",
    "summary": "The transport secretary said the Villar family wants to donate the land needed to settle right-of-way issues on the Las Piñas alignment of the extension.",
    "source": "GMA News",
    "date": "2026-07-23",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.dzrh.com.ph/post/12-mrt-7-stations-set-to-open-by-q2-in-2027-dotr",
    "summary": "12 of 14 stations by Q2 2027; Tala and San Jose del Monte delayed to 2028 by right-of-way issues",
    "source": "DZRH",
    "date": "2026-07-23",
    "category": "schedule",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.manilatimes.net/2026/07/21/photos/new-train/2388606",
    "title": "NEW TRAIN",
    "summary": "A Manila Times photo report showed MRT-7 trains on a test run along Commonwealth Avenue. It said the line was over 83 percent complete, with the first 12 stations due to open by the second quarter of 2027.",
    "source": "The Manila Times",
    "date": "2026-07-21",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://businessmirror.com.ph/2026/07/15/ca-stops-order-for-dotr-%E2%82%B14-5-b-deposit-for-land-in-mrt-7-depot/",
    "title": "Court of Appeals stops an order for DOTr to deposit payment for MRT-7 depot land",
    "source": "BusinessMirror",
    "date": "2026-07-15",
    "category": "news",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.lrta.gov.ph/wp-content/uploads/2026/08/Status-of-LRT-Projects-as-of-31-July-2026.pdf",
    "title": "LRTA status of LRT projects as of July 31, 2026 (PDF)",
    "source": "Light Rail Transit Authority",
    "date": "2026-07",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://businessmirror.com.ph/2026/06/29/right-of-way-woes-beset-lrt-1-extension-project/",
    "title": "Right-of-way problems beset the extension",
    "source": "BusinessMirror",
    "date": "2026-06-29",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://mb.com.ph/2026/06/25/marcos-orders-swift-resolution-of-lrt-1-cavite-extension-right-of-way-issues",
    "title": "Marcos orders swift resolution of LRT-1 Cavite Extension right-of-way issues",
    "summary": "President Marcos ordered the transport department to immediately resolve the right-of-way issues delaying the Cavite extension, including those at the planned Las Piñas Station.",
    "source": "Manila Bulletin",
    "date": "2026-06-25",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://businessmirror.com.ph/2026/06/24/lawmaker-backs-dotr-call-for-villar-group-to-act-on-rowua-for-lrt-1-extension-project/",
    "title": "Lawmaker backs DOTr call for the Villar Group to act on right of way",
    "source": "BusinessMirror",
    "date": "2026-06-24",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/991773/mark-villar-camille-villar-lrt-cavite-extension/story/",
    "title": "Villar siblings deny hand in LRT-1 Cavite extension",
    "summary": "Mark and Camille Villar denied allegations that they intervened in the alignment of the LRT-1 Cavite extension.",
    "source": "GMA News",
    "date": "2026-06-17",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/989629/mrt-7-will-still-have-14-stations-dotr-says-amid-reports-only-13-stations-will-push-through/story/",
    "title": "MRT-7 will still have 14 stations, DOTr says, amid reports only 13 stations will push through",
    "summary": "The transport department said MRT-7 will still have 14 stations and that the San Jose del Monte station has not been dropped, after reports said only 13 would be built.",
    "source": "GMA News",
    "date": "2026-05-31",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://tribune.net.ph/2026/05/31/dotr-debunks-sjdm-station-removal-from-mrt-7-says-full-route-to-be-finished-in-2028",
    "summary": "About 87% for the first 12 stations and around 95% for seven of them, counting from Tandang Sora (DOTr chief); all 14 stations kept; Tala and San Jose del Monte in 2028",
    "source": "Daily Tribune",
    "date": "2026-05-31",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.manilatimes.net/2026/05/27/regions/adb-eyes-north-south-rail-as-ph-banner-project/2351759",
    "summary": "Malolos to Clark construction 70.06%; contractors by section; October 2028 partial opening",
    "source": "The Manila Times",
    "date": "2026-05-27",
    "category": "progress",
    "lines": [
     "nscr"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.manilatimes.net/2026/05/22/regions/dotr-fast-tracks-nscr-angeles-station-project/2349173",
    "title": "DOTr fast-tracks NSCR Angeles Station project",
    "summary": "Transportation Secretary Giovanni Lopez said right-of-way acquisition for the NSCR alignment in Angeles City was 90 percent complete and that the contractor was asked to finish by 2028.",
    "source": "The Manila Times",
    "date": "2026-05-22",
    "category": "news",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://bworldonline.com/economy/2026/05/11/748900/approval-of-changes-to-mrt-7-seen-keeping-operations-timeline-on-track/",
    "title": "Approval of changes to MRT-7 seen keeping operations timeline on track",
    "summary": "The PPP Center said MRT-7 stayed on schedule to open next year after the Economy and Development Council approved changes to the project terms. It put the line at 86.5% complete.",
    "source": "BusinessWorld",
    "date": "2026-05-11",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://mb.com.ph/2026/05/05/marcos-approves-mrt-7-refinements-patrol-craft-project-adjustment",
    "title": "Marcos approves MRT-7 refinements, patrol craft project adjustment",
    "summary": "The Economy and Development Council, chaired by President Marcos, approved changes to how the MRT-7 project is carried out, to deal with construction problems and help get the line finished.",
    "source": "Manila Bulletin",
    "date": "2026-05-05",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://tribune.net.ph/amp/story/2026/04/28/mrt7-train-2",
    "summary": "Train test run on Commonwealth Avenue on Apr 27, 2026",
    "source": "Daily Tribune",
    "date": "2026-04-28",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/584590/lrmc-set-to-take-over-common-station-project",
    "summary": "Common Station 67.98% complete as of February 2026; MRT-7 85.44% as of February 2026",
    "source": "Philippine Daily Inquirer",
    "date": "2026-04-11",
    "category": "news",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/business/2026/04/06/2518877/dmci-bags-p16-billion-contract-build-naia-subway-line",
    "summary": "NAIA spur contract (CP109) awarded to Taisei-DMCI; CP108 the only package not yet awarded",
    "source": "The Philippine Star",
    "date": "2026-04-06",
    "category": "news",
    "lines": [
     "mmsp"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://mb.com.ph/2026/03/27/japan-extends-loan-for-phs-metro-manila-subway-project",
    "title": "Japan extends loan for PH's Metro Manila Subway Project",
    "summary": "The Philippines and Japan exchanged notes for the fourth tranche of the subway loan, worth 220 billion yen or P84.81 billion.",
    "source": "Manila Bulletin",
    "date": "2026-03-27",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://manilastandard.net/business/314720895/philippines-secures-220-billion-yen-loan-for-metro-manila-subway.html",
    "title": "Philippines secures 220-billion-yen loan for Metro Manila Subway",
    "summary": "The Philippines and JICA signed loan agreements that include 220 billion yen for the fourth tranche of Metro Manila Subway Project Phase 1, the Department of Finance said.",
    "source": "Manila Standard",
    "date": "2026-03-27",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.jica.go.jp/english/overseas/philippine/information/press/2025/LAMMSPCMH.html",
    "title": "JICA Provides Additional Financing for Metro Manila Subway, Supports Central Mindanao Highway Project",
    "summary": "JICA and the Department of Finance signed a JPY 220 billion loan agreement for the fourth tranche of financing for the Metro Manila Subway Phase 1.",
    "source": "JICA",
    "date": "2026-03-27",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.sunstar.com.ph/manila/metro-manila-subway-construction-on-track",
    "summary": "Demo run Q1 2028; full operations 2031; 30 train sets",
    "source": "Philippine News Agency via SunStar",
    "date": "2026-03-27",
    "category": "schedule",
    "lines": [
     "mmsp"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://tribune.net.ph/2026/03/07/beyond-the-pnr-tracks-long-wait-for-tomorrows-railway",
    "summary": "4 of 19 South Commuter station sites cleared as of Dec 2025 (EDSA, Cabuyao, Santa Rosa, Banlic depot); package S-03B details",
    "source": "Daily Tribune",
    "date": "2026-03-07",
    "category": "schedule",
    "lines": [
     "nscr"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/business/2026/03/06/2512268/mrt-7-pins-location-bus-terminal-link",
    "summary": "San Miguel has completed 82.1% of MRT-7; rolling stock 89.91%, civil works 80.84%",
    "source": "The Philippine Star",
    "date": "2026-03-06",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.manilatimes.net/2026/02/26/business/top-business/lrtline-1-cavite-extension-right-of-way-almost-complete/2285094",
    "title": "LRT Line-1 Cavite Extension right-of-way almost complete",
    "summary": "The LRTA aims to finish acquiring right of way for the final segments by late 2026 or early 2027. Its administrator said package 3 was fully acquired while the Las Piñas Station in package 2 was delayed by a flyover.",
    "source": "The Manila Times",
    "date": "2026-02-26",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2026/02/26/2510526/turnover-lrt-cavite-right-way-seen-year",
    "title": "Turnover of LRT-Cavite right-of-way seen this year",
    "summary": "The LRTA said right-of-way acquisition was complete for the third section to Bacoor but less than 70 percent done for the second, and construction may resume next year if plans hold.",
    "source": "The Philippine Star",
    "date": "2026-02-26",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://newswav.com/article/lrt-line-1-cavite-extension-right-of-way-almost-complete-A2602_rvWszr",
    "summary": "Right-of-way: Package 3 (Niog) 100% acquired; Package 2 (Las Piñas, Zapote) under 70%",
    "source": "The Manila Times via Newswav",
    "date": "2026-02-26",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/nation/2026/02/20/2509170/dotr-eyes-mrt-7-partial-operations",
    "title": "DOTr eyes MRT-7 partial operations",
    "summary": "The transport department said it was looking at a partial launch of six MRT-7 stations, from Sacred Heart in Caloocan to Tandang Sora in Quezon City.",
    "source": "The Philippine Star",
    "date": "2026-02-20",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2026/02/20/2509104/lrt-1-sees-daily-ridership-hit-450k",
    "title": "LRT-1 sees daily ridership to hit 450k",
    "summary": "LRMC's president said LRT-1 was carrying 440,000 passengers a day after gaining riders from the 2024 southern extension, and expected to return to its pre-pandemic level of 450,000 this year.",
    "source": "The Philippine Star",
    "date": "2026-02-20",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2026/02/14/2507894/metro-manila-subway-project-moving-quickly-president-marcos",
    "summary": "Kalayaan and BGC groundbreaking; Shaw Boulevard excavation 40.77%; Ortigas demolition 88.15%",
    "source": "The Philippine Star",
    "date": "2026-02-14",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/976424/marcos-sees-faster-timeline-for-metro-manila-subway-project/story/",
    "title": "Marcos sees faster timeline for Metro Manila subway project",
    "summary": "President Marcos inspected Shaw Boulevard Station and led the groundbreaking of the Kalayaan Avenue and BGC stations in Taguig.",
    "source": "GMA News",
    "date": "2026-02-13",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://businessmirror.com.ph/2026/02/13/japan-funded-metro-manila-subway-moves-ahead-of-sked-54-complete/",
    "title": "Subway reported 54% complete",
    "source": "BusinessMirror",
    "date": "2026-02-13",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://bworldonline.com/economy/2026/02/02/728058/clark-nscr-mabalacat-depot-progress-allows-fast-tracking-of-extension-dotr/",
    "title": "Clark NSCR, Mabalacat depot progress allows fast-tracking of extension — DoTr",
    "summary": "The DOTr said the first main support beam was installed for the NSCR's Clark segment and rail welding started at the Mabalacat depot, allowing the extension project to be fast-tracked.",
    "source": "BusinessWorld",
    "date": "2026-02-02",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://tribune.net.ph/2026/02/02/nscr-extension-advances-as-girders-rise-rail-welding-begins",
    "summary": "First girder installed under package N-04; first rail welding at Mabalacat depot",
    "source": "Daily Tribune",
    "date": "2026-02-02",
    "category": "progress",
    "lines": [
     "nscr"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/nation/2026/01/25/2503357/mrt-7-pnr-commuter-project-may-open-2027",
    "title": "MRT-7, PNR commuter project may open in 2027",
    "summary": "Acting Transportation Secretary Giovanni Lopez said MRT-7 and the Valenzuela to Malolos segment of the NSCR could open by 2027, and that right-of-way issues slowing the last part would be resolved by the second quarter of 2026.",
    "source": "The Philippine Star",
    "date": "2026-01-25",
    "category": "progress",
    "lines": [
     "nscr",
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/973995/dotr-12-mrt-7-stations-fully-operational-by-q2-2027/story/",
    "title": "DOTr: 12 MRT-7 stations fully operational by Q2 2027",
    "summary": "Acting Transport Secretary Giovanni Lopez said 12 MRT-7 stations, from Sacred Heart in Caloocan to North Avenue, were targeted to open for daily service by the second quarter of 2027.",
    "source": "GMA News",
    "date": "2026-01-24",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/974000/dotr-eyes-metro-manila-subway-demo-run-in-q1-2028/story/",
    "summary": "Demo run targeted Q1 2028, East Valenzuela to Quirino Highway; full operations 2032 or Q4 2031",
    "source": "GMA Integrated News",
    "date": "2026-01-24",
    "category": "schedule",
    "lines": [
     "mmsp"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://mb.com.ph/2026/01/09/metro-manila-subway-near-full-row-completion-as-2026-begins",
    "title": "Metro Manila subway near full ROW completion as 2026 begins",
    "summary": "The DOTr said it had acquired 90.76 percent of the subway's right-of-way as of December 2025, up from 51 percent in February of the same year.",
    "source": "Manila Bulletin",
    "date": "2026-01-09",
    "category": "news",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://newsinfo.inquirer.net/2310735/metro-subway-project-marks-first-tunnel-boring-breakthrough",
    "title": "First tunnel boring breakthrough",
    "source": "Philippine Daily Inquirer",
    "date": "2026",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1269024",
    "title": "Right-of-way acquisition targeted to reach 100% by June",
    "source": "Philippine News Agency",
    "date": "2026",
    "category": "schedule",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/business/2025/12/26/2496732/global-rail-giants-smc-vie-nscr-deal",
    "title": "Global rail giants, SMC to vie for NSCR deal",
    "summary": "Philstar reported that large foreign rail operators, including Tokyo Metro and East Japan Railway, and local firms such as San Miguel Corp. showed interest in the P229-billion concession to operate and maintain the NSCR.",
    "source": "The Philippine Star",
    "date": "2025-12-26",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://bworldonline.com/economy/2025/11/25/714576/subway-ruled-out-for-operations-by-2028-but-limited-tests-likely/",
    "title": "Subway ruled out for operations by 2028 but limited tests likely",
    "summary": "The DOTr told a House hearing that the subway will not carry paying passengers by 2028, though parts of the line could be tested before the administration ends.",
    "source": "BusinessWorld",
    "date": "2025-11-25",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2025/11/21/2488884/taguig-subway-deal-awarded-dmci-partner",
    "summary": "Package CP105 (Kalayaan Avenue and BGC stations) awarded to Nishimatsu-DMCI",
    "source": "The Philippine Star",
    "date": "2025-11-21",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.bworldonline.com/corporate/2025/11/17/712465/lrmc-in-talks-with-dotr-for-concession-fix/",
    "title": "LRMC in talks with DoTr for concession fix",
    "summary": "LRMC said it was in talks with the transport department to rebalance its concession agreement, possibly by extending the concession period, while working to complete Cavite Extension Phases 2 and 3.",
    "source": "BusinessWorld",
    "date": "2025-11-17",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://manilastandard.net/business/transport-tourism/314668808/lrt-1-cavite-extension-project-faces-delay-on-funding-woes.html",
    "title": "LRT-1 Cavite Extension project faces delay on funding woes",
    "summary": "LRMC's president said Phases 2 and 3 could be delayed because the company is waiting for the government to pay claims and adjust the concession agreement.",
    "source": "Manila Standard",
    "date": "2025-11-15",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/963633/chavit-singson-dotr-metro-manila-subway-project/story/",
    "title": "Chavit Singson, family turn over part of Metrowalk property to DOTr for subway project",
    "summary": "Chavit Singson and his family turned over part of their Metrowalk property in Pasig to the DOTr for the subway. The DOTr said it had acquired 82% of the right-of-way.",
    "source": "GMA News",
    "date": "2025-10-24",
    "category": "news",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2025/10/24/news/national/demolition-starts-for-manila-subways-ortigas-station/2206637",
    "title": "Demolition starts for Manila subway's Ortigas Station",
    "summary": "The DOTr began demolishing the Metrowalk property in Pasig to make way for the Ortigas Station. Lopez said 82 percent of the right-of-way was acquired.",
    "source": "The Manila Times",
    "date": "2025-10-24",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2025/10/24/2482005/first-balfour-leighton-asia-start-crucial-part-philippines-largest-railway-project",
    "summary": "Diaphragm wall works started for the underground FTI station",
    "source": "The Philippine Star",
    "date": "2025-10-24",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://mb.com.ph/2025/10/22/dotr-opens-bidding-for-229-billion-nscr-operations-maintenance",
    "title": "DOTr opens bidding for ₱229-billion NSCR operations, maintenance",
    "summary": "The DOTr opened bidding for the ₱229-billion contract to operate and maintain the NSCR under a public-private partnership, with bid submissions tentatively due on May 29, 2026.",
    "source": "Manila Bulletin",
    "date": "2025-10-22",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://mb.com.ph/2025/10/08/dotr-fast-tracks-housing-for-families-displaced-by-nscr-project",
    "title": "DOTr fast-tracks housing for families displaced by NSCR project",
    "summary": "The DOTr ordered faster construction of housing for families displaced by the NSCR, and Manila Bulletin reported the railway's construction progress as of July.",
    "source": "Manila Bulletin",
    "date": "2025-10-08",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://tribune.net.ph/2025/10/08/metro-manila-subway-pnr-to-face-4-year-delay-amid-funding-cuts-insertions",
    "title": "Metro Manila Subway, PNR to face 4-year delay amid funding cuts, ‘insertions'",
    "summary": "A minority lawmaker said funding cuts would delay the subway by four years, from 2028 to 2032. Acting Secretary Lopez said the project is targeted for completion by 2032.",
    "source": "Daily Tribune",
    "date": "2025-10-08",
    "category": "schedule",
    "lines": [
     "mmsp",
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/961542/dotr-launches-third-metro-manila-subway-project-tunnel-boring-machine/story/",
    "title": "DOTr launches third Metro Manila Subway Project tunnel boring machine",
    "summary": "The DOTr launched another tunnel boring machine at Camp Aguinaldo Station.",
    "source": "GMA News",
    "date": "2025-10-07",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://manilastandard.net/business/314652372/dotr-deploys-new-tunnel-boring-machine.html",
    "title": "DOTr deploys new tunnel boring machine",
    "summary": "A third tunnel boring machine was deployed at Camp Aguinaldo Station. Lopez said it should reach Anonas Station in six months.",
    "source": "Manila Standard",
    "date": "2025-10-07",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://businessmirror.com.ph/2025/10/07/dotr-deploys-third-tunnel-boring-machine/",
    "title": "Third tunnel boring machine deployed",
    "source": "BusinessMirror",
    "date": "2025-10-07",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/business/2025/09/08/2471138/dmci-wins-deal-link-subway-southern-ncr",
    "title": "DMCI wins deal to link subway to southern NCR",
    "summary": "DMCI said it won contract package 105 for the Kalayaan and Bonifacio Global City stations. The article puts overall progress at 51.17 percent as of July.",
    "source": "The Philippine Star",
    "date": "2025-09-08",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2025/09/04/business/top-business/dotr-to-award-final-contracts-for-p4885-billion-manila-subway-this-year/2178484",
    "title": "DOTr to award final contracts for P488.5-billion Manila subway this year",
    "summary": "The DOTr aimed to award the last three subway contracts, packages 105, 108 and 109, before the end of the year.",
    "source": "The Manila Times",
    "date": "2025-09-04",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/957840/construction-on-metro-manila-subway-project-s-ortigas-station-finally-starts/story/",
    "title": "Construction of Metro Manila Subway Project's Ortigas Station finally starts",
    "summary": "Construction of the Ortigas Station started in Pasig City. The DOTr said it should have started in October 2023 but was held up by a right-of-way issue.",
    "source": "GMA News",
    "date": "2025-09-03",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/957882/dotr-95-of-subway-s-right-of-way-resolved-by-end-of-2025/story/",
    "title": "DOTr: 95% of Subway’s right-of-way resolved by end of 2025",
    "summary": "Acting Transportation Secretary Giovanni Lopez said 75% of the subway's right-of-way was secured and the DOTr aimed for at least 95% by the end of 2025.",
    "source": "GMA News",
    "date": "2025-09-03",
    "category": "news",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://tribune.net.ph/2025/08/25/final-mrt-7-stops-set",
    "summary": "DOTr: civil works for Tala and San Jose del Monte stations to start in 2026 and finish by Q4 2028",
    "source": "Daily Tribune",
    "date": "2025-08-26",
    "category": "news",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://bworldonline.com/economy/2025/08/25/693678/work-on-final-stations-of-mrt-7-to-start-next-year/",
    "title": "Work on final stations of MRT-7 to start next year",
    "summary": "The transport department said civil works for the last two MRT-7 stations, Tala and San Jose del Monte, would start in 2026 and finish in the fourth quarter of 2028.",
    "source": "BusinessWorld",
    "date": "2025-08-25",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.railwaygazette.com/suburban-and-commuter-rail/north-south-commuter-railway-operating-concession-plan-approved/69352.article",
    "title": "North-South Commuter Railway operating concession plan approved",
    "summary": "Railway Gazette reported the approval of plans to award a public-private partnership contract to operate and maintain the 147 km North-South Commuter Railway, and described its planned commuter and limited express services.",
    "source": "Railway Gazette International",
    "date": "2025-08-07",
    "category": "planning",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2025/08/05/2463116/4-5-subway-row-issues-solved-dotr",
    "title": "4 of 5 subway ROW issues solved – DOTr",
    "summary": "Dizon said four of the five major right-of-way issues were resolved, leaving only the Ortigas property where Payanig sa Pasig used to stand.",
    "source": "The Philippine Star",
    "date": "2025-08-05",
    "category": "news",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2025/07/31/news/national/vico-dotr-chief-inspect-subway-site-in-pasig/2159109",
    "title": "Vico, DOTr chief inspect subway site in Pasig",
    "summary": "Pasig Mayor Vico Sotto and Dizon inspected the Ortigas Station site, the last part of the subway alignment still facing a land acquisition problem.",
    "source": "The Manila Times",
    "date": "2025-07-31",
    "category": "news",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://bworldonline.com/the-nation/2025/07/30/688590/metro-manila-subway-partial-operations-remain-uncertain/",
    "title": "Metro Manila Subway partial operations remain uncertain",
    "summary": "The DOTr said it was pushing for partial operations by 2028 but the target was uncertain. The whole line is targeted for 2032.",
    "source": "BusinessWorld",
    "date": "2025-07-30",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://tribune.net.ph/2025/07/30/dizon-subway-partly-ready-2028",
    "title": "Dizon: Subway partly ready 2028",
    "summary": "Dizon said the whole subway will not be operating within President Marcos' term and targeted 2032, but the DOTr committed to finish at least three stations by 2028.",
    "source": "Daily Tribune",
    "date": "2025-07-30",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://tribune.net.ph/2025/07/23/mrt-7-nears-completion-with-83-progress-eyes-2025-test-runs",
    "title": "MRT-7 nears completion with 83% progress, eyes 2025 test runs",
    "summary": "The Daily Tribune reported MRT-7 at 83.08% complete, with trial runs expected by the end of 2025 and full operations targeted for 2026.",
    "source": "Daily Tribune",
    "date": "2025-07-23",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/953396/dotr-calls-out-mrt-7-skyway-over-issues-amid-floods/story/",
    "title": "DOTr calls out MRT-7, Skyway over issues amid floods",
    "summary": "Transport Secretary Vince Dizon said he told MRT-7 contractors to clear whatever was blocking the drains along Commonwealth Avenue, after the line's construction was blamed for flooding there.",
    "source": "GMA News",
    "date": "2025-07-22",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/952749/marcos-oks-privatization-of-north-south-commuter-railway-ops/story/",
    "title": "Marcos OKs privatization of North-South Commuter Railway ops",
    "summary": "The Economic Development Council chaired by President Marcos approved putting the operations and maintenance of the NSCR under a public-private partnership, a contract estimated at P229.32 billion.",
    "source": "GMA News",
    "date": "2025-07-16",
    "category": "planning",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://businessmirror.com.ph/2025/07/16/economy-and-development-council-approves-om-project-of-north-south-rail/",
    "title": "Economy and Development Council approves the NSCR operations and maintenance project",
    "source": "BusinessMirror",
    "date": "2025-07-16",
    "category": "planning",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/949629/dizon-3-out-of-5-major-row-issues-hounding-subway-project-addressed/story/",
    "title": "Dizon: 3 out of 5 major ROW issues hounding Subway project addressed",
    "summary": "Dizon said three of the five major right-of-way problems delaying the subway had been addressed since he took over the DOTr in February.",
    "source": "GMA News",
    "date": "2025-06-17",
    "category": "news",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2025/06/17/2451042/one-more-station-added-lrt-1-cavite-extension",
    "title": "One more station added to LRT-1 Cavite Extension",
    "summary": "The transport secretary announced an added station at Talaba in Bacoor, between Zapote and Niog, costing P3 billion that the department will fund from its own budget.",
    "source": "The Philippine Star",
    "date": "2025-06-17",
    "category": "planning",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.topgear.com.ph/news/motoring-news/mrt-7-to-open-by-2027-a6888-20250613",
    "summary": "Batasan station almost complete at a DOTr inspection; gates, ticket counters and platforms ready",
    "source": "Top Gear Philippines",
    "date": "2025-06-13",
    "category": "news",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/business/2025/06/09/2449071/dotr-seeks-review-right-way-rules",
    "title": "DOTr seeks review of right-of-way rules",
    "summary": "The DOTr asked the Department of Justice to review a legal opinion that could block right-of-way payments for the NSCR and the subway, and reported NSCR progress of 29.23 percent as of May.",
    "source": "The Philippine Star",
    "date": "2025-06-09",
    "category": "progress",
    "lines": [
     "nscr",
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2025/06/05/2448451/mrt-7-common-station-set-be-operational-2027-says-dotr",
    "title": "MRT-7, common station set to be operational by 2027, says DOTR",
    "summary": "Transport Secretary Vince Dizon said he was confident MRT-7 and the common station would be finished and running sometime in 2027.",
    "source": "The Philippine Star",
    "date": "2025-06-05",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2025/05/27/2445980/two-subway-stations-done-within-marcos-term-dotr",
    "title": "Two subway stations done within Marcos’ term – DOTr",
    "summary": "The DOTr aims to finish at least two subway stations before President Marcos' term ends in 2028. Dizon moved the completion of the whole subway from 2029 to 2032 because of right-of-way delays.",
    "source": "The Philippine Star",
    "date": "2025-05-27",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/unified-grand-central-common-station-dotr-target-2027/",
    "title": "DOTr eyes finishing the Unified Grand Central Station by 2027",
    "summary": "Transport Secretary Vince Dizon told a Senate hearing the department hoped to finish the common station by 2027. He said the station matters because MRT7 will end there.",
    "source": "Rappler",
    "date": "2025-05-27",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/945106/officials-break-ground-for-metro-manila-subway-s-bulk-supply-substation-1/story/",
    "title": "Officials break ground for Metro Manila Subway's Bulk Supply Substation 1",
    "summary": "Officials broke ground in Valenzuela City for the substation that will supply power to the subway.",
    "source": "GMA News",
    "date": "2025-05-06",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2025/04/23/2437598/korean-rail-operator-tapped-prepare-mrt-7-operations",
    "title": "Korean rail operator tapped to prepare MRT-7 operations",
    "summary": "San Miguel signed an operations and maintenance services agreement with Korea Railroad Corp. to prepare MRT-7 for an opening then planned for 2026.",
    "source": "The Philippine Star",
    "date": "2025-04-23",
    "category": "funding",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/943569/mrt7-trains-running-by-2025-full-ops-by-2026-smc/story/",
    "title": "MRT7 trains running by 2025, full ops by 2026 —SMC",
    "summary": "San Miguel said MRT7 trains should be running and tested by the end of 2025, with full operations in 2026, after it signed an operations and maintenance deal with Korea Railroad Corporation.",
    "source": "GMA News",
    "date": "2025-04-22",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/942931/adb-oks-1-45-b-final-tranche-for-malolos-clark-railway-project/story/",
    "title": "ADB OKs $1.45-B final tranche for Malolos-Clark Railway Project",
    "summary": "The Asian Development Bank approved $1.45 billion as the second and final tranche of its financing for the Malolos-Clark Railway Project.",
    "source": "GMA News",
    "date": "2025-04-16",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://bworldonline.com/economy/2025/04/10/665363/up-to-four-year-delay-seen-for-north-south-rail-project/",
    "title": "Up to four-year delay seen for North-South rail project",
    "summary": "Transportation Secretary Vivencio Dizon said full NSCR operations would likely be delayed by four years from the 2027 target, while the Manila to Clark segment was a little over 50% complete.",
    "source": "BusinessWorld",
    "date": "2025-04-10",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://bworldonline.com/economy/2025/04/02/663534/san-jose-del-monte-city-govt-approves-new-site-of-mrt-stop/",
    "title": "San Jose del Monte city gov’t approves new site of MRT stop",
    "summary": "The transport department said the San Jose del Monte city government agreed in March 2025 to the new site of the city's MRT-7 station, near the boundary with north Caloocan.",
    "source": "BusinessWorld",
    "date": "2025-04-02",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2025/03/29/2431792/acciona-begins-works-south-commuter-railway-project",
    "title": "Acciona begins works on South Commuter Railway Project",
    "summary": "Acciona and its partner DMCI started permanent works on South Commuter Railway Contract Package 02, a 7.9-kilometer viaduct from Blumentritt to Sta. Ana in Manila with three stations.",
    "source": "The Philippine Star",
    "date": "2025-03-29",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.rappler.com/business/infrastructure/vince-dizon-expects-metro-manila-subway-open-2032/",
    "title": "Dizon expects partial operations of Metro Manila Subway by 2032",
    "summary": "Transportation Secretary Vince Dizon said partial operations of the subway might come by 2032 because of right-of-way problems. The first three stations were originally due in 2022.",
    "source": "Rappler",
    "date": "2025-03-20",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.bworldonline.com/economy/2025/01/22/648398/lrt-1-cavite-extension-phase-2-alignment-seen-finalized-by-q1/",
    "title": "LRT-1 Cavite extension phase 2 alignment seen finalized by Q1",
    "summary": "A transport undersecretary said the department hoped to finalize the realignment of Phase 2, which covers Las Piñas and Zapote stations, around February or March.",
    "source": "BusinessWorld",
    "date": "2025-01-22",
    "category": "planning",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://manilastandard.net/business/314548060/new-tunnel-boring-machine-for-subway-project-launched.html",
    "title": "New tunnel boring machine for subway project launched",
    "summary": "The DOTr and Japan launched a tunnel boring machine for Contract Package 103 of the subway.",
    "source": "Manila Standard",
    "date": "2025-01-17",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/933112/awarding-of-remaining-contracts-for-metro-manila-subway-eyed-mid-2025/story/",
    "title": "Awarding of remaining contracts for Metro Manila Subway eyed mid-2025",
    "summary": "DOTr Undersecretary Jeremy Regino said the remaining contracts should be awarded by mid-2025 and that overall progress, counting procurement, design and construction, was more than 50%.",
    "source": "GMA News",
    "date": "2025-01-16",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2025/01/08/2412597/government-redesign-lrt-1-cavite-line",
    "title": "Government to redesign LRT-1 Cavite line",
    "summary": "The transport secretary said the Cavite extension must be redesigned because the public works department built a flyover where the railway was supposed to run, so commuters may have to wait longer.",
    "source": "The Philippine Star",
    "date": "2025-01-08",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2025/01/01/2411032/mrt-7-gears-engineering-check",
    "title": "MRT-7 gears up for engineering check",
    "summary": "The transport department asked engineering firms to apply for a job reviewing the many design changes made to MRT-7. It set a budget of up to P573.65 million for the 29-month contract.",
    "source": "The Philippine Star",
    "date": "2025-01-01",
    "category": "funding",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://newsinfo.inquirer.net/2022947/lrt-1-cavite-extension-phase-2-right-of-way-issue-nearing-resolution",
    "title": "Phase 2 right-of-way issue said to be nearing resolution",
    "source": "Philippine Daily Inquirer",
    "date": "2025",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://lrmc.ph/2024/11/16/lrt-1-cavite-extension-phase-1-ready-to-serve-passengers/",
    "title": "LRT-1 Cavite Extension Phase 1 ready to serve passengers",
    "summary": "LRMC announced the start of commercial operations for Phase 1 of the Cavite extension, a day after President Marcos led the inauguration at Dr. Santos Station.",
    "source": "Light Rail Manila Corporation",
    "date": "2024-11-16",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2024/11/16/2400603/president-marcos-inaugurates-lrt-1-extension-5-new-stations-start-operations",
    "title": "President Marcos inaugurates LRT-1 extension; 5 new stations start operations",
    "summary": "Five new LRT-1 stations began operations after President Marcos inaugurated Phase 1 of the Cavite extension in Parañaque.",
    "source": "The Philippine Star",
    "date": "2024-11-16",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/927160/marcos-lrt1-cavite-extension/story/",
    "title": "Marcos rides train at LRT1 Cavite extension launch",
    "summary": "President Marcos joined the inaugural ride at the launch of partial operations of the LRT-1 Cavite Extension Phase 1.",
    "source": "GMA News",
    "date": "2024-11-15",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.jica.go.jp/english/overseas/philippine/information/press/2024/1555457_53492.html",
    "title": "LRT-1 Cavite Extension Phase 1 to begin commercial operation",
    "summary": "JICA said Phase 1 would start operations on November 16, 2024 after its inauguration on November 15, letting passengers ride from Quezon City to Dr. Santos in Parañaque.",
    "source": "JICA",
    "date": "2024-11-15",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://tribune.net.ph/2024/11/10/mrt-7-construction",
    "title": "MRT-7 construction on a Sunday",
    "summary": "A Daily Tribune photo report showed workers at the MRT-7 site in Quezon City and gave overall construction progress as 71.32 percent.",
    "source": "Daily Tribune",
    "date": "2024-11-10",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://bworldonline.com/corporate/2024/11/08/633597/lrt-1-cavite-extension-to-open-5-stations-this-month/",
    "title": "LRT-1 Cavite Extension to open 5 stations this month",
    "summary": "The transport secretary said the first phase of the Cavite extension was set to open in November, possibly on November 16.",
    "source": "BusinessWorld",
    "date": "2024-11-08",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.sunstar.com.ph/pampanga/dotr-nscr-project-phase-1-completed",
    "title": "DOTR: NSCR Project Phase 1 completed",
    "summary": "The DOTr announced that the last girders were installed on the 28.02-kilometer Malolos to Valenzuela viaduct, the first part of the NSCR to be completed.",
    "source": "SunStar",
    "date": "2024-10-09",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/specialreports/921862/metro-manila-subway-when-right-of-way-gets-in-the-way/story/",
    "title": "Metro Manila Subway: When Right of Way Gets in the Way",
    "summary": "A special report on how right-of-way problems delayed the subway. The DOTr put physical progress of civil works at 16% as of August 2024.",
    "source": "GMA News",
    "date": "2024-09-30",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/san-miguel-bulacan-airport-mrt7-delayed-2028/",
    "title": "San Miguel’s Bulacan airport, MRT7 delayed until 2028",
    "summary": "San Miguel confirmed new delays for both its Bulacan airport and MRT7. A dispute with the San Jose del Monte city government over the MRT7 route was still unresolved.",
    "source": "Rappler",
    "date": "2024-08-27",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2024/08/24/2380063/mrt-7-completion-delayed-until-2028",
    "title": "MRT-7 completion delayed until 2028",
    "summary": "The Philippine Star reported that MRT-7 would be finished only by 2028 because of design changes, after the transport department had earlier aimed for full completion in 2025.",
    "source": "The Philippine Star",
    "date": "2024-08-24",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2024/08/12/2377135/final-leg-lrt-1-extension-stalled-until-2026",
    "title": "Final leg of LRT-1 extension stalled until 2026",
    "summary": "A transport undersecretary said the government had acquired 80 percent of the right of way for the remaining segments, so LRMC may have to wait until 2026 to build them.",
    "source": "The Philippine Star",
    "date": "2024-08-12",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.rappler.com/business/lrt1-cavite-extension-last-stations-right-way-acquisition-target-end-2025/",
    "title": "Full right-of-way acquisition for LRT1 Cavite Extension’s last stations eyed by 2025",
    "summary": "The transport department expects to finish acquiring right of way for the Las Piñas, Zapote and Niog stations by the end of 2025.",
    "source": "Rappler",
    "date": "2024-08-12",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/913888/nscr-promises-40-minute-travel-time-from-alabang-to-clark/story/",
    "title": "NSCR promises 40 minute travel time from Alabang to Clark",
    "summary": "A GMA report said the Balagtas station was 95% complete and Clark station 80% done, but the whole NSCR was only 40% done because of right-of-way problems, with full completion expected by 2031.",
    "source": "GMA News",
    "date": "2024-07-19",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.bworldonline.com/economy/2024/07/18/609072/nscr-bulacan-station-nearing-completion/",
    "title": "NSCR Bulacan station nearing completion",
    "summary": "The Transportation department said the NSCR's Balagtas station was nearing completion, the northern leg had reached 60% construction progress as of May and the Malanday depot was 72.10% complete.",
    "source": "BusinessWorld",
    "date": "2024-07-18",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://mb.com.ph/2024/7/5/dotr-6-tunnel-boring-machines-seen-operating-for-metro-manila-underground-railway-project-by-yearend",
    "title": "DOTR: 6 tunnel boring machines seen operating for Metro Manila underground railway project by yearend",
    "summary": "The DOTr said at least six tunnel boring machines were expected to be working on the subway by the end of 2024.",
    "source": "Manila Bulletin",
    "date": "2024-07-05",
    "category": "news",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://lrmc.ph/2024/06/07/lrt-1-cavite-extension-ph1-nears-completion/",
    "title": "LRT-1 Cavite Extension Ph1 nears completion",
    "summary": "LRMC said Phase 1 was 98.2% complete as of end April 2024 during a site inspection with government agencies and JICA.",
    "source": "Light Rail Manila Corporation",
    "date": "2024-06-07",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/909359/lrt1-cavite-extension-phase-1-98-2-complete/story/",
    "title": "LRT1 Cavite extension Phase 1 98.2% complete",
    "summary": "LRMC's general manager reported that Phase 1 was 98.2% complete as of end-April, with commercial operations planned for the fourth quarter of 2024.",
    "source": "GMA News",
    "date": "2024-06-07",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/909368/lrt1-extension-cavite/story/",
    "title": "Construction of LRT1 extension to Cavite seen to start in 2 years",
    "summary": "The transport secretary said construction of the last three stations was expected to start within two years and that the department had acquired 94% of the right of way for the Cavite leg.",
    "source": "GMA News",
    "date": "2024-06-07",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2024/06/05/2360560/mrt-7-partially-operate-12-stations-end-2025-following-delays",
    "title": "MRT-7 to partially operate with 12 stations by end of 2025 following delays",
    "summary": "A transport official said 12 MRT-7 stations in Quezon City would open by the end of 2025, with Tala station to follow by the end of 2026 and the San Jose del Monte station by 2027 once alignment issues are settled.",
    "source": "The Philippine Star",
    "date": "2024-06-05",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/907847/mrt-7-hits-nearly-70-progress-rate-dotr/story/",
    "title": "MRT-7 hits nearly 70% progress rate — DOTr",
    "summary": "The transport department said MRT-7 reached an overall progress rate of 69.86% as of April 2024.",
    "source": "GMA News",
    "date": "2024-05-24",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://mb.com.ph/2024/5/24/mrt-7-now-70-complete-dotr-says",
    "title": "MRT-7 now 70% complete, DOTr says",
    "summary": "Transport Secretary Jaime Bautista said MRT-7 was 70 percent complete after inspecting the line, and that the Quezon City leg would be running at the end of 2025.",
    "source": "Manila Bulletin",
    "date": "2024-05-24",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2024/05/22/2356865/right-way-budget-woes-delay-buildup-rail-projects",
    "title": "Right of way, budget woes delay buildup of rail projects",
    "summary": "The DOTr warned Congress of construction delays for the NSCR and the Metro Manila Subway if right-of-way acquisition and budget releases were held back further.",
    "source": "The Philippine Star",
    "date": "2024-05-22",
    "category": "schedule",
    "lines": [
     "nscr",
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/907664/san-jose-del-monte-lgu-seeks-mrt-7-route-realignment/story/",
    "title": "San Jose del Monte LGU seeks MRT-7 route realignment",
    "summary": "The city of San Jose del Monte asked for the MRT-7 route inside the city to be changed. Mayor Arthur Robes cited residents' concerns about traffic and disruption during construction.",
    "source": "GMA News",
    "date": "2024-05-22",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/907495/metro-manila-subway-eyes-full-operations-by-2029/story/",
    "title": "Metro Manila Subway eyes 'full operations' by 2029",
    "summary": "The DOTr said the subway was at 14% physical progress and expected to operate fully in 2029.",
    "source": "GMA News",
    "date": "2024-05-21",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://bworldonline.com/corporate/2024/05/20/596082/completion-of-smcs-mrt-7-delayed-on-row-issues-in-bulacan-segment-dotr/",
    "title": "Completion of SMC’s MRT-7 delayed on RoW issues in Bulacan segment — DoTr",
    "summary": "The transport department said MRT-7 was being delayed by right of way problems in San Jose del Monte, Bulacan. Secretary Jaime Bautista said the Quezon City leg was targeted to run by the last quarter of 2025.",
    "source": "BusinessWorld",
    "date": "2024-05-20",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2024/05/20/2356352/mrt-7-construction-suffers-another-delay",
    "title": "MRT-7 construction suffers another delay",
    "summary": "The Philippine Star reported another delay for MRT-7 because of right of way trouble in its Bulacan leg, with completion now expected by 2027 at the earliest. San Jose del Monte officials had asked for the Bulacan section to be moved.",
    "source": "The Philippine Star",
    "date": "2024-05-20",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2024/05/18/2355900/subway-project-full-throttle-government-completes-procurement",
    "title": "Subway project at full throttle as government completes procurement",
    "summary": "The DOTr said it finished procurement for the remaining subway segments and that JICA would review the bidders' proposals. It still aimed to finish the subway by 2029.",
    "source": "The Philippine Star",
    "date": "2024-05-18",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/903553/construction-of-nscr-s-metro-manila-leg-expected-to-begin-in-october-pnr/story/",
    "title": "Construction of NSCR’s Metro Manila leg expected to begin in October —PNR",
    "summary": "PNR chairman Michael Ted Macapagal said construction of the NSCR's Metro Manila leg was expected to begin in October 2024 after fencing and track removal, and that the northern leg was more than half finished.",
    "source": "GMA News",
    "date": "2024-04-13",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.bworldonline.com/top-stories/2024/04/11/587243/phl-doubles-efforts-to-finish-rail-projects-as-traffic-hurts-growth/",
    "title": "PHL doubles efforts to finish rail projects as traffic hurts growth",
    "summary": "President Marcos said the Tutuban to Malolos and Malolos to Clark sections of the NSCR had passed 50% completion, the south extension to Calamba was at 38% and the Metro Manila Subway at 41%.",
    "source": "BusinessWorld",
    "date": "2024-04-11",
    "category": "progress",
    "lines": [
     "nscr",
     "mmsp"
    ]
   },
   {
    "url": "https://www.jica.go.jp/english/information/press/2023/20240327_10.html",
    "title": "Signing of Japanese ODA Loan Agreements with the Philippines: Contributing to the reduction of traffic congestion in Metro Manila and enhanced connectivity with the North and Central Luzon regions by utilizing Japanese technology",
    "summary": "JICA signed two loan agreements with the Philippines on March 26, including 150,000 million yen for the third tranche of Metro Manila Subway Project Phase 1.",
    "source": "JICA",
    "date": "2024-03-27",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/901725/philippines-japan-sign-yen-150-b-third-tranche-loan-for-metro-manila-subway/story/",
    "title": "Philippines, Japan sign ¥150-B third tranche loan for Metro Manila subway",
    "summary": "The Philippines and Japan signed the third tranche loan for the subway, payable in 40 years with a 10-year grace period.",
    "source": "GMA News",
    "date": "2024-03-26",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2024/03/14/2340309/dotr-speedy-row-resolution-key-nscr-timetable",
    "title": "DOTr: Speedy ROW resolution key to NSCR timetable",
    "summary": "DOTr Undersecretary Jeremy Regino said quickly settling right-of-way issues and relocating informal settlers along the route were key to finishing the 147-kilometer NSCR on time.",
    "source": "The Philippine Star",
    "date": "2024-03-14",
    "category": "news",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2024/03/08/2339042/pnr-suspend-metro-manila-operations-speed-nscr-project",
    "title": "PNR to suspend Metro Manila operations to 'speed up NSCR project'",
    "summary": "The DOTr announced that the PNR would halt its Governor Pascual to Tutuban and Tutuban to Alabang services starting March 28, 2024 to speed up NSCR construction in Metro Manila.",
    "source": "The Philippine Star",
    "date": "2024-03-08",
    "category": "news",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/899772/right-of-way-issues-continue-to-hound-metro-manila-subway-project/story/",
    "title": "Right-of-way issues continue to hound Metro Manila Subway Project",
    "summary": "After tunnel boring machines were lowered at North Avenue Station, the project manager said overall progress was 40% but construction was only 11%. Bautista said 55% of the right-of-way was secured.",
    "source": "GMA News",
    "date": "2024-03-07",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/watch-progress-update-metro-manila-subway/",
    "title": "WATCH: What’s the progress on the Metro Manila Subway?",
    "summary": "The transport secretary led the ceremonial launch of a tunnel boring machine at North Avenue Station that will dig toward Tandang Sora.",
    "source": "Rappler",
    "date": "2024-03-07",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/fast-facts-metro-manila-subway/",
    "title": "FAST FACTS: What’s the Metro Manila Subway?",
    "summary": "An explainer on the subway's route, 17 stations, contract packages and history of delays. Tunneling only began in January 2023, and full operation was then expected in 2029.",
    "source": "Rappler",
    "date": "2024-03-07",
    "category": "news",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://lrmc.ph/2024/03/06/lrt-1-cavite-extension-phase-1-now-97-complete/",
    "title": "LRT-1 Cavite Extension Phase 1 now 97% complete",
    "summary": "LRMC said Phase 1 had an overall progress of 97% as of January 2024 and was set to open in the fourth quarter of 2024.",
    "source": "Light Rail Manila Corporation",
    "date": "2024-03-06",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2024/02/27/2336556/metro-manila-subway-project-now-40-complete-says-dotr",
    "title": "Metro Manila Subway project now '40% complete,' says DOTr",
    "summary": "The DOTr said the subway had an overall project implementation progress rate of 40% as of January 2024.",
    "source": "The Philippine Star",
    "date": "2024-02-27",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.bworldonline.com/top-stories/2024/02/27/577951/p56-billion-subway-loan-to-be-approved-in-march/",
    "title": "P56-billion subway loan to be approved in March",
    "summary": "The Department of Finance said a loan of around P56 billion, the third tranche of subway funding, was expected to be approved in March.",
    "source": "BusinessWorld",
    "date": "2024-02-27",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.topgear.com.ph/news/motoring-news/subway-tunnel-boring-traffic-advisory-feb-2024-a2619-20240201",
    "title": "Transport of subway’s tunnel boring machine to cause traffic slowdown this weekend",
    "summary": "A tunnel boring machine was set to be moved from the Manila port to Julia Vargas Avenue in Pasig, to be used for the tunnels linking the Ortigas, Shaw Boulevard and Kalayaan stations.",
    "source": "Top Gear Philippines",
    "date": "2024-02-01",
    "category": "news",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.pna.gov.ph/articles/1228406",
    "title": "Six tunnel boring machines expected by yearend",
    "source": "Philippine News Agency",
    "date": "2024",
    "category": "schedule",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1914793/fwd-lrmc-on-lrt-1-cavite-extension",
    "title": "Phase 1 of the extension reported 97% complete (LRMC)",
    "source": "Philippine Daily Inquirer",
    "date": "2024",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://lrmc.ph/2023/12/20/lrt-1-completes-first-test-run-on-cavite-extension-phase-1/",
    "title": "LRT-1 completes first test run on Cavite Extension Phase 1",
    "summary": "LRT-1 ran its first successful test train on the Cavite Extension Phase 1 tracks on December 19.",
    "source": "Light Rail Manila Corporation",
    "date": "2023-12-20",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://bworldonline.com/economy/2023/12/12/563209/north-south-rail-expected-to-start-operating-in-2027-dotr/",
    "title": "North-South rail expected to start operating in 2027 — DoTr",
    "summary": "The DOTr said it hoped to begin partial NSCR operations from West Valenzuela to Malolos by the second quarter of 2027, with full operations likely in the third quarter of 2029.",
    "source": "BusinessWorld",
    "date": "2023-12-12",
    "category": "schedule",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://lrmc.ph/2023/11/10/lrt-1-cavite-extension-phase-1-on-track-for-q4-2024-opening/",
    "title": "LRT-1 Cavite Extension Phase 1 on track for Q4 2024 opening",
    "summary": "LRMC said Phase 1 construction was at 94.1% as of the third quarter of 2023 and remained on track to open in the last quarter of 2024.",
    "source": "Light Rail Manila Corporation",
    "date": "2023-11-10",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/887919/phase-1-of-lrt1-cavite-extension-at-94-1-progress-rate-commercial-ops-eyed-in-q4-2024-lrmc/story/",
    "title": "Phase 1 of LRT1 Cavite extension at 94.1% progress rate, commercial ops eyed in Q4 2024 —LRMC",
    "summary": "LRMC said Phase 1 was at a 94.1% progress rate and that it aimed to start commercial operations in the last quarter of 2024.",
    "source": "GMA News",
    "date": "2023-11-10",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/885878/marcos-abolishes-northrail-corp/story/",
    "title": "Marcos abolishes Northrail Corp.",
    "summary": "President Marcos ordered the abolition of the North Luzon Railways Corp. (Northrail) through Memorandum Order No. 17, saying the state firm no longer served its purpose.",
    "source": "GMA News",
    "date": "2023-10-21",
    "category": "news",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/879096/manny-villar-eyes-to-takeover-cavite-leg-of-lrt1-s-cavite-extension/story/",
    "title": "Manny Villar eyes to takeover Cavite leg of LRT1’s Cavite extension",
    "summary": "Businessman Manuel Villar said he was in talks with the Ayala and Pangilinan groups to take over the Cavite leg of the extension and extend it further to Silang.",
    "source": "GMA News",
    "date": "2023-08-16",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.topgear.com.ph/news/motoring-news/nscr-malolos-clark-segment-august-2023-update-a2619-20230815",
    "title": "Malolos-Clark segment of North-South Commuter Railway now 48.08% complete",
    "summary": "Top Gear Philippines reported that the Malolos-Clark segment of the NSCR was 48.08% complete, citing the DOTr's latest status report.",
    "source": "Top Gear Philippines",
    "date": "2023-08-15",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/877084/phase-1-of-lrt1-cavite-extension-project-at-88-progress-rate-lrmc/story/",
    "title": "Phase 1 of LRT1 Cavite extension project at 88% progress rate —LRMC",
    "summary": "LRMC said Phase 1 of the Cavite extension was at an 88% overall progress rate.",
    "source": "GMA News",
    "date": "2023-07-27",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://lrmc.ph/2023/07/26/lrt-1-cavite-extension-phase1-now-at-88-progress-rate/",
    "title": "LRT-1 Cavite Extension Phase1 now at 88% progress rate",
    "summary": "LRMC recorded an overall progress rate of 88% for Phase 1 in the first half of 2023.",
    "source": "Light Rail Manila Corporation",
    "date": "2023-07-26",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2023/07/24/2283246/no-row-lrt-1-extension-yet",
    "title": "No ROW for LRT-1 extension yet",
    "summary": "LRMC said it had not started the second and final segments of the Cavite extension because it was waiting for the government to turn over right of way. It expected to finish the first section toward the end of 2024.",
    "source": "The Philippine Star",
    "date": "2023-07-24",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.bworldonline.com/corporate/2023/07/24/535459/lrt-1-operator-aims-to-finish-cavite-line-extension-by-2027/",
    "title": "LRT-1 operator aims to finish Cavite line extension by 2027",
    "summary": "LRMC's president said the company was targeting 2027 to complete the last two sections of the Cavite extension, depending on work by the transport department.",
    "source": "BusinessWorld",
    "date": "2023-07-24",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/876575/metro-manila-subway-construction-progress-at-5-6-right-of-way-a-challenge-dotr/story/",
    "title": "Metro Manila subway construction progress at 5.6%; right of way a challenge —DOTr",
    "summary": "DOTr Undersecretary Cesar Chavez said construction was only 5.6% done, while the overall progress rate counting design, procurement and right-of-way was 33.3%.",
    "source": "GMA News",
    "date": "2023-07-22",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/876326/lrt1-operator-begins-deployment-of-new-generation-train-sets/story/",
    "title": "LRT1 operator begins deployment of new generation train sets",
    "summary": "LRMC began deploying its new Fourth Generation trains on LRT-1 at a ceremony attended by President Marcos.",
    "source": "GMA News",
    "date": "2023-07-19",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2023/07/14/2280892/president-marcos-witnesses-signing-south-railway-contracts",
    "title": "President Marcos witnesses signing of south railway contracts",
    "summary": "President Marcos witnessed the signing of three South Commuter Railway contract packages worth more than P52 billion, covering 14.9 kilometers and six stations from Blumentritt to Sucat.",
    "source": "The Philippine Star",
    "date": "2023-07-14",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/875391/dotr-bares-progress-in-construction-of-metro-manila-subway/story/",
    "title": "DOTr bares progress in construction of Metro Manila subway",
    "summary": "The DOTr showed the tunnel works for the first time. A 24 Oras report said 200 meters of the southbound tunnel had been built from the Valenzuela depot.",
    "source": "GMA News",
    "date": "2023-07-11",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.topgear.com.ph/news/motoring-news/progress-report-metro-manila-subway-a5100-20230710",
    "title": "Report: Here’s what one of the Metro Manila Subway tunnels looks like so far",
    "summary": "Citing a TV5 report, the article says the tunnel was advancing three to five meters per day, with 190 meters bored so far between Valenzuela and Quirino Highway.",
    "source": "Top Gear Philippines",
    "date": "2023-07-10",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://mb.com.ph/2023/7/3/p73-b-alabang-calamba-leg-of-nscr-breaks-ground",
    "title": "P73-B Alabang-Calamba leg of NSCR breaks ground",
    "summary": "The DOTr and PNR broke ground for the P73.25-billion Alabang to Calamba leg of the NSCR, covering contract packages S-04, S-05 and S-06.",
    "source": "Manila Bulletin",
    "date": "2023-07-03",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2023/06/28/2277002/smc-secures-p100-billion-loan-mrt-7-project",
    "title": "SMC secures P100 billion loan for MRT-7 project",
    "summary": "San Miguel's infrastructure unit secured a P100 billion loan from a group of Philippine banks to finish MRT-7. The company put the project at 61.92 percent complete as of June 14, 2023.",
    "source": "The Philippine Star",
    "date": "2023-06-28",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.rappler.com/business/philippine-national-railway-suspend-alabang-calamba-trips-july-2-2023/",
    "title": "PNR Alabang-Calamba trips paused starting July 2",
    "summary": "The PNR said its Alabang to Calamba trips would stop starting July 2 to make way for NSCR construction, a closure the DOTr said would speed up the work by eight months and save up to P15 billion.",
    "source": "Rappler",
    "date": "2023-06-02",
    "category": "news",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2023/05/08/expats-diplomats/japan-supported-metro-manila-subway-kicks-off-construction/1890336",
    "title": "Japan-supported Metro Manila subway kicks off construction",
    "summary": "A groundbreaking ceremony was held on April 28 for Contract Package 102 of the subway.",
    "source": "The Manila Times",
    "date": "2023-05-08",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://lrmc.ph/2023/04/14/lrmc-achieves-83-completion-rate-for-lrt-1-cavite-extension-phase-1/",
    "title": "LRMC achieves 83% completion rate for LRT-1 Cavite Extension Phase 1",
    "summary": "LRMC said Phase 1 reached a progress rate of 82.7% as of end March 2023, with trackwork and overhead wiring almost complete.",
    "source": "Light Rail Manila Corporation",
    "date": "2023-04-14",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/866837/right-of-way-issues-hound-start-of-lrt1-extension-s-cavite-leg-lrmc/story/",
    "title": "Right-of-way issues hound start of LRT1 extension’s Cavite leg — LRMC",
    "summary": "LRMC's president said Phase 1 was 82.7% complete as of end-March 2023, but right-of-way delays were holding up work on the last three stations.",
    "source": "GMA News",
    "date": "2023-04-13",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2023/04/06/2257134/lrt-1-cavite-extension-done-within-marcos-administration",
    "title": "LRT-1 Cavite extension done within Marcos administration",
    "summary": "The LRTA committed to finishing all three portions of the Cavite extension by 2028, with the first segment opening by September 2024 at the earliest.",
    "source": "The Philippine Star",
    "date": "2023-04-06",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://bworldonline.com/economy/2023/02/21/506161/segment-of-south-commuter-railway-line-awarded-to-leighton-joint-venture/",
    "title": "Segment of South Commuter Railway line awarded to Leighton joint venture",
    "summary": "The DOTr awarded South Commuter Railway Contract Package S-03b, worth an estimated P23.92 billion, to the joint venture of Leighton Contractors (Asia) and First Balfour.",
    "source": "BusinessWorld",
    "date": "2023-02-21",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2023/02/14/2244731/dotr-breaks-ground-2-metro-manila-subway-stations",
    "title": "DOTr breaks ground for 2 Metro Manila Subway stations",
    "summary": "The DOTr broke ground for the Anonas and Camp Aguinaldo stations, which are under contract package 103.",
    "source": "The Philippine Star",
    "date": "2023-02-14",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.bworldonline.com/top-stories/2023/02/14/504663/dotr-to-award-remaining-subway-contracts-by-q3/",
    "title": "DoTr to award remaining subway contracts by Q3",
    "summary": "The DOTr planned to award the remaining three contract packages by the third quarter, as work on the Anonas and Camp Aguinaldo stations began with a groundbreaking.",
    "source": "BusinessWorld",
    "date": "2023-02-14",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://manilastandard.net/business/transport-tourism/314304673/dotr-awards-p37-b-rail-deal-to-mitsubishi.html",
    "title": "DOTr awards P37-b rail deal to Mitsubishi",
    "summary": "The DOTr awarded a P37-billion contract to Japan's Mitsubishi Corp. for the electrical and mechanical systems and track works of the Malolos-Clark Railway Project and the North-South Railway Project.",
    "source": "Manila Standard",
    "date": "2023-02-12",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.jica.go.jp/english/news/press/2022/20230210_10e.html",
    "title": "Signing of Japanese ODA Loan Agreements with the Philippines: Contributing to alleviating traffic congestion in Metro Manila through the construction of a commuter railway in the Philippines",
    "summary": "JICA announced it signed loan agreements with the Philippines for up to a total of 377,017 million yen for the second tranches of the North-South Commuter Railway (Malolos to Tutuban) and its extension project.",
    "source": "JICA",
    "date": "2023-02-10",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/860288/philippines-japan-sign-400-billion-loan-deals-for-north-south-railway-extension-projects/story/",
    "title": "PH, Japan ink ¥400-B loan deals for North-South railway, extension projects",
    "summary": "The Philippines and Japan signed new loan agreements in Tokyo for the North-South Commuter Railway Malolos to Tutuban project and its extension, at an interest rate of 0.1% per annum.",
    "source": "GMA News",
    "date": "2023-02-09",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2023/01/25/2239924/malolos-clark-rail-delayed-payment-issues",
    "title": "Malolos-Clark rail delayed on payment issues",
    "summary": "Transportation Undersecretary Cesar Chavez said late payments to contractor POSCO and delays in turning over land pushed the Malolos-Clark Railway Project's target completion to June 2025 from October 2024.",
    "source": "The Philippine Star",
    "date": "2023-01-25",
    "category": "schedule",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://bworldonline.com/top-stories/2023/01/25/500680/full-mrt-7-operations-seen-by-2nd-quarter-2025/",
    "title": "Full MRT-7 operations seen by 2nd quarter 2025",
    "summary": "A transport official said the planned demonstration run and partial opening of MRT-7 would no longer happen, and full operations were now targeted for the second quarter of 2025. He put the project at 60.35% complete.",
    "source": "BusinessWorld",
    "date": "2023-01-25",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.bworldonline.com/top-stories/2023/01/24/500415/malolos-clark-rail-project-faces-delay/",
    "title": "Malolos-Clark rail project faces delay",
    "summary": "The DOTr said the Malolos-Clark segment would not be finished until 2025, moved from October 2024 to June 2025, because of the delayed turnover of the 36-hectare Clark depot site.",
    "source": "BusinessWorld",
    "date": "2023-01-24",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/857989/philippines-jica-working-on-next-tranches-of-financing-for-metro-manila-subway-project/story/",
    "title": "Philippines, JICA working on next tranches of financing for Metro Manila Subway project",
    "summary": "The government and JICA said they were working on the next loan tranches for the subway, after two tranches signed so far.",
    "source": "GMA News",
    "date": "2023-01-19",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/marcos-jr-kicks-off-tunneling-excavation-works-delayed-metro-manila-subway/",
    "title": "Marcos kicks off tunneling and excavation works for delayed Metro Manila Subway",
    "summary": "President Marcos launched the first tunnel boring machine, starting tunneling for the subway. He hoped the first three stations would be ready by 2027.",
    "source": "Rappler",
    "date": "2023-01-09",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://mb.com.ph/2023/01/09/tunneling-on-p488-5-b-metro-manila-subway-starts-today/",
    "title": "Tunneling on P488.5-B Metro Manila Subway starts today",
    "summary": "Tunneling started as President Marcos led the launch of the first of six tunnel boring machines at the Valenzuela depot.",
    "source": "Manila Bulletin",
    "date": "2023-01-09",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2023/01/02/2234691/all-contracts-metro-manila-subway-awarded-year-dotr",
    "title": "All contracts for Metro Manila Subway awarded this year – DOTr",
    "summary": "Transportation Secretary Jaime Bautista said the government plans to award all remaining subway contract packages within 2023, keeping its target of finishing the railway by 2028.",
    "source": "The Philippine Star",
    "date": "2023-01-02",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://newsinfo.inquirer.net/1714541/metro-manila-subway-construction-begins",
    "title": "Tunnel boring machine launch, the start of subway tunnelling",
    "source": "Philippine Daily Inquirer",
    "date": "2023",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://pco.gov.ph/news_releases/pbbm-better-days-ahead-in-ph-public-transport/",
    "title": "Palace release on the tunnel boring machine launch",
    "source": "Presidential Communications Office",
    "date": "2023",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1213206",
    "title": "MRT-7 reported 63% complete",
    "source": "Philippine News Agency",
    "date": "2023",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1757447/phase-1-of-lrt-1-cavite-extension-is-83-complete-lrmc",
    "title": "Phase 1 of the extension reported 83% complete",
    "source": "Philippine Daily Inquirer",
    "date": "2023",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/412719/lrt-1-cavite-extension-phase1-now-at-88-progress-rate",
    "title": "Phase 1 of the extension reported at 88%",
    "source": "Philippine Daily Inquirer",
    "date": "2023",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.ph.emb-japan.go.jp/itpr_en/11_000001_01113.html",
    "title": "Embassy of Japan release on the NSCR electrical and mechanical contract",
    "source": "Embassy of Japan in the Philippines",
    "date": "2023",
    "category": "funding",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://lrmc.ph/2022/11/14/lrmc-lauded-by-dotr-secretary-bautista-during-lrt-1-cavite-extension-technical-site-visit/",
    "title": "LRMC lauded by DOTr Secretary Bautista during LRT-1 Cavite Extension technical site visit",
    "summary": "LRMC hosted the transport secretary's first technical site visit and reported a 75.3% overall progress rate for Phase 1 as of October 2022.",
    "source": "Light Rail Manila Corporation",
    "date": "2022-11-14",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/851405/lrt1-cavite-extension-on-track-to-start-operations-in-september-2024/story/",
    "title": "LRT1 Cavite extension on track to start operations in September 2024",
    "summary": "The transport department said the extension was set to open in September 2024 and gave completion figures for the five Phase 1 stations.",
    "source": "GMA News",
    "date": "2022-11-14",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2022/11/07/expats-diplomats/japanese-companies-bag-two-subway-contracts/1865219",
    "title": "Japanese companies bag two subway contracts",
    "summary": "CP102 went to the Nishimatsu-DMCI joint venture and CP103 to Sumitomo Mitsui Construction at a signing ceremony on November 3.",
    "source": "The Manila Times",
    "date": "2022-11-07",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2022/11/04/2221359/marcos-hails-signing-metro-subway-contracts",
    "title": "Marcos hails signing of Metro subway contracts",
    "summary": "President Marcos witnessed the signing of Contract Packages 102 and 103, which cover the Quezon Avenue, East Avenue, Anonas and Camp Aguinaldo stations.",
    "source": "The Philippine Star",
    "date": "2022-11-04",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/847955/lrt1-cavite-extension-73-done-lrmc/story/",
    "title": "LRT1 Cavite extension 73% done —LRMC",
    "summary": "LRMC said the 73% overall progress rate for the Cavite extension was reached as of end-August 2022.",
    "source": "GMA News",
    "date": "2022-10-13",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://lrmc.ph/2022/10/12/lrt-1-cavite-extension-reaches-73-overall-progress-rate/",
    "title": "LRT-1 Cavite Extension reaches 73% overall progress rate",
    "summary": "LRMC said Phase 1 reached 73% overall progress as of end August 2022, covering rail laying, electrical systems and the five new stations.",
    "source": "Light Rail Manila Corporation",
    "date": "2022-10-12",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.adb.org/news/1-87-billion-civil-works-contracts-signed-adb-financed-south-commuter-railway-project",
    "title": "$1.87-Billion Civil Works Contracts Signed for ADB-Financed South Commuter Railway Project in the Philippines",
    "summary": "The DOTr signed four civil works contracts totaling $1.87 billion for the South Commuter Railway Project, which is financed with $4.3 billion in ADB loans approved in June 2022.",
    "source": "Asian Development Bank",
    "date": "2022-10-06",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2022/10/03/2213990/work-begins-crown-jewel-metro-manila-subway-project",
    "title": "Work begins on 'crown jewel' Metro Manila Subway Project",
    "summary": "Officials including President Marcos broke ground for the Ortigas and Shaw Boulevard stations in Pasig City.",
    "source": "The Philippine Star",
    "date": "2022-10-03",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2022/08/30/2206001/mrt-7-extension-2-more-bulacan-towns-eyed",
    "title": "MRT-7 extension to 2 more Bulacan towns eyed",
    "summary": "A transport undersecretary told a House hearing that the department was open to extending MRT-7 to the Bulacan towns of Santa Maria and Norzagaray.",
    "source": "The Philippine Star",
    "date": "2022-08-30",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2022/06/13/2188088/metro-manila-subway-project-lowers-first-tunnel-boring-machine",
    "title": "Metro Manila Subway project lowers first tunnel boring machine",
    "summary": "The first tunnel boring machine was lowered into position at the subway depot in Valenzuela City.",
    "source": "The Philippine Star",
    "date": "2022-06-13",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/834734/metro-manila-subway-construction-set-to-start-as-tunnel-boring-machine-lowered/story/",
    "title": "Metro Manila Subway construction set to start as tunnel boring machine lowered",
    "summary": "The tunnel boring machine was lowered on Sunday. President Duterte also inspected a train at the depot and unveiled a train simulator.",
    "source": "GMA News",
    "date": "2022-06-13",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.adb.org/news/adb-approves-project-financing-south-commuter-railway-project-philippines",
    "title": "ADB Approves Project Financing for South Commuter Railway Project in the Philippines",
    "summary": "The Asian Development Bank approved up to $4.3 billion to help build nearly 55 kilometers of the South Commuter Railway linking Metro Manila with Calamba.",
    "source": "Asian Development Bank",
    "date": "2022-06-09",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2022/06/02/2185384/smc-starts-work-mrt-7-train-depot",
    "title": "SMC starts work on MRT-7 train depot",
    "summary": "San Miguel said work had started on the MRT-7 train depot even as right of way problems continued to slow the last two stations. It estimated the project at over 60 percent complete.",
    "source": "The Philippine Star",
    "date": "2022-06-02",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/833426/san-miguel-starts-construction-of-mrt7-depot-in-bulacan/story/",
    "title": "San Miguel starts construction of MRT7 depot in Bulacan",
    "summary": "San Miguel started building the MRT7 train depot on a 20-hectare property in San Jose del Monte, Bulacan. It estimated the overall project at over 60% complete.",
    "source": "GMA News",
    "date": "2022-05-31",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.bworldonline.com/economy/2022/05/30/451786/subway-tunnel-boring-machine-expected-to-be-in-place-before-duterte-leaves/",
    "title": "Subway tunnel boring machine expected to be in place before Duterte leaves",
    "summary": "The DOTr said the lowering of the tunnel boring machine would take place in June, before President Duterte steps down.",
    "source": "BusinessWorld",
    "date": "2022-05-30",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/832560/dotr-eyes-full-operation-of-mrt7-by-2023/story/",
    "title": "DOTr eyes full operation of MRT7 by 2023",
    "summary": "Transport Undersecretary Timothy Batan said MRT7 was 65% done, with partial operations targeted for December 2022 and full operations for 2023.",
    "source": "GMA News",
    "date": "2022-05-23",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://bworldonline.com/top-stories/2022/05/03/446054/megawide-2-japanese-firms-secure-p13-b-subway-deal/",
    "title": "Megawide, 2 Japanese firms secure P13-B subway deal",
    "summary": "A joint venture of two Japanese builders and Megawide won the P13.26-billion contract to build two subway stations, the DOTr said.",
    "source": "BusinessWorld",
    "date": "2022-05-03",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://mb.com.ph/2022/04/22/structural-works-for-pnr-clark-1-completed/",
    "title": "Structural works for PNR Clark 1 completed",
    "summary": "The DOTr announced that structural works for the Balagtas Station of the Tutuban to Malolos line were 100 percent complete.",
    "source": "Manila Bulletin",
    "date": "2022-04-22",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2022/04/19/2175154/metro-manila-subway-partial-opening-moved-2025-dotr",
    "title": "Metro Manila subway partial opening moved to 2025 – DOTr",
    "summary": "Tugade said the subway's partial opening was moved to 2025 because of the pandemic, with full operation eyed by 2027.",
    "source": "The Philippine Star",
    "date": "2022-04-19",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://mb.com.ph/2022/03/18/phs-1st-electric-multiple-train-set-unveiled/",
    "title": "PH's 1st electric multiple train set unveiled",
    "summary": "Transportation Secretary Arthur Tugade unveiled the first eight-car electric train set for PNR Clark Phase 1 at the Malanday Depot in Valenzuela City.",
    "source": "Manila Bulletin",
    "date": "2022-03-18",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.railwaygazette.com/urban/2022/03/17/metro-manila-subway-rail-systems-contract-awarded/",
    "title": "Metro Manila Subway rail systems contract awarded",
    "summary": "Lead contractor Mitsubishi Corp awarded subcontracts worth about 1 billion euros to a consortium of Colas Rail, Thales and Egis to supply the subway's railway and telecoms systems.",
    "source": "Railway Gazette International",
    "date": "2022-03-17",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.bworldonline.com/economy/2022/03/09/435006/japans-j-trec-sumitomo-jv-bags-new-trainset-contract-for-govt-railways/",
    "title": "Japan’s J-Trec-Sumitomo JV bags new trainset contract for gov’t railways",
    "summary": "The J-Trec and Sumitomo joint venture won the contract to supply 38 eight-car train sets for the Malolos-Clark Railway Project and the North-South Railway Project South Line, funded by a JICA loan.",
    "source": "BusinessWorld",
    "date": "2022-03-09",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/824448/metro-manila-subway-s-first-tunnel-boring-machine-to-be-lowered-test-run-in-may-dotr/story/",
    "title": "Metro Manila subway’s first tunnel boring machine to be lowered, test run in May —DOTr",
    "summary": "The DOTr said it would lower and test the subway's first tunnel boring machine in May.",
    "source": "GMA News",
    "date": "2022-03-09",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://mb.com.ph/2022/03/08/dotr-metro-manila-subway-project-hits-over-30-completion-rate/",
    "title": "DOTr: Metro Manila Subway project hits over 30% completion rate",
    "summary": "The DOTr said the subway reached a 30.55 percent overall completion rate as of February 2022.",
    "source": "Manila Bulletin",
    "date": "2022-03-08",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://lrmc.ph/2022/02/23/lrmc-welcomes-new-lrt-1-baclaran-expansion-depot-ramps-up-electromechanical-works-for-future-system/",
    "title": "LRMC welcomes new LRT-1 Baclaran Expansion Depot, ramps up electromechanical works for future system",
    "summary": "The expanded Baclaran Depot, part of the Cavite extension project, was inaugurated after its civil works were completed.",
    "source": "Light Rail Manila Corporation",
    "date": "2022-02-23",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2022/02/21/expats-diplomats/japan-ph-sign-2nd-loan-agreement-for-metro-subway/1833621",
    "title": "Japan, PH sign 2nd loan agreement for metro subway",
    "summary": "The second tranche of the Japanese loan for the subway, worth 253.307 billion yen, was signed on February 10. It follows the first tranche of 104.53 billion yen signed in March 2018.",
    "source": "The Manila Times",
    "date": "2022-02-21",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.jica.go.jp/philippine/english/office/topics/news/220216_01.html",
    "title": "JICA reassures commitment to support the \"Project of the Century\" in the Philippines",
    "summary": "JICA and the Department of Finance signed the JPY253.30 billion loan agreement for the second tranche of the Metro Manila Subway Phase 1 on Feb. 10, 2022.",
    "source": "JICA",
    "date": "2022-02-16",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/821482/philippines-inks-p112-b-loan-agreement-with-japan-for-2nd-tranche-of-metro-manila-subway-project/story/",
    "title": "Philippines inks P112-B loan agreement with Japan for 2nd tranche of Metro Manila Subway project",
    "summary": "The Philippines signed the loan agreement for the second tranche of JICA financing for the subway. JICA is funding 75.9% of the project, or P370.77 billion.",
    "source": "GMA News",
    "date": "2022-02-10",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.bworldonline.com/corporate/2022/02/08/428479/lrmc-first-phase-of-lrt-1-cavite-extension-nearly-68-complete/",
    "title": "LRMC: First phase of LRT-1 Cavite Extension nearly 68% complete",
    "summary": "LRMC announced that the first phase of the Cavite extension was nearly 68% complete.",
    "source": "BusinessWorld",
    "date": "2022-02-08",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://lrmc.ph/2022/02/07/lrmc-bouygues-celebrate-lrt-1-cavite-extension-viaduct-completion/",
    "title": "LRMC, Bouygues celebrate LRT-1 Cavite Extension viaduct completion",
    "summary": "LRMC and contractor Bouygues marked the completion of the Phase 1 viaduct from Dr. A. Santos Station to Redemptorist Station.",
    "source": "Light Rail Manila Corporation",
    "date": "2022-02-07",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://mb.com.ph/2022/01/11/lrt-1-cavite-extension-is-62-complete-dotr/",
    "title": "LRT-1 Cavite extension is 62% complete -- DOTr",
    "summary": "The transport department said the Cavite extension was 61.60 percent complete as of December 2021.",
    "source": "Manila Bulletin",
    "date": "2022-01-11",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://mb.com.ph/2022/01/09/metro-manila-subway-is-25-complete-dotr/",
    "title": "Metro Manila Subway is 25% complete -- DOTr",
    "summary": "The DOTr said the subway was 25.09 percent complete as of December 2021.",
    "source": "Manila Bulletin",
    "date": "2022-01-09",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.bworldonline.com/economy/2022/01/07/422242/mrt-7-now-62-1-complete/",
    "title": "MRT-7 now 62.1% complete",
    "summary": "Transport Secretary Arthur Tugade said in a social media post that MRT-7 was 62.1% complete.",
    "source": "BusinessWorld",
    "date": "2022-01-07",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://business.inquirer.net/340730/jica-extends-p112-9-b-loan-for-ph-subway-project",
    "title": "JICA second loan for the subway",
    "source": "Philippine Daily Inquirer",
    "date": "2022",
    "category": "funding",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1169330",
    "title": "Subway reported 30% complete",
    "source": "Philippine News Agency",
    "date": "2022",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1173774",
    "title": "Contract Package 104 signed",
    "source": "Philippine News Agency",
    "date": "2022",
    "category": "funding",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.ph.emb-japan.go.jp/itpr_en/11_000001_00747.html",
    "title": "Embassy of Japan release on the second subway loan",
    "source": "Embassy of Japan in the Philippines",
    "date": "2022",
    "category": "funding",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/343407/lrt-1-cavite-extension-gears-up-for-2024-start-of-operations",
    "title": "LRT-1 Cavite Extension gears up for a 2024 start of operations",
    "source": "Philippine Daily Inquirer",
    "date": "2022",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.ph.emb-japan.go.jp/itpr_en/11_000001_00003.html",
    "title": "Embassy of Japan release on the Baclaran depot expansion",
    "source": "Embassy of Japan in the Philippines",
    "date": "2022",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/814893/duterte-mrt7-partially-operational-by-4q-2022/story/",
    "title": "Duterte: MRT7 partially operational by 4Q 2022",
    "summary": "At the unveiling of the new MRT7 train sets, President Rodrigo Duterte said the line would be partly running by the fourth quarter of 2022. The report put progress at 62%.",
    "source": "GMA News",
    "date": "2021-12-16",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.topgear.com.ph/news/motoring-news/dotr-mrt-7-unveiling-new-trains-a4354-20211216",
    "title": "DOTr, SMC officially unveil 18 new MRT-7 train cars",
    "summary": "The transport department and San Miguel unveiled six new MRT-7 train sets, or 18 cars. San Miguel said it aimed to begin test runs by December 2022.",
    "source": "Top Gear Philippines",
    "date": "2021-12-16",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/814656/dotr-says-mrt-7-now-62-complete/story/",
    "title": "DOTr says MRT-7 now 62% complete",
    "summary": "The transport department said MRT-7 was over 62% finished, a day before the new train sets were to be unveiled.",
    "source": "GMA News",
    "date": "2021-12-15",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2021/12/02/news/regions/pnr-phase-1-on-track-for-2022-completion/1824370",
    "title": "PNR phase 1 on track for 2022 completion",
    "summary": "After inspecting the Balagtas and Bocaue stations, Transportation Secretary Arthur Tugade said the overall progress rate for PNR Clark Phase 1 was 51.30 percent.",
    "source": "The Manila Times",
    "date": "2021-12-02",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://mb.com.ph/2021/11/23/first-trainset-for-pnr-clark-arrived-in-ph-from-japan/",
    "title": "First trainset for PNR Clark arrives in PH from Japan",
    "summary": "The first eight-car trainset for PNR Clark Phase 1, bought from Japan Transport Engineering Company and Sumitomo Corporation, arrived at the Port of Manila on Nov. 21, with the second expected by the second quarter of 2022.",
    "source": "Manila Bulletin",
    "date": "2021-11-23",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.topgear.com.ph/news/motoring-news/pnr-clark-phase-1-trains-a4354-20211122",
    "title": "The new PNR Clark Phase 1 trains have arrived",
    "summary": "The DOTr announced that the first eight-car train set for PNR Clark Phase 1 had arrived at the Port of Manila, ahead of the expected first week of December.",
    "source": "Top Gear Philippines",
    "date": "2021-11-22",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2021/10/26/2136669/smc-second-batch-mrt-7-trains-installed",
    "title": "SMC: Second batch of MRT-7 trains installed",
    "summary": "San Miguel installed a second batch of two Hyundai Rotem train sets on the MRT-7 tracks between University Avenue and Tandang Sora.",
    "source": "The Philippine Star",
    "date": "2021-10-26",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.topgear.com.ph/news/motoring-news/new-mrt-7-train-cars-a962-20211026",
    "title": "Latest batch of brand-new MRT-7 trains arrive from South Korea",
    "summary": "Top Gear reported that the latest batch of Hyundai Rotem train cars for MRT-7 arrived from South Korea and were mounted on the tracks. San Miguel said the project was over 56% complete.",
    "source": "Top Gear Philippines",
    "date": "2021-10-26",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://businessmirror.com.ph/2021/10/25/smc-installs-second-batch-of-mrt-7-trains/",
    "title": "San Miguel installs a second batch of MRT-7 trains",
    "source": "BusinessMirror",
    "date": "2021-10-25",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/803788/pnr-malolos-clark-segment-generated-7-000-jobs-dotr/story/",
    "title": "PNR Malolos-Clark segment generated 7,000 jobs —DOTr",
    "summary": "The DOTr said building the Malolos to Clark line had opened thousands of jobs, and gave progress figures for both PNR Clark phases as of July 2021.",
    "source": "GMA News",
    "date": "2021-09-18",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/803122/smc-starts-installation-of-first-mrt7-train-sets-from-korea/story/",
    "title": "SMC starts installation of first MRT7 train sets from Korea",
    "summary": "San Miguel placed the first two MRT7 train sets from Hyundai Rotem on the tracks between University Avenue and Tandang Sora in Quezon City.",
    "source": "GMA News",
    "date": "2021-09-13",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://mb.com.ph/2021/09/13/smc-installs-1st-mrt-7-trains/",
    "title": "SMC installs 1st MRT-7 trains",
    "summary": "San Miguel unloaded and installed the first MRT-7 trainset from Hyundai Rotem in Quezon City. The trainsets reached Manila on September 6.",
    "source": "Manila Bulletin",
    "date": "2021-09-13",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://lrmc.ph/2021/08/12/lrt-1-cavite-extension-now-at-60-completion/",
    "title": "LRT-1 Cavite Extension now at 60% completion",
    "summary": "LRMC said Phase 1 was 60% complete, with girders in place from Dr. Santos Station to Pacific Avenue near Asiaworld Station.",
    "source": "Light Rail Manila Corporation",
    "date": "2021-08-12",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://mb.com.ph/2021/08/11/unstoppable-lrt-1-cavite-extension-project-almost-60-complete-dotr/",
    "title": "'Unstoppable' LRT-1 Cavite Extension Project almost 60% complete--DOTr",
    "summary": "The transport department said the overall progress of the Cavite extension was 58.03 percent as of July 2021.",
    "source": "Manila Bulletin",
    "date": "2021-08-11",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/797127/philippines-japan-sign-addt-l-yen-253-b-loan-package-for-metro-manila-subway/story/",
    "title": "Philippines, Japan sign addt’l ¥253-B loan package for Metro Manila Subway",
    "summary": "The Philippines and Japan signed the exchange of notes on July 27 for a second loan package of 253 billion yen for the subway, the DOTr said.",
    "source": "GMA News",
    "date": "2021-07-28",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2021/07/23/news/national/mrt-7-6093-complete/1808057",
    "title": "MRT-7 60.93% complete",
    "summary": "Transport Secretary Arthur Tugade said MRT-7 was 60.93 percent complete, with trial runs without passengers targeted for April of the next year and full operations by the fourth quarter of 2022.",
    "source": "The Manila Times",
    "date": "2021-07-23",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.bworldonline.com/corporate/2021/06/25/378112/delivery-of-mrt-7-train-cars-expected-this-year/",
    "title": "Delivery of MRT-7 train cars expected this year",
    "summary": "San Miguel Holdings said the MRT-7 train cars had been built and could start arriving in the Philippines within the year.",
    "source": "BusinessWorld",
    "date": "2021-06-25",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2021/05/25/news/regions/lrt-1-cavite-extension-halfway-done/1800459",
    "title": "LRT-1 Cavite extension halfway done",
    "summary": "The transport department announced the Cavite extension was 55.6 percent complete.",
    "source": "The Manila Times",
    "date": "2021-05-25",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://mb.com.ph/2021/05/17/pnr-clark-phase-1-almost-halfway-complete/",
    "title": "PNR Clark Phase 1 almost halfway complete",
    "summary": "Transportation Secretary Arthur Tugade said the Tutuban to Malolos first phase of the PNR Clark project had reached a 45.82 percent overall progress rate.",
    "source": "Manila Bulletin",
    "date": "2021-05-17",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2021/03/09/2082973/pnr-clark-phase-1-2-completion-track-dotr",
    "title": "PNR Clark Phase 1, 2 completion on track – DOTr",
    "summary": "The DOTr said it was fast-tracking PNR Clark Phases 1 and 2, reporting 43 percent overall progress for Tutuban to Malolos and 27.79 percent for Malolos to Clark as of end-January.",
    "source": "The Philippine Star",
    "date": "2021-03-09",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/776681/mrt-7-more-than-halfway-complete-opening-set-in-december-2022/story/",
    "title": "MRT-7 more than halfway complete, opening set in December 2022",
    "summary": "San Miguel said MRT7 civil works were 51.73% complete and electrical and mechanical works 55.31%, and set the opening for December 2022.",
    "source": "GMA News",
    "date": "2021-02-19",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.rappler.com/business/san-miguel-corporation-sets-mrt7-full-operations-december-2022/",
    "title": "SMC sets MRT7 full operations in December 2022",
    "summary": "San Miguel said MRT7 construction was about 54% done and moved full operations to December 2022, with a first test run planned for June 2022. Partial operations had earlier been eyed for the end of 2021.",
    "source": "Rappler",
    "date": "2021-02-19",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.sunstar.com.ph/pampanga/local-news/malolos-clark-railway-project-starts",
    "title": "Malolos-Clark railway project starts",
    "summary": "The DOTr announced the start of the PNR Clark Phase 2 project from Malolos to Clark and reported the segment's overall progress rate as of January 31, 2021.",
    "source": "SunStar",
    "date": "2021-02-13",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2021/02/05/2075548/largest-part-first-tunnel-boring-machine-metro-manila-subway-arrives",
    "title": "Largest part of first tunnel boring machine for Metro Manila subway arrives",
    "summary": "The 74-ton cutter head of the first of six tunnel boring machines for the Valenzuela to North Avenue section arrived in the country.",
    "source": "The Philippine Star",
    "date": "2021-02-05",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://mb.com.ph/2021/02/05/works-for-metro-manila-subway-may-start-soon-as-74-ton-cutter-head-from-japan-arrives",
    "title": "Works for Metro Manila Subway may start soon as 74-ton cutter head from Japan arrives",
    "summary": "The DOTr unveiled the cutter head of the first tunnel boring machine, named Kaunlaran, after it arrived from Japan.",
    "source": "Manila Bulletin",
    "date": "2021-02-05",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2021/01/27/2073441/new-train-cars-lrt-1-cavite-extension-arrive-philippines",
    "title": "New train cars for LRT-1 Cavite extension arrive in the Philippines",
    "summary": "The first train sets meant for the LRT-1 Cavite extension arrived in the Philippines, the line's private operator said.",
    "source": "The Philippine Star",
    "date": "2021-01-27",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://lrmc.ph/2021/01/26/lrmc-welcomes-new-lrt-1-generation-4-trains/",
    "title": "LRMC welcomes new LRT-1 Generation-4 trains",
    "summary": "LRMC said the first of the new Generation-4 train sets arrived in the Philippines on January 18, 2021 and was unveiled on January 26.",
    "source": "Light Rail Manila Corporation",
    "date": "2021-01-26",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://newsinfo.inquirer.net/1392450/dotr-unveils-first-tunnel-boring-machine-for-metro-manila-subway-project",
    "title": "First tunnel boring machine unveiled",
    "source": "Philippine Daily Inquirer",
    "date": "2021",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1488502/dotr-subway-construction-stuck-at-1-operational-by-2027-yet",
    "title": "DOTr on subway construction progress and the 2027 target",
    "source": "Philippine Daily Inquirer",
    "date": "2021",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1152313",
    "title": "MRT-7 trains arriving",
    "source": "Philippine News Agency",
    "date": "2021",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.bworldonline.com/editors-picks/2020/12/22/335515/japan-joint-venture-signs-deal-to-provide-subway-train-cars/",
    "title": "Japan joint venture signs deal to provide subway train cars",
    "summary": "The Sumitomo and J-Trec joint venture signed a contract with the DOTr to supply 240 train cars for phase 1 of the subway.",
    "source": "BusinessWorld",
    "date": "2020-12-22",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.bworldonline.com/corporate/2020/12/15/334061/san-miguel-infuses-more-funds-in-mrt-7-project/",
    "title": "San Miguel infuses more funds in MRT-7 project",
    "summary": "San Miguel Corp. told the stock exchange it put another P147.81 million into its infrastructure unit to fund the MRT-7 project.",
    "source": "BusinessWorld",
    "date": "2020-12-15",
    "category": "funding",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://mb.com.ph/2020/12/12/lrt-1-cavite-partially-operating-in-q4-next-year",
    "title": "LRT 1 Cavite partially operating in Q4 next year",
    "summary": "The transport department said the extension was 50.54 percent complete as of November 30 and aimed for partial operations by the fourth quarter of 2021.",
    "source": "Manila Bulletin",
    "date": "2020-12-12",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/761928/smc-raises-p20b-for-bulacan-airport-mrt7-projects/story/",
    "title": "SMC raises P20B for Bulacan airport, MRT7 projects",
    "summary": "San Miguel Corp. raised P20 billion from a preferred share sale, mainly to fund its Bulacan airport and MRT7 projects.",
    "source": "GMA News",
    "date": "2020-10-29",
    "category": "funding",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.rappler.com/business/dotr-signs-last-deals-malolos-clark-railway/",
    "title": "DOTr inks last 3 deals for Malolos-Clark Railway",
    "summary": "The DOTr signed the last 3 of 5 contracts for the 54-kilometer Malolos-Clark Railway, deals totaling P84.9 billion that cover Malolos, Bulacan to Mabalacat, Pampanga.",
    "source": "Rappler",
    "date": "2020-10-08",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.bworldonline.com/editors-picks/2020/10/08/321726/pnr-malolos-clark-rail-line-construction-to-start-this-quarter/",
    "title": "PNR Malolos-Clark rail line construction to start this quarter",
    "summary": "The DOTr said construction of the Malolos to Clark line would start within the fourth quarter of 2020, and gave completion figures of 40.48% for the Tutuban to Malolos phase, 27.07% for Malolos to Clark and an estimated 20.42% for the Calamba segment.",
    "source": "BusinessWorld",
    "date": "2020-10-08",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2020/10/03/2046748/new-technology-speeds-works-lrt-1-cavite-line",
    "title": "New technology speeds up works in LRT-1 Cavite line",
    "summary": "The transport department said work was being sped up for partial operation the following year, using above-ground launchers to install 203 girders.",
    "source": "The Philippine Star",
    "date": "2020-10-03",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2020/09/29/2045757/dotr-awards-contract-packages-pnr-clark",
    "title": "DOTr awards contract packages for PNR Clark",
    "summary": "The DOTr awarded the three remaining civil works packages for PNR Clark Phase 2, the Malolos to Clark extension, completing the award of all five packages.",
    "source": "The Philippine Star",
    "date": "2020-09-29",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://mb.com.ph/2020/09/07/lrt-1-cavite-extension-project-40-complete/",
    "title": "LRT-1 Cavite Extension project 40% complete",
    "summary": "LRMC said it had completed 40% of the work within its scope since civil works began in September 2019.",
    "source": "Manila Bulletin",
    "date": "2020-09-07",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2020/09/06/2040327/metro-manila-subway-works-still-track-dotr",
    "title": "Metro Manila subway works still on track — DOTr",
    "summary": "Tugade said the DOTr was determined to finish the subway's partial operability section by December 2021 despite the pandemic.",
    "source": "The Philippine Star",
    "date": "2020-09-06",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/philippines/tunnel-boring-machines-metro-manila-subway-arrive-early-2021-dotr/",
    "title": "Tunnel boring machines for Metro Manila subway to arrive in early 2021 – DOTr",
    "summary": "The DOTr said tunnel boring machines for the subway were expected to arrive by January and February 2021, after showing 6 machines in a virtual tour.",
    "source": "Rappler",
    "date": "2020-09-04",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/749461/dotr-inks-p38-b-civil-works-contracts-for-malolos-clark-railway-project/story/",
    "title": "DOTr inks P38-B civil works contracts for Malolos-Clark Railway project",
    "summary": "The DOTr signed two civil works contracts worth around P38 billion for the Malolos-Clark Railway Project, covering 6.5 kilometers of railway with the underground Clark airport station and the 33-hectare Clark depot.",
    "source": "GMA News",
    "date": "2020-08-01",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.bworldonline.com/editors-picks/2020/07/28/307922/j-trec-group-bids-for-subway-train-sets/",
    "title": "J-Trec group bids for subway train sets",
    "summary": "Only the joint venture of Sumitomo and J-Trec submitted a bid to supply train sets for the subway, the DOTr said.",
    "source": "BusinessWorld",
    "date": "2020-07-28",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2020/07/27/business/companies/lrt-1-cavite-extension-almost-halfway-done/746446/",
    "title": "LRT-1 Cavite extension almost halfway done",
    "summary": "The transport department said the Cavite extension was 47.77 percent complete as of July.",
    "source": "The Manila Times",
    "date": "2020-07-27",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://mb.com.ph/2020/07/14/p63-b-mrt-7-now-60-complete/",
    "title": "P63-B MRT-7 now 60% complete",
    "summary": "The transport department announced that MRT-7 was 58.95 percent complete, with construction continuing during the pandemic.",
    "source": "Manila Bulletin",
    "date": "2020-07-14",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.bworldonline.com/editors-picks/2020/06/22/301198/mrt-7-over-51-complete-on-track-for-partial-operations-next-year/",
    "title": "MRT-7 over 51% complete, on track for partial operations next year",
    "summary": "The transport department said MRT-7 reached 51.84% completion in June and was on track for partial operations the next year.",
    "source": "BusinessWorld",
    "date": "2020-06-22",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://bworldonline.com/editors-picks/2020/06/02/297426/govt-adds-more-stations-to-metro-manila-subway/",
    "title": "Gov’t adds more stations to Metro Manila subway",
    "summary": "The DOTr expanded the subway plan to 17 stations, adding East Valenzuela, Lawton, Senate, NAIA Terminal 3 and Bicutan.",
    "source": "BusinessWorld",
    "date": "2020-06-02",
    "category": "planning",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://lrmc.ph/2020/03/10/lrmc-begins-lrt-1-cavite-extension-works-along-cavitex/",
    "title": "LRMC begins LRT-1 Cavite Extension works along CAVITEX",
    "summary": "LRMC said construction of the Cavite extension had reached 36.8% and that pillars were built from Dr. Santos Station to MIA Station.",
    "source": "Light Rail Manila Corporation",
    "date": "2020-03-10",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2020/02/29/1996844/quezon-city-lifts-halt-order-mrt-7-station",
    "title": "Quezon City lifts halt order on MRT-7 station",
    "summary": "Mayor Joy Belmonte said she lifted the February 18 stop order on the MRT-7 Quezon Memorial Circle station after contractors presented a revised design that keeps the view of the memorial clear.",
    "source": "The Philippine Star",
    "date": "2020-02-29",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/727774/qc-lifts-cease-and-desist-order-on-mrt-7-above-ground-construction/story/",
    "title": "QC lifts cease and desist order on MRT-7 above-ground construction",
    "summary": "Quezon City Mayor Joy Belmonte lifted the stop order on the MRT-7 station at the Quezon Memorial Circle after the builders cut the above ground structure from almost 11,000 square meters to 426 square meters.",
    "source": "GMA News",
    "date": "2020-02-28",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://manilastandard.net/news/national/317823/katipunan-subway-alignment-nixed.html",
    "title": "Katipunan subway alignment nixed",
    "summary": "The Quezon City council asked the DOTr to return the subway to its original EDSA alignment instead of the proposed Katipunan route, citing earthquake risk.",
    "source": "Manila Standard",
    "date": "2020-02-21",
    "category": "news",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/252203-san-miguel-open-to-mrt7-design-revision-quezon-city-stops-construction/",
    "title": "San Miguel open to MRT7 redesign as QC stops construction",
    "summary": "After Quezon City's mayor stopped work on the MRT7 station at the Quezon Memorial Circle, San Miguel president Ramon Ang said the company was willing to change the design and that nothing had been built above ground there yet.",
    "source": "Rappler",
    "date": "2020-02-19",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/726565/dotr-underground-construction-of-mrt7-to-continue/story/",
    "title": "DOTr: Underground construction of MRT7 to continue",
    "summary": "The transport department said underground work on MRT7 would continue while it worked with the Quezon City government on the stopped above ground works at the Quezon Memorial Circle station.",
    "source": "GMA News",
    "date": "2020-02-19",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://bworldonline.com/editors-picks/2020/01/29/275567/3-japan-firms-keen-on-manila-subway-contract/",
    "title": "3 Japan firms keen on Manila subway contract",
    "summary": "The DOTr said at least three Japanese firms showed interest in bidding to supply the subway's trains and electrical and mechanical systems.",
    "source": "BusinessWorld",
    "date": "2020-01-29",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2020/01/17/1985356/mrt-7-construction-halfway-complete",
    "title": "MRT-7 construction halfway complete",
    "summary": "The transport department said MRT-7 construction was halfway done at 51 percent and on track to start operations the next year.",
    "source": "The Philippine Star",
    "date": "2020-01-17",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://newsinfo.inquirer.net/1375331/govt-inks-contract-for-240-train-cars",
    "title": "Contract signed for 240 train cars",
    "source": "Philippine Daily Inquirer",
    "date": "2020",
    "category": "funding",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1125375",
    "title": "240 train cars ordered for the subway",
    "source": "Philippine News Agency",
    "date": "2020",
    "category": "funding",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://dotr.gov.ph/55-dotrnews/2272-dotr-realization-of-metro-manila-subway-still-alive-subway-s-tunnelboring-machines-to-start-arriving-by-january-2021.html",
    "title": "DOTr: tunnel boring machines to start arriving by January 2021",
    "source": "Department of Transportation",
    "date": "2020",
    "category": "schedule",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1094217",
    "title": "Underground work on MRT-7 to continue",
    "source": "Philippine News Agency",
    "date": "2020",
    "category": "news",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://gmanetwork.com/news/news/metro/719844/dotr-begins-clearing-partial-operability-site-for-metro-manila-subway/story",
    "title": "DOTr begins clearing 'partial operability' site for Metro Manila subway",
    "summary": "The DOTr began clearing the site of the subway's first section and depot in Valenzuela, and handed checks to affected landowners.",
    "source": "GMA News",
    "date": "2019-12-21",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/nation/247681-metro-manila-subway-construction-clearing-phase",
    "title": "LOOK: Metro Manila Subway construction enters clearing phase",
    "summary": "Clearing works started in Valenzuela City, 10 months after the groundbreaking. The government aimed for partial operations by 2021.",
    "source": "Rappler",
    "date": "2019-12-21",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://lrmc.ph/2019/12/18/lrmc-lauded-by-dotr-for-construction-progress-of-lrt-1-cavite-extension-project/",
    "title": "LRMC lauded by DOTr for construction progress of LRT-1 Cavite Extension project",
    "summary": "LRMC said the pre-cast yard and staging area were finished and the first piers and portals were built after civil works started on September 1, 2019.",
    "source": "Light Rail Manila Corporation",
    "date": "2019-12-18",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://manilastandard.net/business/corporate/312053/smc-wants-to-extend-mrt-line-7-to-bocaue.html",
    "title": "SMC wants to extend MRT Line 7 to Bocaue",
    "summary": "San Miguel president Ramon Ang said the company was in talks to extend MRT 7 from San Jose del Monte to Bocaue, Bulacan.",
    "source": "Manila Standard",
    "date": "2019-12-09",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://bworldonline.com/editors-picks/2019/11/28/266705/mrt-7-clears-key-hurdle/",
    "title": "MRT-7 clears key hurdle",
    "summary": "BusinessWorld reported that MRT-7 cleared a major right of way obstacle when work on its depot began. The problem had forced San Miguel to move the completion date back two years to 2022.",
    "source": "BusinessWorld",
    "date": "2019-11-28",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/716925/mrt7-depot-works-commence-as-qc-court-grants-dotr-smmrt7-writ-of-possession/story/",
    "title": "MRT7 depot works commence as QC court grants DOTr, SMMRT7 writ of possession",
    "summary": "Work on the MRT7 depot in Quezon City started on November 26, 2019 after a Quezon City court gave the transport department and San Miguel's rail unit possession of the land. The department put the project at 49.15% complete as of October 2019.",
    "source": "GMA News",
    "date": "2019-11-27",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/715035/mrt-7-from-qc-to-bulacan-almost-50-complete-dotr/story/",
    "title": "MRT-7 from QC to Bulacan almost 50% complete —DOTr",
    "summary": "The transport department said MRT7 was 49.22 percent complete, with civil works under way on nine of 14 stations.",
    "source": "GMA News",
    "date": "2019-11-11",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/701315/mrt-7-partial-operations-to-happen-in-2021-not-2020-dotr/story/",
    "title": "MRT-7 partial operations to happen in 2021, not 2020 —DOTr",
    "summary": "The transport department moved the start of MRT-7 partial operations from 2020 to the end of 2021, citing right of way problems.",
    "source": "GMA News",
    "date": "2019-07-17",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/701173/dotr-j-trec-sumitomo-sign-pnr-tutuban-malolos-trains-contract/story/",
    "title": "DOTr, J-Trec-Sumitomo sign PNR Tutuban-Malolos trains contract",
    "summary": "The DOTr and the joint venture of Japan Transport Engineering Co. and Sumitomo Corp. signed a P12.1-billion contract for 13 eight-car train sets for the Tutuban to Malolos line, with first delivery targeted for the third quarter of 2021.",
    "source": "GMA News",
    "date": "2019-07-16",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.adb.org/news/philippines-adb-sign-loan-milestone-malolos-clark-railway-project",
    "title": "Philippines, ADB Sign Loan for Milestone Malolos–Clark Railway Project",
    "summary": "The Philippines and the Asian Development Bank signed a $1.3 billion loan, the first tranche of a $2.75 billion facility for the Malolos-Clark Railway Project, in a ceremony witnessed by President Duterte.",
    "source": "Asian Development Bank",
    "date": "2019-07-11",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2019/05/24/1920305/metro-manila-subway-drilling-works-start-2020",
    "title": "Metro Manila Subway drilling works start in 2020",
    "summary": "Tugade said actual drilling for the subway would start in 2020, and that the first three stations would be completed by 2022.",
    "source": "The Philippine Star",
    "date": "2019-05-24",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.adb.org/news/adb-approves-275-billion-support-malolos-clark-railway-project",
    "title": "ADB Approves $2.75 Billion Support for Malolos–Clark Railway Project",
    "summary": "The Asian Development Bank approved up to $2.75 billion for the 53.1-kilometer Malolos-Clark railway, with JICA co-financing the trains and railway systems.",
    "source": "Asian Development Bank",
    "date": "2019-05-23",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/695159/dmci-japanese-partner-bag-p54-b-contract-for-north-south-commuter-railway-project/story/",
    "title": "DMCI, Japanese partner bag P54-B contract for North-South Commuter Railway project",
    "summary": "DMCI and its Japanese partner Taisei Corp. were awarded the P54-billion contract to build the first phase of the North-South Commuter Railway from Malolos to Tutuban, designed to be completed in 42 months.",
    "source": "GMA News",
    "date": "2019-05-21",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.rappler.com/business/229873-lrt1-cavite-extension-construction-full-steam-ahead-may-2019/",
    "title": "Construction of LRT1 Cavite extension ‘full steam ahead’",
    "summary": "The transport department held a ceremony to mark the start of construction and said the first five stations were expected to open by the fourth quarter of 2021.",
    "source": "Rappler",
    "date": "2019-05-07",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.railwaygazette.com/projects-and-planning/main-work-begins-on-manila-metro-extension/48475.article",
    "title": "Main work begins on Manila metro extension",
    "summary": "Main works on the 11.7-kilometer extension of Line 1 to Bacoor were launched at a ceremony, with completion expected in the final quarter of 2021.",
    "source": "Railway Gazette International",
    "date": "2019-05-07",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/693485/lrt1-cavite-extension-construction-to-start-tuesday/story/",
    "title": "LRT1 Cavite extension construction to start Tuesday",
    "summary": "The transport department said actual construction of the LRT-1 Cavite extension would begin on May 7, and that the May 2017 groundbreaking had only marked pre-construction work.",
    "source": "GMA News",
    "date": "2019-05-06",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.rappler.com/business/224469-construction-metro-manila-subway-begins-february-2019/",
    "title": "Construction of Metro Manila Subway begins",
    "summary": "Officials held the groundbreaking for the subway in Valenzuela City. It had first been targeted for December 2018.",
    "source": "Rappler",
    "date": "2019-02-27",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/686301/dotr-breaks-ground-for-metro-manila-subway-project/story/",
    "title": "DOTr breaks ground for Metro Manila Subway project",
    "summary": "The subway broke ground in a ceremony in Valenzuela City after the event had been reset several times.",
    "source": "GMA News",
    "date": "2019-02-27",
    "category": "progress",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2019/02/25/1896439/japan-filipino-consortium-bags-metro-manila-subway-project",
    "title": "Japan-Filipino consortium bags Metro Manila subway project",
    "summary": "A Japanese and Filipino consortium of Shimizu, Fujita, Takenaka Civil Engineering and EEI won the contract to design and build the first three stations of the subway.",
    "source": "The Philippine Star",
    "date": "2019-02-25",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2019/02/25/1896418/lrt-1-cavite-extension-construction-start-april",
    "title": "LRT-1 Cavite extension construction to start April",
    "summary": "The transport department said construction of the LRT-1 Cavite extension would start in April, moved from the earlier first-quarter target.",
    "source": "The Philippine Star",
    "date": "2019-02-25",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.rappler.com/business/224251-dotr-signs-deal-metro-manila-subway-stations/",
    "title": "DOTr signs deal for Metro Manila Subway’s first 3 stations",
    "summary": "The DOTr signed the design-and-build contract for the first 3 stations with a joint venture of Shimizu, Fujita, Takenaka Civil Engineering and EEI. It aims to have the stations running by 2022.",
    "source": "Rappler",
    "date": "2019-02-24",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/685723/dotr-sets-ultimate-groundbreaking-date-for-metro-manila-subway-on-feb-27/story/",
    "title": "DOTr sets ultimate groundbreaking date for Metro Manila Subway on Feb. 27",
    "summary": "The DOTr set the subway groundbreaking for Feb. 27 after it had been reset several times. The whole system was targeted for completion in 2025.",
    "source": "GMA News",
    "date": "2019-02-21",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2019/02/15/1893943/ground-broken-pnr-clark-phase-1",
    "title": "Ground broken for PNR Clark Phase 1",
    "summary": "Construction of PNR Clark Phase 1 from Tutuban to Malolos officially began with a groundbreaking led by Transportation Secretary Arthur Tugade, with operations then targeted for 2021.",
    "source": "The Philippine Star",
    "date": "2019-02-15",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.rappler.com/business/221610-philippines-japan-sign-loan-deal-north-south-railway/",
    "title": "Philippines, Japan sign $1.54-billion loan deal on North-South Railway",
    "summary": "The Philippines and Japan signed an P80.47-billion loan agreement, the first tranche for the North-South Commuter Railway extension project toward Clark and Calamba.",
    "source": "Rappler",
    "date": "2019-01-22",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://business.inquirer.net/281164/p393-b-metro-manila-subway-is-project-of-the-century-for-ph",
    "title": "Feature on the subway as a \"project of the century\"",
    "source": "Philippine Daily Inquirer",
    "date": "2019",
    "category": "news",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1090594/metro-manila-subway-project-finally-gets-underway",
    "title": "Groundbreaking of the subway",
    "source": "Philippine Daily Inquirer",
    "date": "2019",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1089469/dotr-inks-deal-for-metro-manila-subways-first-3-stations",
    "title": "Contract signed for the subway's first three stations",
    "source": "Philippine Daily Inquirer",
    "date": "2019",
    "category": "funding",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://dotr.gov.ph/55-dotrnews/777-the-incredible-metro-manila-subway-breaks-ground-today.html",
    "title": "Official DOTr release on the subway groundbreaking",
    "source": "Department of Transportation",
    "date": "2019",
    "category": "progress",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/269931/lrt-1-extension-project-set-to-start",
    "title": "LRT-1 extension project set to start",
    "source": "Philippine Daily Inquirer",
    "date": "2019",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1082596",
    "title": "Right-of-way status of the extension",
    "source": "Philippine News Agency",
    "date": "2019",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://interaksyon.philstar.com/trends-spotlights/2018/12/28/141316/story-behind-metro-manila-subway-and-the-45-years-since-its-first-proposal/",
    "title": "Story behind Metro Manila Subway and the 45 years since its first proposal",
    "summary": "A look back at the subway idea, first proposed in 1973, as the DOTr announced construction would start in January 2019 after the December 2018 groundbreaking was moved.",
    "source": "The Philippine Star",
    "date": "2018-12-28",
    "category": "news",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/679616/groundbreaking-for-manila-subway-delayed-to-mid-january-tugade/story/",
    "title": "Groundbreaking for Manila Subway delayed to mid-January —Tugade",
    "summary": "The DOTr said the subway groundbreaking, earlier set for December 19, 2018, was moved to mid-January because the people involved were not available.",
    "source": "GMA News",
    "date": "2018-12-27",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2018/12/03/1873622/lrt-1-cavite-extension-may-be-delayed-anew",
    "title": "LRT-1 Cavite extension may be delayed anew",
    "summary": "LRMC's president said the start of Cavite extension construction may be delayed again, citing about P400 million in lost revenue in 2018 from the stalled fare increase.",
    "source": "The Philippine Star",
    "date": "2018-12-03",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://businessmirror.com.ph/2018/11/22/government-awards-p11-billion-subway-contract-to-japanese-group/",
    "title": "Consultant contract for the subway awarded to a Japanese group",
    "source": "BusinessMirror",
    "date": "2018-11-22",
    "category": "funding",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/675537/japanese-consortium-bags-p11-b-contract-to-build-metro-manila-subway/story/",
    "title": "Japanese consortium bags P11-B contract to build Metro Manila Subway",
    "summary": "Budget Secretary Benjamin Diokno said OCGlobal, a consortium of six Japanese firms, was awarded a P11-billion contract for the subway.",
    "source": "GMA News",
    "date": "2018-11-21",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.bworldonline.com/editors-picks/2018/11/09/198223/neda-icc-cabcom-approves-increase-in-north-south-commuter-railway-project-cost/",
    "title": "NEDA ICC-CabCom approves increase in North-South Commuter Railway project cost",
    "summary": "NEDA's Investment Coordination Committee approved raising the North-South Commuter Railway's total cost to P777.551 billion from P440.881 billion, covering a 147-kilometer elevated line with 36 stations from Clark to Calamba.",
    "source": "BusinessWorld",
    "date": "2018-11-09",
    "category": "planning",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.rappler.com/business/215666-metro-manila-subway-groundbreaking-december-2018/",
    "title": "DOTr targets Metro Manila Subway groundbreaking by December 2018",
    "summary": "Transport officials were fast-tracking the choice of a contractor so the subway could break ground in December 2018. Tugade said it could slip to January if equipment delivery was delayed.",
    "source": "Rappler",
    "date": "2018-10-31",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.bworldonline.com/economy/2018/09/02/184489/adb-approves-malolos-clark-rail-assistance-package/",
    "title": "ADB approves Malolos-Clark rail assistance package",
    "summary": "The Asian Development Bank approved a $2-million technical assistance grant to help the government prepare and manage the Malolos-Clark railway project.",
    "source": "BusinessWorld",
    "date": "2018-09-02",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.bworldonline.com/editors-picks/2018/08/31/184114/lrmc-to-push-through-with-cavite-extension-despite-fare-hike-delay/",
    "title": "LRMC to push through with Cavite extension despite fare hike delay",
    "summary": "LRMC said it would go ahead with building the Cavite extension even if its requested fare increase is delayed, and that it had issued the notice to proceed to its contractor.",
    "source": "BusinessWorld",
    "date": "2018-08-31",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://rappler.com/business/right-of-way-issues-delay-mrt7-completion",
    "title": "Right-of-way issues may delay MRT7 completion",
    "summary": "Transport officials said MRT7 could be delayed after a court raised the value of the 33-hectare depot lot in San Jose del Monte from P200 to P1,800 per square meter. The department was appealing the ruling.",
    "source": "Rappler",
    "date": "2018-08-08",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://bworldonline.com/editors-picks/2018/08/07/178682/right-of-way-issue-hounds-mrt-7/",
    "title": "Right-of-way issue hounds MRT 7",
    "summary": "BusinessWorld reported that MRT-7 could be delayed by right of way questions over the planned depot site in San Jose del Monte, Bulacan, citing a letter from San Miguel's rail unit to the transport secretary.",
    "source": "BusinessWorld",
    "date": "2018-08-07",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/660047/coa-unable-to-assess-concession-agreement-covering-p65-b-lrt1-cavite-extension/story/",
    "title": "COA unable to assess concession agreement covering P65-B LRT1 Cavite extension",
    "summary": "The Commission on Audit said it could not finish reviewing the 2014 LRT-1 Cavite extension concession agreement because supporting documents were missing.",
    "source": "GMA News",
    "date": "2018-07-11",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/654181/right-of-way-issues-for-phase-1-of-lrt1-cavite-extension-70-80-completed-lrmc/story/",
    "title": "Right-of-way issues for phase 1 of LRT1 Cavite extension 70-80% completed —LRMC",
    "summary": "LRMC said right-of-way for the first five stations was around 70 to 80 percent complete and that civil works would start later in 2018.",
    "source": "GMA News",
    "date": "2018-05-22",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/647818/govt-to-commercialize-mega-manila-subway-to-pay-off-loans-from-japan/story/",
    "title": "Gov’t to commercialize Mega Manila Subway to pay off loans from Japan",
    "summary": "The finance secretary said the government plans retail spaces and other commercial use of the subway to help pay off the JICA loan. JICA loans will cover 73 percent of the project cost.",
    "source": "GMA News",
    "date": "2018-03-25",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.bworldonline.com/editors-picks/2018/03/17/142472/govt-signs-935-m-jica-loan-subway-phase/",
    "title": "Gov’t signs $935-M JICA loan for subway phase I",
    "summary": "The Philippines and JICA signed the first tranche of the subway loan, worth 104.53 billion yen or $935 million, payable in 40 years with a 12-year grace period.",
    "source": "BusinessWorld",
    "date": "2018-03-17",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/198315-metro-manila-subway-loan-signed/",
    "title": "PH, Japan sign P51-B loan deal for phase 1 of Metro Manila Subway",
    "summary": "The Philippines and Japan signed the first loan agreement for phase 1 of the subway, which covers 30 kilometers of underground railway with 14 stations from Mindanao Avenue to NAIA.",
    "source": "Rappler",
    "date": "2018-03-16",
    "category": "funding",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://interaksyon.philstar.com/breaking-news/2018/02/23/120943/traffic-woes-costing-ph-p3-5b-daily-but-q3-rollout-of-metro-subway-project-seen-to-ease-crisis/",
    "title": "Traffic woes costing PH P3.5B daily, but Q3 rollout of metro subway project seen to ease crisis",
    "summary": "The government expected to roll out the subway project in the third quarter of 2018 after JICA completed the feasibility study. Tugade said the line would be completed by 2025.",
    "source": "The Philippine Star",
    "date": "2018-02-23",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/195011-lrt1-cavite-extension-start-construction-mid-2018/",
    "title": "Construction of LRT1 Cavite extension to start mid-2018",
    "summary": "LRMC's president said construction of the Cavite extension could start by the middle of 2018 after the company signed a construction contract with Bouygues.",
    "source": "Rappler",
    "date": "2018-02-01",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.rappler.com/philippines/193536-heavy-traffic-quezon-city-caloocan-mrt-7-construction/",
    "title": "Heavy traffic expected in parts of QC, Caloocan due to MRT7 construction",
    "summary": "The MRT-7 traffic task force warned of heavy traffic in parts of Quezon City as rail track installation toward the Quezon Memorial Circle station and other works were set to begin on January 15.",
    "source": "Rappler",
    "date": "2018-01-13",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2018/01/06/1774957/dotr-groundbreaks-manila-clark-rail-project",
    "title": "DOTr groundbreaks Manila -Clark rail project",
    "summary": "The DOTr started pre-construction work such as site clearing and utility relocation for the first phase of the Manila to Clark railway after a groundbreaking in Marilao, Bulacan.",
    "source": "The Philippine Star",
    "date": "2018-01-06",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://interaksyon.philstar.com/breaking-news/2018/01/05/115625/train-to-bulacan-dotr-breaks-ground-for-tutuban-malolos-segment-of-pnr-clark-project/",
    "title": "TRAIN TO BULACAN | DOTr breaks ground for Tutuban-Malolos segment of PNR Clark project",
    "summary": "The DOTr held a groundbreaking in Marilao, Bulacan for advance construction work on the Tutuban to Malolos first phase of the PNR Clark railway.",
    "source": "The Philippine Star",
    "date": "2018-01-05",
    "category": "progress",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.pna.gov.ph/articles/1036148",
    "title": "Target for the start of extension works",
    "source": "Philippine News Agency",
    "date": "2018",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://bworldonline.com/editors-picks/2017/12/02/85725/dotr-signs-contracts-pnr-lrt-1-extension-projects/",
    "title": "DOTr signs contracts for PNR, LRT-1 extension projects",
    "summary": "The DOTr signed a consulting contract with the NSTRen Consortium led by Oriental Consultants Global for PNR Clark Phase 1 from Tutuban to Malolos, with groundbreaking expected by year-end or January.",
    "source": "BusinessWorld",
    "date": "2017-12-02",
    "category": "funding",
    "lines": [
     "nscr",
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2017/12/01/1764273/dotr-seals-deal-new-trains-lrt-1",
    "title": "DoTr seals deal for new trains for LRT-1",
    "summary": "The transport department signed a contract with Mitsubishi Corp. for 120 light rail vehicles to be used for the LRT-1 extension to Bacoor, Cavite.",
    "source": "The Philippine Star",
    "date": "2017-12-01",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.rappler.com/business/187551-philippines-dotr-bcda-end-dispute-china-sinomach-northrail/",
    "title": "PH gov’t ends dispute with China’s Sinomach over Northrail project",
    "summary": "The DOTr and BCDA announced an out-of-court settlement with China's Sinomach over the dropped Northrail project, ending international arbitration and sparing the government a potential P5-billion obligation.",
    "source": "Rappler",
    "date": "2017-11-06",
    "category": "news",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.rappler.com/business/mrt-lrt-common-station-groundbreaking",
    "title": "Construction of MRT-LRT common station finally begins",
    "summary": "Construction began on the common station in Quezon City that will connect MRT7 with MRT3 and LRT1. The transport department aimed to finish it in about two and a half years.",
    "source": "Rappler",
    "date": "2017-09-29",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2017/09/14/business/neda-board-approves-metro-manila-subway/350570/",
    "title": "NEDA Board approves Metro Manila subway",
    "summary": "The NEDA Board approved the P355.58-billion Metro Manila Subway Project, to be financed by Japanese official development assistance. The DOTr said it wanted the subway partially open by 2022 and fully operational by 2025.",
    "source": "The Manila Times",
    "date": "2017-09-14",
    "category": "planning",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/625567/neda-board-approves-manila-subway-pnr-south-rail-projects/story/",
    "title": "NEDA Board approves Manila subway, PNR South Rail projects",
    "summary": "The NEDA Board approved the P355.5-billion Metro Manila Subway and the P124-billion PNR Tutuban to Los Baños South Commuter Line, clearing the DOTr to start implementing them.",
    "source": "GMA News",
    "date": "2017-09-12",
    "category": "planning",
    "lines": [
     "nscr",
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/181950-neda-board-approval-metro-manila-subway-pnr-railways/",
    "title": "NEDA Board approves Metro Manila Subway, longest railway",
    "summary": "The NEDA Board approved the Metro Manila Subway. The DOTr said groundbreaking was set for the 4th quarter of 2018 and target completion was 2025.",
    "source": "Rappler",
    "date": "2017-09-12",
    "category": "planning",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/181318-neda-metro-manila-subway-project-extension-naia/",
    "title": "$7-B Metro Manila subway to be extended to NAIA",
    "summary": "The subway proposal, now with an extension to NAIA, went to the President for final approval. Its cost rose to $7 billion from an earlier projection of $4.4 billion.",
    "source": "Rappler",
    "date": "2017-09-06",
    "category": "planning",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2017/09/06/1736430/neda-oks-p3556-b-metro-manila-subway-project",
    "title": "NEDA OKs P355.6-B Metro Manila subway project",
    "summary": "The NEDA Investment Coordination Committee approved the first phase of the subway at P355.6 billion, up from the original P227 billion, after the DOTr recommended extending it to NAIA.",
    "source": "The Philippine Star",
    "date": "2017-09-06",
    "category": "planning",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2017/09/03/1735474/lrt-1-awaits-notice-secure-new-trains",
    "title": "LRT 1 awaits notice to secure new trains",
    "summary": "LRMC's president said he expected the notice to proceed for new LRT-1 trains by mid-November, after bidders Marubeni-Rotem and Mitsubishi-CAF submitted financial proposals.",
    "source": "The Philippine Star",
    "date": "2017-09-03",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/metro/621891/traffic-starts-to-build-up-on-commonwealth-as-mrt-7-construction-starts/story/",
    "title": "Traffic starts to build up on Commonwealth as MRT-7 construction starts",
    "summary": "Traffic built up on Commonwealth Avenue in Quezon City as lanes were closed for MRT-7 construction between University Avenue and Central Avenue.",
    "source": "GMA News",
    "date": "2017-08-15",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.rappler.com/business/174158-major-railways-national-transport-policy-neda-board-approval/",
    "title": "Major railways, national transport policy get NEDA Board approval",
    "summary": "The NEDA Board chaired by President Duterte approved 11 projects including the P211.43-billion Malolos-Clark Railway Project, a commuter and airport express line to be funded by JICA.",
    "source": "Rappler",
    "date": "2017-06-28",
    "category": "planning",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://interaksyon.philstar.com/breaking-news/2017/06/17/79770/jica-starts-moving-on-phs-first-subway-system/",
    "title": "JICA starts moving on PH’s first subway system",
    "summary": "JICA presented updates on the subway feasibility study at a steering committee meeting led by the transport secretary. The alignment originally had 13 stations from Mindanao Avenue to FTI Taguig, and Tugade proposed extending it to NAIA.",
    "source": "The Philippine Star",
    "date": "2017-06-17",
    "category": "planning",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2017/06/16/1710660/dotr-plans-extend-mega-manila-subway",
    "title": "DOTr plans to extend Mega Manila Subway",
    "summary": "The DOTr said Transport Secretary Arthur Tugade proposed to JICA that the Mega Manila Subway be extended all the way to NAIA.",
    "source": "The Philippine Star",
    "date": "2017-06-16",
    "category": "planning",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/nation/173143-metro-manila-subway-tugade-run-before-completion/",
    "title": "Metro Manila subway operations ‘can begin’ even before entire line done",
    "summary": "The DOTr said the planned subway can begin partial operations in 2022, as soon as two stations are built, without waiting for the whole line.",
    "source": "Rappler",
    "date": "2017-06-16",
    "category": "schedule",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://manilastandard.net/business/corporate/238838/smc-to-finish-mrt-7-by-2019.html",
    "title": "SMC to finish MRT 7 by 2019",
    "summary": "San Miguel president Ramon Ang said MRT 7 was expected to be finished by 2019 despite some delays in the handover of right of way.",
    "source": "Manila Standard",
    "date": "2017-06-09",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://lrmc.ph/2017/05/04/lrmc-breaks-ground-on-lrt-1-cavite-extension-project/",
    "title": "LRMC breaks ground on LRT-1 Cavite Extension project",
    "summary": "LRMC broke ground for pre-construction work on the 11.7-kilometer LRT-1 Cavite extension, which will have eight stations in Parañaque, Las Piñas and Cavite.",
    "source": "Light Rail Manila Corporation",
    "date": "2017-05-04",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/609544/dotr-lrmc-break-ground-for-lrt-1-cavite-extension-project/story/",
    "title": "DOTr, LRMC break ground for LRT-1 Cavite extension project",
    "summary": "The transport department and LRMC held the groundbreaking for the LRT-1 Cavite extension, which will add eight stations through Parañaque, Las Piñas and Bacoor.",
    "source": "GMA News",
    "date": "2017-05-04",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://businessmirror.com.ph/2017/04/18/phl-japan-expected-to-sign-p227-billion-manila-subway-loan-in-november/",
    "title": "Philippines and Japan expected to sign the subway loan",
    "source": "BusinessMirror",
    "date": "2017-04-18",
    "category": "funding",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/business/2017/03/02/1675895/smc-seeks-mrt-7-funding",
    "title": "SMC seeks MRT-7 funding",
    "summary": "San Miguel said it was in talks with local and foreign banks to borrow 70 percent of the $1.6 billion cost of MRT-7, with the remaining 30 percent to come from its own money.",
    "source": "The Philippine Star",
    "date": "2017-03-02",
    "category": "funding",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2017/02/23/1673985/malolos-tutuban-railway-project-start-2019",
    "title": "Malolos-Tutuban railway project to start in 2019",
    "summary": "The DOTr said construction of the Malolos to Tutuban commuter railway was scheduled to start in the first half of 2019, with the detailed design to be finished within 2017 and operations expected between 2021 and 2022.",
    "source": "The Philippine Star",
    "date": "2017-02-23",
    "category": "schedule",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.rappler.com/business/160610-lrt1-cavite-extension-lrmc-february/",
    "title": "LRT1 operator to start Cavite extension in late February",
    "summary": "LRMC's president said the company would break ground on the Cavite extension in late February or early March, using a permit to enter instead of waiting for a full notice to proceed.",
    "source": "Rappler",
    "date": "2017-02-06",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://business.inquirer.net/226714/mega-manila-subway-project-study-completion",
    "title": "JICA study on the subway nearing completion",
    "source": "Philippine Daily Inquirer",
    "date": "2017",
    "category": "planning",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1009398",
    "title": "NEDA Board approval of the subway",
    "source": "Philippine News Agency",
    "date": "2017",
    "category": "planning",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://neda.gov.ph/neda-board-approves-metro-manila-subway-and-four-new-projects/",
    "title": "NEDA Board approves the Metro Manila Subway (official release)",
    "source": "NEDA",
    "date": "2017",
    "category": "planning",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.neda.gov.ph/neda-icc-cabcom-approves-metro-manila-subway-phase-i-2-other-projects/",
    "title": "NEDA ICC-CabCom approves the subway Phase 1 (official release)",
    "source": "NEDA",
    "date": "2017",
    "category": "planning",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/241116/lrt-1-get-new-train-cars-japans-mitsubishi",
    "title": "LRT-1 to get new train cars from Japan's Mitsubishi",
    "source": "Philippine Daily Inquirer",
    "date": "2017",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www2.jica.go.jp/en/evaluation/pdf/2017_PH-P267_1_f.pdf",
    "title": "JICA ex-ante evaluation of the Metro Manila Subway Project (PDF)",
    "source": "JICA",
    "date": "2017",
    "category": "planning",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/business/2016/12/17/1654081/govt-complete-northrail-project-within-dutertes-term",
    "title": "Gov’t to complete NorthRail project within Duterte’s term",
    "summary": "BCDA chief Vince Dizon said the government planned to finish the Manila to Clark railway, the old Northrail project, within President Duterte's term despite an ongoing arbitration case.",
    "source": "The Philippine Star",
    "date": "2016-12-17",
    "category": "schedule",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://rappler.com/business/south-line-north-south-railway-neda",
    "title": "Duterte gov’t calls off auction for South Line of North-South Railway",
    "summary": "Budget Secretary Benjamin Diokno said the Duterte administration called off the PPP auction for the South Line of the North-South Railway Project and would finance it instead through development loans from China or Japan.",
    "source": "Rappler",
    "date": "2016-11-17",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/147475-lrt-mrt-common-station-sm-north-trinoma-dotr/",
    "title": "Deal reached: LRT-MRT common station between SM North, TriNoma",
    "summary": "The transport department said the common station that MRT7 will share with LRT1 and MRT3 would be built between SM North EDSA and TriNoma, under a compromise deal meant to end the long dispute that had held back MRT7.",
    "source": "Rappler",
    "date": "2016-09-27",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2016/07/06/1599850/smc-gets-majority-stake-mrt-7",
    "title": "SMC gets majority stake in MRT-7",
    "summary": "San Miguel told the stock exchange it had completed buying the remaining 49 percent of Universal LRT Corp. BVI, taking full ownership of the MRT 7 project for $100 million.",
    "source": "The Philippine Star",
    "date": "2016-07-06",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/138738-san-miguel-corporation-acquisition-mrt7/",
    "title": "San Miguel buys out partner in $1.6B MRT7 project",
    "summary": "San Miguel Corp. bought the remaining 49% stake held by businessman Salvador Zamora in the MRT7 project for $100 million, giving it full ownership of the company building the line.",
    "source": "Rappler",
    "date": "2016-07-05",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.railwaygazette.com/manila-metro-line-7-breaks-ground/42391.article",
    "title": "Manila metro Line 7 breaks ground",
    "summary": "Railway Gazette reported the groundbreaking for MRT7 at Quezon Memorial Circle, with EEI doing the construction and Hyundai Rotem supplying the systems and trains.",
    "source": "Railway Gazette International",
    "date": "2016-04-21",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2016/04/20/news/top-stories/aquino-breaks-ground-for-mrt-7/257316",
    "title": "Aquino breaks ground for MRT 7",
    "summary": "President Benigno Aquino III led the groundbreaking for MRT 7 at the Quezon Memorial Circle. He said the project took long because the government had to study it first.",
    "source": "The Manila Times",
    "date": "2016-04-20",
    "category": "progress",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.officialgazette.gov.ph/2016/04/20/construction-mrt-line-7-begins/",
    "title": "Official Gazette: construction of MRT Line 7 begins",
    "source": "Official Gazette",
    "date": "2016-04-20",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/business/2016/04/19/1574637/lrt-1-cavite-extension-likely-miss-2020-target",
    "title": "LRT-1 Cavite extension likely to miss 2020 target",
    "summary": "Metro Pacific's president said the LRT-1 Cavite extension would likely miss its 2020 completion target because of right-of-way problems and the failed bidding for new trains.",
    "source": "The Philippine Star",
    "date": "2016-04-19",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/129485-smc-mass-rail-transit-mrt7/",
    "title": "San Miguel Corp forms new company for MRT7",
    "summary": "San Miguel Corp. set up a new company, SMC Mass Rail Transit 7 Inc., to hold its stake in the MRT7 project ahead of the groundbreaking.",
    "source": "Rappler",
    "date": "2016-04-14",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/123287-mrt7-right-of-way-san-miguel/",
    "title": "Right-of-way acquisition for MRT7: Zero",
    "summary": "Rappler reported that the government had not yet handed over any of the right of way San Miguel's group needed to start building MRT7, even after the financing was settled.",
    "source": "Rappler",
    "date": "2016-02-22",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://lrmc.ph/2016/02/18/lrmc-seals-p24b-loan-agreement-for-lrt-1-cavite-extension/",
    "title": "LRMC seals P24B loan agreement for LRT-1 Cavite extension",
    "summary": "LRMC said it signed a P24-billion, 15-year loan agreement for the LRT-1 Cavite extension with Metrobank, Security Bank and RCBC.",
    "source": "Light Rail Manila Corporation",
    "date": "2016-02-18",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/555365/mrt-7-concessionaire-ready-to-break-ground/story/",
    "title": "MRT-7 concessionaire ready to break ground",
    "summary": "San Miguel's Universal LRT Corp. said it had met the financing requirements of the MRT-7 concession agreement by submitting bank commitments to the transport department, and was preparing to break ground.",
    "source": "GMA News",
    "date": "2016-02-15",
    "category": "funding",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/122572-mrt7-groundbreaking-san-miguel-ulc/",
    "title": "After 7 years, San Miguel unit to start building MRT7",
    "summary": "San Miguel-backed Universal LRT Corp. said it had reached financial closure for MRT7 after more than seven years of delay, and planned to start building in February.",
    "source": "Rappler",
    "date": "2016-02-15",
    "category": "funding",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/554969/lrmc-gets-p24b-loan-for-lrt-1-cavite-extension-deal/story/",
    "title": "LRMC gets P24B loan for LRT-1 Cavite extension deal",
    "summary": "Light Rail Manila Corp. signed a loan to finance the LRT-1 Cavite extension and the rehabilitation of the existing line, along with the engineering, procurement and construction agreement for the extension.",
    "source": "GMA News",
    "date": "2016-02-12",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/119178-lrt1-cavite-extension-compensation-ayala/",
    "title": "Government to pay contractor P1.8B for unmet obligations",
    "summary": "An official of the concessionaire said the government was paying the LRT-1 Cavite extension winner P1.8 billion for delays and unmet contract obligations. The PPP Center said the amount was not yet final.",
    "source": "Rappler",
    "date": "2016-01-15",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/549283/pnoy-s-vow-to-be-run-over-by-a-train-shouldn-t-be-taken-literally-palace/story/",
    "title": "PNoy’s vow to be run over by a train shouldn’t be taken literally —Palace",
    "summary": "At the end of 2015, the year President Aquino had promised the LRT-1 Cavite extension would be done, the operator said there were no new developments because the notice to proceed had not been issued.",
    "source": "GMA News",
    "date": "2015-12-28",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.officialgazette.gov.ph/2015/12/01/new-north-south-railway-set/",
    "title": "Official Gazette: new North-South Railway set",
    "source": "Official Gazette",
    "date": "2015-12-01",
    "category": "planning",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/business/2015/11/29/1527238/jica-funding-eyed-south-line-north-south-rail-project",
    "title": "JICA funding eyed for south line of North-South rail project",
    "summary": "Transport Secretary Joseph Abaya said the government was considering asking JICA to also help fund the south line of the North-South Railway project after securing the loan for the first phase.",
    "source": "The Philippine Star",
    "date": "2015-11-29",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/546028/phl-japan-sign-loan-agreement-for-p93-b-tutuban-malolos-railway/story/",
    "title": "PHL, Japan sign loan agreement for P93-B Tutuban-Malolos railway",
    "summary": "Finance Secretary Cesar Purisima and JICA formally signed the loan agreement of ¥241.991 billion, about P93.457 billion, for the first phase of the commuter railway from Malolos to Tutuban.",
    "source": "GMA News",
    "date": "2015-11-27",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2015/11/20/1524085/connecting-tutuban-and-malolos-japan-lends-2-b-railway-project",
    "title": "Connecting Tutuban and Malolos, Japan lends $2 B for railway project",
    "summary": "The Philippines and Japan signed a $2-billion loan for the 36.7-kilometer North-South Commuter Railway between Tutuban and Malolos, which the Department of Foreign Affairs called Japan's largest for a single project in the country.",
    "source": "The Philippine Star",
    "date": "2015-11-20",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/112246-poe-mrt7-lrt-mrt-common-station-status/",
    "title": "Poe grills DOTC officials over MRT7, LRT-MRT common station",
    "summary": "At a Senate hearing, Senator Grace Poe questioned transport officials about the status of MRT7 and the common station dispute that was delaying it.",
    "source": "Rappler",
    "date": "2015-11-09",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/543698/mrt-7-construction-remains-uncertain-dotc/story/",
    "title": "MRT-7 construction remains uncertain – DOTC",
    "summary": "Transport Secretary Joseph Emilio Abaya told a Senate hearing that MRT-7 was still uncertain. He blamed the unresolved common station issue and financing questions on the builder's side for the delay.",
    "source": "GMA News",
    "date": "2015-11-09",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/540907/only-japanese-firms-may-bid-for-lrt-1-train-supply-deal-dotc/story/",
    "title": "Only Japanese firms may bid for LRT-1 train supply deal – DOTC",
    "summary": "The government opened bidding for 120 new LRT-1 coaches, timed for the extension to Bacoor, Cavite. Only Japanese-led groups may bid because a JICA loan funds the purchase.",
    "source": "GMA News",
    "date": "2015-10-16",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/536808/private-concessionaire-takes-over-lrt-1-o-amp-m/story/",
    "title": "Private concessionaire takes over LRT-1 O&M",
    "summary": "Light Rail Manila Corp. took over the operations, maintenance and extension works of LRT-1 on Saturday, September 12.",
    "source": "GMA News",
    "date": "2015-09-14",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://rappler.com/business/industries/208-infrastructure/99395-philippines-bidding-north-south-railway",
    "title": "PH bids out biggest PPP: P171-B North-South railway deal",
    "summary": "The government opened bidding for the P170.7-billion South Line of the North-South Railway Project, a PPP covering commuter lines south from Tutuban and a long-haul line to Bicol.",
    "source": "Rappler",
    "date": "2015-07-15",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/504714/metro-manila-subway-master-plan-set-for-2015-completion/story/",
    "title": "Metro Manila subway master plan set for 2015 completion",
    "summary": "The DPWH said it expects to finish the master plan for a Metro Manila subway within the year. The proposed Mega Manila Subway Line is part of the JICA transport roadmap.",
    "source": "GMA News",
    "date": "2015-06-16",
    "category": "planning",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/96456-mega-manila-subway-edsa-masterplan-2015-deadline/",
    "title": "Gov’t pursuing Mega Manila subway line along EDSA",
    "summary": "The public works department said the study on a proposed Mega Manila subway line to help decongest EDSA should be completed within the year.",
    "source": "Rappler",
    "date": "2015-06-15",
    "category": "planning",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/94267-san-miguel-lrt-mrt-common-station/",
    "title": "San Miguel pushes for speedy resolution of common station deadlock",
    "summary": "San Miguel asked for a quick end to the dispute over where to put the LRT and MRT common station. It said the row was holding up the financing for its MRT7 project.",
    "source": "Rappler",
    "date": "2015-05-25",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/93340-adb-north-south-railway-ppp/",
    "title": "ADB, DBP to advise gov’t on PPP deal",
    "summary": "The Asian Development Bank and the Development Bank of the Philippines were tapped to help the government prepare the contract terms for the P170.7-billion South Line of the North-South Railway Project, a PPP.",
    "source": "Rappler",
    "date": "2015-05-15",
    "category": "planning",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/441521/lawyer-asks-sc-to-stop-p70-b-cavite-lrt-extension-claims-it-s-overpriced/story/",
    "title": "Lawyer asks SC to stop P70-B Cavite LRT extension, claims it's overpriced",
    "summary": "A lawyer asked the Supreme Court to stop the LRT extension to Cavite, claiming the project is overpriced and the concession contract is one-sided.",
    "source": "GMA News",
    "date": "2015-02-20",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/438242/neda-board-approves-rebid-of-controversial-calax-ppp/story/",
    "title": "NEDA board approves rebid of controversial CALAX PPP",
    "summary": "The NEDA Board chaired by President Aquino approved Phase 1 of the North-South Commuter Railway, a 36.7-kilometer elevated line from Malolos to Tutuban, and the South Line PPP between Tutuban and Calamba, alongside the CALAX rebid.",
    "source": "GMA News",
    "date": "2015-02-16",
    "category": "planning",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.officialgazette.gov.ph/2015/02/16/neda-board-approves-six-transport-infra-projects/",
    "title": "Official Gazette: NEDA Board approves six transport projects",
    "source": "Official Gazette",
    "date": "2015-02-16",
    "category": "planning",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/199164/lrt-1-now-under-ayala-metro-pacific-management",
    "title": "LRT-1 passes to Ayala and Metro Pacific management",
    "source": "Philippine Daily Inquirer",
    "date": "2015",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://openjicareport.jica.go.jp/pdf/12244661_01.pdf",
    "title": "JICA report: Information Collection Survey for the Mega Manila Subway Project (PDF)",
    "source": "JICA",
    "date": "2015",
    "category": "planning",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://openjicareport.jica.go.jp/pdf/12245890_01.pdf",
    "title": "JICA report: supplementary survey on the North-South commuter rail (PDF)",
    "source": "JICA",
    "date": "2015",
    "category": "planning",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.rappler.com/business/industries/75267-sm-north-common-station/",
    "title": "DOTC eyeing another LRT-MRT common station",
    "summary": "The government was in talks with a San Miguel unit about building a second common station near SM North EDSA, where MRT7 is meant to end, while the dispute over the planned station at TriNoma continued.",
    "source": "Rappler",
    "date": "2014-11-20",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2014/10/02/business/lrmc-signs-32-yr-pact-govt-run-lrt-1-cavite-extension/131308",
    "title": "LRMC signs 32-yr pact with govt to run LRT-1 Cavite extension",
    "summary": "Light Rail Manila Corp. signed a 32-year concession agreement with the transport department and the LRTA for the P65-billion LRT-1 Cavite extension and the operation of the line.",
    "source": "The Manila Times",
    "date": "2014-10-02",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2014/09/13/1368518/mpic-ayala-group-bags-p65-b-cavite-lrt-deal",
    "title": "MPIC-Ayala group bags P65-B Cavite LRT deal",
    "summary": "The transport department awarded the P65-billion LRT-1 extension to Bacoor, Cavite to the Light Rail Manila Consortium, which must make a partial payment of its P9.35-billion premium offer.",
    "source": "The Philippine Star",
    "date": "2014-09-13",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.officialgazette.gov.ph/2014/09/13/dotc-awards-lrt-1-cavex-ppp-starts-bid-for-lrt-2-om/",
    "title": "Official Gazette: DOTC awards the LRT-1 Cavite Extension PPP",
    "source": "Official Gazette",
    "date": "2014-09-13",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/business/2014/08/25/1361312/mrt-7-project-seen-take-year",
    "title": "MRT-7 project seen to take off this year",
    "summary": "The transport department said it expected MRT-7 construction to start before the end of the year after San Miguel finally got the performance undertaking from the finance department following several years of delay.",
    "source": "The Philippine Star",
    "date": "2014-08-25",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2014/08/24/business/dof-signs-performance-undertaking-mrt-7/121310/",
    "title": "DOF signs performance undertaking for MRT-7",
    "summary": "Transport Secretary Joseph Emilio Abaya said the finance department had signed the performance undertaking for MRT 7, the government guarantee the project needed before its builder could arrange financing.",
    "source": "The Manila Times",
    "date": "2014-08-24",
    "category": "funding",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2014/06/25/1338868/aquino-japan-vows-better-study-metro-manila-subway-system",
    "title": "Aquino: Japan vows better study on Metro Manila subway system",
    "summary": "President Aquino said Japan promised a more comprehensive study on the feasibility of building a subway system in Metro Manila, after his visit to Japan.",
    "source": "The Philippine Star",
    "date": "2014-06-25",
    "category": "planning",
    "lines": [
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/61073-neda-approves-lone-bid-lrt-1-cavite-extension/",
    "title": "NEDA Board approves Ayala-MPIC lone bid for LRT 1 Cavite extension",
    "summary": "The NEDA Board approved the Light Rail Manila Consortium's lone bid of P9.35 billion for the LRT-1 Cavite extension.",
    "source": "Rappler",
    "date": "2014-06-20",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/59134-lrt-1-cavite-extension-second-bidding-mpic-ayala-consortium/",
    "title": "MPIC-led consortium lone bidder for LRT Cavite extension",
    "summary": "For the second time, only the consortium led by Metro Pacific Investments submitted a bid for the LRT-1 Cavite extension.",
    "source": "Rappler",
    "date": "2014-05-28",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/349548/p2-3-t-transport-plan-till-2030-up-for-approval-jica/story/",
    "title": "P2.3-T transport plan till 2030 up for approval – JICA",
    "summary": "JICA said its P2.3-trillion transport roadmap for Metro Manila and nearby regions, the Dream Plan, would be presented for approval, with a Malolos to Calamba commuter rail and a subway among the 100 proposed projects.",
    "source": "GMA News",
    "date": "2014-02-21",
    "category": "planning",
    "lines": [
     "nscr",
     "mmsp"
    ]
   },
   {
    "url": "https://www.rappler.com/business/50086-feasibility-study-lrt1-dasmarinas-cavite/",
    "title": "Study to extend P65B LRT1 to Dasma out soon",
    "summary": "The PPP Center said a feasibility study on extending LRT-1 beyond Bacoor to Dasmariñas, Cavite was expected to be completed soon.",
    "source": "Rappler",
    "date": "2014-02-09",
    "category": "planning",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/342545/dotc-confident-neda-to-approve-rail-expansion-projects-this-year/story/",
    "title": "DOTC confident NEDA to approve rail expansion projects this year",
    "summary": "Transportation Secretary Joseph Emilio Abaya said feasibility studies for the Integrated Luzon Railway and the north-south commuter rail link were about to be finished with JICA's help and would go to NEDA for approval.",
    "source": "GMA News",
    "date": "2014-01-05",
    "category": "planning",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://business.inquirer.net/179767/govt-finally-awards-p65b-lrt1-contract",
    "title": "Government awards the LRT-1 contract",
    "source": "Philippine Daily Inquirer",
    "date": "2014",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://openjicareport.jica.go.jp/pdf/12149605_01.pdf",
    "title": "JICA report: Roadmap for Transport Infrastructure Development for Metro Manila (the Dream Plan), final report (PDF)",
    "source": "JICA",
    "date": "2014",
    "category": "planning",
    "lines": [
     "mmsp",
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/337019/neda-throws-new-items-under-lrt1-cavite-expansion-ppp-raising-project-cost-to-p65b/story/",
    "title": "NEDA throws new items under LRT1 Cavite expansion PPP, raising project cost to P65B",
    "summary": "The transport department said items added to the LRT-1 Cavite extension project, including repairs to the existing line, raised the estimated cost from P60 billion to P64.9 billion.",
    "source": "GMA News",
    "date": "2013-11-25",
    "category": "planning",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.officialgazette.gov.ph/2013/11/22/dotc-7-major-transport-projects-get-green-light-from-neda/",
    "title": "Official Gazette: seven transport projects get NEDA approval",
    "source": "Official Gazette",
    "date": "2013-11-22",
    "category": "planning",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.gmanetwork.com/news/money/economy/336540/neda-approves-mrt-7-lrt-extension-projects/story/",
    "title": "NEDA approves MRT 7, LRT extension projects",
    "summary": "The NEDA Board approved seven infrastructure projects, including MRT 7. The report describes MRT 7 as a 22.8-kilometer line from North Avenue in Quezon City to San Jose del Monte, Bulacan, costing P62.7 billion.",
    "source": "GMA News",
    "date": "2013-11-21",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2013/10/30/1250856/neda-study-changes-lrt-1-ext-project",
    "title": "NEDA to study changes in LRT 1 Ext project",
    "summary": "The transport department was set to present changes to the LRT-1 Cavite extension concession terms to the NEDA Board, covering real property tax, power rates, structure warranty, fare adjustments and negative bids.",
    "source": "The Philippine Star",
    "date": "2013-10-30",
    "category": "planning",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/38670-mrt-7-awaits-aquino-s-go-signal/",
    "title": "MRT-7 awaits Aquino’s go-signal",
    "summary": "A cost comparison between MRT-7 and Metro Manila's other rail lines was submitted to the NEDA Board, the last requirement before the board, chaired by President Aquino, could decide on the long delayed project.",
    "source": "Rappler",
    "date": "2013-09-11",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.rappler.com/business/industries/37598-lrt1-bidding-failure/",
    "title": "LRT-1 Cavite extension bidding ‘a failure’",
    "summary": "The transport department said it would rebid the LRT-1 Cavite extension after the first bidding was declared a failure because the lone bidder did not comply with the terms.",
    "source": "Rappler",
    "date": "2013-08-29",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2013/08/16/1094921/bidding-lrt-1-ext-derailed",
    "title": "Bidding for LRT 1 Ext derailed",
    "summary": "Only one of four prequalified groups, the Light Rail Manila Consortium, submitted a bid for the P60-billion LRT-1 extension, and officials described the bid as non-compliant. The three other groups withdrew.",
    "source": "The Philippine Star",
    "date": "2013-08-16",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.rappler.com/business/22393-japan-to-ink-p30b-loan-agreement-for-cavit-lrt-extension/",
    "title": "Japan to supply trains for LRT-1 Cavite train project",
    "summary": "A transport undersecretary said the Philippines and Japan were set to sign a loan of about P30 billion in March to buy new trains for the LRT-1 Cavite extension.",
    "source": "Rappler",
    "date": "2013-02-22",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://newsinfo.inquirer.net/538931/dotc-to-speed-up-bidding-of-lrt-1-cavite-extension-project",
    "title": "DOTC to speed up bidding of the LRT-1 Cavite Extension",
    "source": "Philippine Daily Inquirer",
    "date": "2013",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.jica.go.jp/Resource/english/our_work/evaluation/oda_loan/economic_cooperation/c8h0vm000001rdjt-att/philippines_130327_01.pdf",
    "title": "JICA ex-ante evaluation of the loan for LRT-1 trains and depot, signed March 27, 2013 (PDF)",
    "source": "JICA",
    "date": "2013",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://openjicareport.jica.go.jp/pdf/12126629_01.pdf",
    "title": "JICA railway strategy study covering the LRT Line 1 south extension (PDF)",
    "source": "JICA",
    "date": "2013",
    "category": "planning",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.rappler.com/business/17198-san-miguel-secures-jica-funding-for-mrt-7/",
    "title": "San Miguel secures JICA funding for MRT-7",
    "summary": "Japan, through JICA, approved funding for MRT-7. San Miguel president Ramon Ang said construction would start once the government approved the project, with finance department talks still going on.",
    "source": "Rappler",
    "date": "2012-12-03",
    "category": "funding",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.rappler.com/business/13960-dotc-still-eyeing-rail-over-nlex-to-improve-access-to-clark-airport/",
    "title": "DOTC still eyeing rail-over-NLEx to improve access to Clark airport",
    "summary": "With Northrail stalled, the DOTC said it was studying an airport express to connect Metro Manila to Clark by high-speed rail, using either the old PNR alignment or the NLEx alignment.",
    "source": "Rappler",
    "date": "2012-10-10",
    "category": "planning",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.rappler.com/business/13248-delayed-again-deadline-for-submission-of-lrt-1-bid-docs/",
    "title": "Why delays in LRT-1-Cavite bidding process matter",
    "summary": "The transport department again moved the deadline for bidders to submit qualification documents for the P60-billion LRT-1 Cavite extension, this time to October 22.",
    "source": "Rappler",
    "date": "2012-09-30",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2012/09/26/852997/phl-china-drop-north-rail",
    "title": "Phl, China drop North Rail",
    "summary": "Interior Secretary Mar Roxas said the Philippines and China agreed to disengage from the Northrail contract, with Manila to pay back the project loan over the next two years.",
    "source": "The Philippine Star",
    "date": "2012-09-26",
    "category": "news",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.rappler.com/business/12938-philippines-renegotiates-a-northrail-loan-with-china/",
    "title": "PH renegotiates Northrail loan with China",
    "summary": "The Finance department renegotiated the Northrail loan so that the US$184 million due in 2012 would be paid to the Export-Import Bank of China in 4 equal payments of $46 million.",
    "source": "Rappler",
    "date": "2012-09-24",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://ppp.gov.ph/wp-content/uploads/2012/05/LRT1_CavExt_PIM_04Jun2012.pdf",
    "title": "PPP Center project information memorandum for the LRT-1 Cavite Extension (PDF)",
    "source": "PPP Center",
    "date": "2012-06",
    "category": "planning",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.philstar.com/business/2012/05/16/806985/marubeni-dmci-bags-mrt-7-deal",
    "title": "Marubeni-DMCI bags MRT-7 deal",
    "summary": "DMCI Holdings told the stock exchange that the Marubeni and DMCI joint venture signed the engineering, procurement and construction contract with Universal LRT for the MRT-7 railway and its transport terminal.",
    "source": "The Philippine Star",
    "date": "2012-05-16",
    "category": "funding",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.rappler.com/business/5421-japan-s-marubeni-to-build-us1-b-mrt-extension-project/",
    "title": "MRT-7 project a go; DMCI-Marubeni to build QC-Bulacan link",
    "summary": "Marubeni and a unit of DMCI Holdings signed on to build the MRT-7 line from Quezon City to Bulacan for Universal LRT.",
    "source": "Rappler",
    "date": "2012-05-15",
    "category": "funding",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.rappler.com/business/3138-northrail-contract-suspended-roxas/",
    "title": "Northrail contract suspended – Roxas",
    "summary": "Transportation Secretary Mar Roxas said talks over the Northrail contract were officially suspended, not yet scrapped, while the government sorted out its next steps.",
    "source": "Rappler",
    "date": "2012-03-29",
    "category": "news",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/regions/252888/pnoy-wants-lrt-1-extension-project-finished-by-2015/story/",
    "title": "PNoy wants LRT 1 extension project finished by 2015",
    "summary": "President Aquino said he wanted the newly approved LRT Line 1 extension to Bacoor, Cavite finished by 2015.",
    "source": "GMA News",
    "date": "2012-03-27",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/metro/2012/03/23/789593/neda-oks-lrt-1-cavite-extension",
    "title": "NEDA OKs LRT 1 Cavite extension",
    "summary": "The NEDA Board approved the P60-billion extension of LRT Line 1 from Baclaran to Bacoor, Cavite, to be built as a public-private partnership.",
    "source": "The Philippine Star",
    "date": "2012-03-23",
    "category": "planning",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.rappler.com/philippines/2237-sc-china-contractor-in-northrail-may-be-sued/",
    "title": "SC: China contractor in Northrail may be sued",
    "summary": "The Supreme Court ruled that the Chinese contractor in the Northrail project is not immune from suit and that the contract was a commercial deal, letting a lower court hear the case to annul it.",
    "source": "Rappler",
    "date": "2012-03-08",
    "category": "news",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://ppp.gov.ph/in_the_news/neda-approves-lrt-1-extension-11-other-projects/",
    "title": "NEDA approves the LRT-1 extension",
    "source": "PPP Center",
    "date": "2012",
    "category": "planning",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.officialgazette.gov.ph/2011/09/05/northrail-project-desirable-but-current-contract-problematic-roxas/",
    "title": "Official Gazette: Roxas on the Northrail contract",
    "source": "Official Gazette",
    "date": "2011-09-05",
    "category": "news",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/207686/northrail-contractor-gets-bigger-fee-for-less-work/story/",
    "title": "Northrail contractor gets bigger fee for less work",
    "summary": "A Newsbreak report carried by GMA News said contract amendments raised the cost of finishing the 80-kilometer Northrail line to $1.8 billion, and that the project was only 15 percent complete as of end-2009.",
    "source": "GMA News",
    "date": "2010-12-07",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2010/11/10/628268/ulc-acquires-hollington-management-stake-mrt-7",
    "title": "ULC acquires Hollington Management stake in MRT-7",
    "summary": "Universal LRT Corp. bought out Hollington Management's shares in the MRT 7 consortium. The report also notes that San Miguel's holding company had agreed to buy up to 51 percent of the consortium, which holds the concession agreement dated June 18, 2008.",
    "source": "The Philippine Star",
    "date": "2010-11-10",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.railwaygazette.com/mrt-7-contract-awarded/35019.article",
    "title": "MRT-7 contract awarded",
    "summary": "A consortium of Marubeni, DMCI Holdings and a local partner was awarded the contract by Universal LRT Corp to build the 22 km MRT-7. The transport department also recommended approving design changes that would raise the project cost.",
    "source": "Railway Gazette International",
    "date": "2010-06-04",
    "category": "funding",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/185330/san-miguel-eyes-major-stake-in-mrt-7-project/story/",
    "title": "San Miguel eyes major stake in MRT-7 project",
    "summary": "San Miguel Corp. told the stock exchange it had been offered a majority stake in the MRT-7 project and had started checking the project's books while it negotiated with the consortium behind it.",
    "source": "GMA News",
    "date": "2010-03-04",
    "category": "news",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/nation/2010/01/21/542103/cavite-folk-decry-scrapping-lrt-south-extension-project",
    "title": "Cavite folk decry scrapping of LRT South Extension project",
    "summary": "More than 20,000 Cavite residents rallied at the provincial capitol to protest the transport department's statement that it was scrapping the LRT Line 1 extension to Cavite.",
    "source": "The Philippine Star",
    "date": "2010-01-21",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.manilatimes.net/2010/01/05/business/business-top/mrt-7-faces-delay-as-investors-run-into-funding-problem/641352",
    "title": "MRT 7 faces delay as investors run into funding problem",
    "summary": "A transport department official said MRT 7 construction would likely be delayed because proponent Universal LRT Corp. had not secured the funding it needed. He said the company blamed the global financial crisis and was given more time to close its financing.",
    "source": "The Manila Times",
    "date": "2010-01-05",
    "category": "schedule",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/content/154840/northrail-project-to-require-govt-funding-until-2028/story/",
    "title": "NorthRail project to require govt funding until 2028",
    "summary": "A government cost analysis paper showed the $1.3-billion Northrail project would need government support until 2028, and NEDA asked Northrail to justify its plans.",
    "source": "GMA News",
    "date": "2009-03-30",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2009/01/12/430764/northrail-project-set-resume",
    "title": "NorthRail project set to resume",
    "summary": "Northrail officials said construction of the $503-million project was expected to resume after the Filipino and Chinese sides settled design differences, following a suspension since July over design and cost disputes.",
    "source": "The Philippine Star",
    "date": "2009-01-12",
    "category": "schedule",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2008/07/02/70571/gma-scraps-china-deal-northrail",
    "title": "GMA scraps China deal on Northrail",
    "summary": "Northrail's chairman said President Arroyo had cancelled the China contracts for the Northrail project and that the Chinese contractor's staff had left the site, while the Chinese embassy denied the project was cancelled.",
    "source": "The Philippine Star",
    "date": "2008-07-02",
    "category": "news",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/topstories/nation/53227/northrail-to-start-full-blast-construction-in-january-08/story/",
    "title": "Northrail to start full-blast construction in January '08",
    "summary": "Northrail told President Arroyo it would begin full-blast construction of the Manila to Malolos railway in January 2008, saying the remaining settlers along the old line would be moved by December.",
    "source": "GMA News",
    "date": "2007-07-28",
    "category": "schedule",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.gmanetwork.com/news/money/companies/32023/1-2b-mrt-7-project-opened-to-rival-bids/story/",
    "title": "$1.2B MRT-7 project opened to rival bids",
    "summary": "A transport department committee recommended opening the MRT-7 project to competing proposals, and Transport Secretary Leandro Mendoza approved it. The original proponent, the Universal LRT consortium, was the group other bidders would have to beat.",
    "source": "GMA News",
    "date": "2007-02-25",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/metro/2006/10/22/364272/pnr-hire-displaced-rail-dwellers-northrail-project",
    "title": "PNR to hire displaced rail dwellers for Northrail project",
    "summary": "Philstar reported that actual construction of the Northrail project started in Caloocan City and that at least 10,000 families along the line in Caloocan, Malabon and Valenzuela were relocated, with displaced rail dwellers to get priority for construction jobs.",
    "source": "The Philippine Star",
    "date": "2006-10-22",
    "category": "news",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2005/07/24/287962/dbm-china-loan-north-rail-project-aboveboard",
    "title": "DBM: China loan for North Rail project aboveboard",
    "summary": "Budget Secretary Romulo Neri defended the $400-million China loan for the Northrail project, the earlier Caloocan to Malolos railway whose route the NSCR now follows, citing its three-percent fixed interest and 20-year term.",
    "source": "The Philippine Star",
    "date": "2005-07-24",
    "category": "funding",
    "lines": [
     "nscr"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2004/08/14/261191/gov146t-gives-green-light-12-b-mrt-7-intermodal-transport-system",
    "title": "Gov't gives green light for $1.2-B MRT-7 intermodal transport system",
    "summary": "NEDA's Investment Coordination Council approved the MRT-7 proposal on first pass, sources told The Star. The unsolicited offer would next face a Swiss challenge.",
    "source": "The Philippine Star",
    "date": "2004-08-14",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2004/03/29/244411/neda-body-approves-mrt-line-7",
    "title": "NEDA body approves MRT Line 7",
    "summary": "The investment committee of NEDA gave the proposed MRT Line 7 a provisional first phase approval. NEDA chief Romulo Neri said the final nod depended on the project being repackaged and cleared by the justice department as an unsolicited proposal.",
    "source": "The Philippine Star",
    "date": "2004-03-29",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2004/03/11/242131/dbcc-says-mrt-7-must-have-no-impact-budget-deficit",
    "title": "DBCC says MRT-7 must have no impact on budget deficit",
    "summary": "A government budget committee said the MRT-7 proposal would not be approved unless it had no effect on the budget deficit and kept the state's possible liabilities to a minimum.",
    "source": "The Philippine Star",
    "date": "2004-03-11",
    "category": "planning",
    "lines": [
     "mrt7"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2003/08/06/216263/snc-lavalin-invest-1b-lrt-project",
    "title": "SNC-Lavalin to invest $1B in LRT project",
    "summary": "A visiting Canadian official said SNC-Lavalin would invest more than $1 billion to help finance the expansion of the LRT system, a project the company had been discussing with the government for several years.",
    "source": "The Philippine Star",
    "date": "2003-08-06",
    "category": "planning",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/headlines/2002/03/10/153333/lrta-relocate-squatters-affected-south-extension",
    "title": "LRTA to relocate squatters affected by south extension",
    "summary": "The LRTA administrator said the government would give priority to relocating informal settler families in Parañaque, Las Piñas and Bacoor who would be affected by the LRT south extension.",
    "source": "The Philippine Star",
    "date": "2002-03-10",
    "category": "news",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://www.philstar.com/business/2000/01/27/101457/govt-drops-obuchi-fund-plan-picks-snc-lavalin-lrt-extensionproject",
    "title": "Gov't drops Obuchi Fund plan, picks SNC Lavalin for LRT extensionproject",
    "summary": "The government chose a revised proposal from Canadian firm SNC Lavalin for the LRT 1 extension to Cavite instead of using Japan's Obuchi Fund loan. A presidential committee endorsed the offer, which cut the project cost from $620 million to $597 million.",
    "source": "The Philippine Star",
    "date": "2000-01-27",
    "category": "planning",
    "lines": [
     "lrt1-cavite"
    ]
   },
   {
    "url": "https://openjicareport.jica.go.jp/pdf/11580446.pdf",
    "title": "JICA report: Metro Manila Urban Transportation Integration Study (MMUTIS) master plan (PDF)",
    "source": "JICA",
    "date": "1999",
    "category": "planning",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/59671/mrt-7-construction-on-track",
    "title": "MRT-7 construction status",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/154363/construction-of-mrt-7-seen-to-start-in-2014",
    "title": "MRT-7 construction seen to start in 2014",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "schedule",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/165549/mrt-7-construction-delayed-anew-due-to-house-probe",
    "title": "MRT-7 construction delayed by a House probe",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "schedule",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/178132/dotc-p62-b-mrt-7-project-good-to-go",
    "title": "DOTC says the MRT-7 project is good to go",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "planning",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/765012/smc-seals-financing-for-p63b-mrt-7-commuter-project",
    "title": "San Miguel seals financing for MRT-7",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "funding",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/780641/mrt-7-to-bulacan-finally-breaks-ground",
    "title": "MRT-7 groundbreaking",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/233585/mrt-7-seen-completed-ready-operations-2019",
    "title": "MRT-7 seen completed and ready by 2019",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "schedule",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1018815/right-of-way-problems-threaten-to-delay-mrt-7-project",
    "title": "Right-of-way problems threaten to delay MRT-7",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "news",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1188418/3-years-after-construction-started-mrt-7-almost-50-complete-dotr",
    "title": "MRT-7 reported almost 50% complete",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1195383/courts-clear-the-way-for-mrt-7-depot",
    "title": "Courts clear the way for the MRT-7 depot",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "news",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/287212/mrt-7-now-over-50-complete",
    "title": "MRT-7 reported over 50% complete",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1235161/qc-lifts-cease-order-vs-mrt-7-station",
    "title": "Quezon City lifts its stoppage order on an MRT-7 station",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "news",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/318041/mrt-7-project-54-finished-full-complete-operations-by-december-2022-smc",
    "title": "MRT-7 reported 54% finished, with a December 2022 target",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1640140/dotr-targets-full-mrt-7-operations-by-2024-2025",
    "title": "DOTr targets full MRT-7 operations by 2024 to 2025",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "schedule",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/407551/san-miguel-seals-p100-b-loan-deal-for-mrt-7-project",
    "title": "San Miguel seals a loan deal for MRT-7",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "funding",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/2070210/dotr-eyes-opening-12-of-14-mrt-7-stations-by-2027",
    "title": "DOTr eyes opening 12 of 14 MRT-7 stations by 2027",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "schedule",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1163000",
    "title": "MRT-7 partial operations targeted for Q4 2022",
    "source": "Philippine News Agency",
    "date": "",
    "category": "schedule",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://ppp.gov.ph/in_the_news/smc-acquires-mrt-7-in-full/",
    "title": "San Miguel acquires MRT-7 in full",
    "source": "PPP Center",
    "date": "",
    "category": "funding",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://ppp.gov.ph/in_the_news/govt-gives-mrt-7-proponent-6-months-to-secure-project-financing/",
    "title": "Government gives the MRT-7 proponent six months to secure financing",
    "source": "PPP Center",
    "date": "",
    "category": "funding",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://neda.gov.ph/neda-board-approves-7-infra-health-projects/",
    "title": "NEDA Board approves seven infrastructure and health projects",
    "source": "NEDA",
    "date": "",
    "category": "planning",
    "lines": [
     "mrt7"
    ],
    "unchecked": true
   },
   {
    "url": "https://ppp.gov.ph/in_the_news/aquino-bidding-for-lrt-1-cavite-rail-project-slated-for-april-2013/",
    "title": "Bidding for the LRT-1 Cavite project set for April 2013",
    "source": "PPP Center",
    "date": "",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1949499/lrt-line-to-cavite-still-7-years-from-becoming-operational",
    "title": "Full LRT line to Cavite still years from operating",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/2005479/marcos-opens-first-lrt-line-extension",
    "title": "President Marcos opens Phase 1 of the extension",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/2048998/dotr-lrt-1-fare-hike-needed-for-cavite-rail-extension",
    "title": "DOTr says an LRT-1 fare increase is needed for the Cavite extension",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/530995/dotr-plans-to-build-new-lrt1-station-in-bacoor",
    "title": "DOTr plans a new LRT-1 station in Bacoor",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "planning",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://pco.gov.ph/news_releases/pbbm-inaugurates-lrt-1-cavite-extension-project-phase-1/",
    "title": "Palace release on the inauguration of Phase 1",
    "source": "Presidential Communications Office",
    "date": "",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1124507",
    "title": "Extension reported 50% complete",
    "source": "Philippine News Agency",
    "date": "",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1128585",
    "title": "New LRT-1 trains arrive",
    "source": "Philippine News Agency",
    "date": "",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1157705",
    "title": "More new LRT-1 trains arrive",
    "source": "Philippine News Agency",
    "date": "",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1150084",
    "title": "Extension reported 58% complete",
    "source": "Philippine News Agency",
    "date": "",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1167230",
    "title": "Viaduct work on the extension",
    "source": "Philippine News Agency",
    "date": "",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1213430",
    "title": "Extension reported 94% complete",
    "source": "Philippine News Agency",
    "date": "",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1226461",
    "title": "Full extension targeted for 2031",
    "source": "Philippine News Agency",
    "date": "",
    "category": "schedule",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1237305",
    "title": "Opening of Phase 1 of the extension",
    "source": "Philippine News Agency",
    "date": "",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1237923",
    "title": "Opening of Phase 1 of the extension, second report",
    "source": "Philippine News Agency",
    "date": "",
    "category": "progress",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.pna.gov.ph/articles/1281352",
    "title": "Villar Group right-of-way agreement",
    "source": "Philippine News Agency",
    "date": "",
    "category": "funding",
    "lines": [
     "lrt1-cavite"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1916008",
    "title": "PNR train service stops from March 28, 2024 for NSCR construction",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "news",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1721160",
    "title": "Malolos-Clark opening moved to 2026",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "schedule",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1849388",
    "title": "Northrail corporation abolished",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "news",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/1570602",
    "title": "304 more train cars for the NSCR",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "funding",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/274436",
    "title": "ADB loan for the Malolos-Clark Railway",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "funding",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/949216",
    "title": "Contract for PNR Clark Phase 1",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "funding",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/943795",
    "title": "New railway to link Manila and Clark",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "planning",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://business.inquirer.net/152089",
    "title": "Transport master plan through 2030",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "planning",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/705364",
    "title": "Bidding for the South Line PPP",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "funding",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://newsinfo.inquirer.net/2342278",
    "title": "Clark segment targeted by 2029",
    "source": "Philippine Daily Inquirer",
    "date": "",
    "category": "schedule",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://ppp.gov.ph/in_the_news/north-south-railway-ppp-draws-30-local-and-foreign-investors/",
    "title": "North-South Railway PPP draws 30 investors",
    "source": "PPP Center",
    "date": "",
    "category": "funding",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.jica.go.jp/Resource/english/our_work/social_environmental/id/asia/southeast/philippines/c8h0vm00009pabyg-att/emo4vc0000014l3e.pdf",
    "title": "JICA report: Preparatory Survey for the Metro Manila Subway Project (PDF)",
    "source": "JICA",
    "date": "",
    "category": "planning",
    "lines": [
     "mmsp"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.jica.go.jp/Resource/english/our_work/social_environmental/id/asia/southeast/philippines/c8h0vm0000bk9u4d-att/c8h0vm0000dhvs20.pdf",
    "title": "JICA feasibility study for the North South Railway Project (PDF)",
    "source": "JICA",
    "date": "",
    "category": "planning",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.jica.go.jp/Resource/english/our_work/social_environmental/id/asia/southeast/philippines/c8h0vm0000bk9u1j-att/c8h0vm0000dhvs13.pdf",
    "title": "JICA feasibility study for the Malolos-Clark Railway Project (PDF)",
    "source": "JICA",
    "date": "",
    "category": "planning",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.adb.org/sites/default/files/project-documents/52220/52220-001-rrp-en.pdf",
    "title": "ADB report and recommendation on the South Commuter Railway loan (PDF)",
    "source": "Asian Development Bank",
    "date": "",
    "category": "funding",
    "lines": [
     "nscr"
    ],
    "unchecked": true
   },
   {
    "url": "https://www.adb.org/where-we-work/philippines/south-commuter-railway-project",
    "summary": "South Commuter: 54.6 km Blumentritt to Calamba, 18 stations",
    "source": "Asian Development Bank",
    "date": "",
    "category": "news",
    "lines": [
     "nscr"
    ],
    "cited": false,
    "unchecked": true
   },
   {
    "url": "https://smcinfrastructure.com.ph/our-businesses/railways/mass-rail-transit-7-mrt7",
    "summary": "Fleet of 36 train sets (108 cars); 22 km; 14 stations",
    "source": "SMC Infrastructure",
    "date": "",
    "category": "progress",
    "lines": [
     "mrt7"
    ],
    "cited": true,
    "unchecked": true
   }
  ]
 }
};

