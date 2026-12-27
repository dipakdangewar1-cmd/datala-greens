// Exact real-world meter geometry extracted from DATALA_LAYOUT_286-2-64-65_ON_LINE.pdf
// Proposed Residential Layout of Kh. No. 286/2/64 & 286/2/65, Mouza - Datala, Tah. & Dist. - Chandrapur

export type PlotStatus = 'available' | 'booked' | 'sold';

export interface PlotStaticData {
  id: string;
  plotNumber: number;
  points: [number, number][];
  centroid: [number, number];
  grossAreaSqM: number;
  roadRoundingSqM: number;
  netAreaSqM: number;
  areaSqYd: number;
  areaSqFt: number;
  widthM: number;
  depthM: number;
  dimensions: string;
  frontRoadWidthM: number;
  buaSqM: number;
  plotType: 'Detached' | 'Semi-detached';
  facing: string;
  isCorner: boolean;
  defaultStatus: PlotStatus;
  defaultRatePerSqFt: number;
}

export interface ProjectInfo {
  name: string;
  brandShort: string;
  tagline: string;
  locationShort: string;
  khasraNo: string;
  mouza: string;
  city: string;
  state: string;
  scale: string;
  proposalCode: string;
  totalLandSqM: number;
  totalLandHect: number;
  plotableAreaSqM: number;
  openSpaceSqM: number;
  internalRoadSqM: number;
  proRataFsi: number;
  basicFsi: number;
  totalPlots: number;
  coordinates: { lat: number; lng: number };
  whatsappNumber: string;
  phoneNumber: string;
  officeAddress: string;
  engineerName: string;
}

export const PROJECT_INFO: ProjectInfo = {
  name: 'Datala Greens',
  brandShort: 'DG 3D',
  tagline: 'PROPOSED RESIDENTIAL LAYOUT • CHANDRAPUR',
  locationShort: 'MOUZA - DATALA, TAH. & DIST. CHANDRAPUR',
  khasraNo: 'KH. NO. 286/2/64 & 286/2/65',
  mouza: 'Mouza Datala',
  city: 'Chandrapur',
  state: 'Maharashtra',
  scale: '1:500',
  proposalCode: 'MHADA-26-116587',
  totalLandSqM: 16797.509,
  totalLandHect: 1.68,
  plotableAreaSqM: 11981.953,
  openSpaceSqM: 1682.888,
  internalRoadSqM: 3132.668,
  proRataFsi: 1.402,
  basicFsi: 1.1,
  totalPlots: 59,
  coordinates: { lat: 19.975454, lng: 79.247174 },
  whatsappNumber: '918208286141',
  phoneNumber: '+91 82082 86141',
  officeAddress: 'Gokul Plaza, Bapat Nagar, Near Om Bhawan, Nagpur Road, Chandrapur, MH 442406',
  engineerName: 'Gaurav Prakash Podchalwar',
};

export const OPEN_SPACE_POLYGON: { points: [number, number][]; centroid: [number, number] } = {"points": [[48.26, -34.21], [3.94, -38.26], [5.25, -3.92], [50.18, 7.44]], "centroid": [27.62, -17.1]};
export const MSEB_POLYGON: { points: [number, number][]; centroid: [number, number] } = {"points": [[15.68, -36.06], [10.67, -36.06], [10.67, -31.05], [15.68, -31.05]], "centroid": [13.18, -33.55]};
export const GREY_WATER_POLYGON: { points: [number, number][]; centroid: [number, number] } = {"points": [[10.67, -36.06], [5.7, -36.06], [5.7, -31.05], [10.67, -31.05]], "centroid": [8.18, -33.55]};
export const INTERNAL_ROADS: { points: [number, number][]; centroid: [number, number] }[] = [{"points": [[47.47, -52.36], [3.24, -56.39], [2.92, -65.48], [47.05, -61.43]], "centroid": [25.15, -58.91]}, {"points": [[51.46, 35.61], [6.33, 24.19], [5.98, 14.81], [51.04, 26.23]], "centroid": [28.7, 25.21]}, {"points": [[-6.84, -84.59], [2.25, -82.65], [7.61, 57.53], [-1.48, 55.2]], "centroid": [0.38, -13.64]}, {"points": [[-51.33, 51.89], [-49.76, 42.98], [39.17, 65.51], [37.16, 73.43], [37.19, 74.32]], "centroid": [-6.23, 58.66]}, {"points": [[38.08, 94.07], [28.96, 91.07], [28.1, 71.99], [37.19, 74.32]], "centroid": [33.11, 82.87]}];
export const HIGHWAY_18M_POLYGON: [number, number][] = [[-53.72, -118.39], [-53.32, -94.39], [-48.89, 30.06], [-54.5, 67.68], [-58.3, 95.68], [-76.3, 95.68], [-72.5, 67.68], [-66.89, 30.06], [-71.32, -94.39], [-71.72, -118.39]];

export const PLOTS_DATA: PlotStaticData[] = [
  {
    "id": "plot-1",
    "plotNumber": 1,
    "points": [
      [
        -22.96,
        -88.01
      ],
      [
        -52.92,
        -94.39
      ],
      [
        -52.48,
        -74.86
      ],
      [
        -22.51,
        -76.01
      ]
    ],
    "centroid": [
      -38.91,
      -83.41
    ],
    "grossAreaSqM": 471.04,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 471.04,
    "areaSqYd": 563.4,
    "areaSqFt": 5070.23,
    "widthM": 30.61,
    "depthM": 19.53,
    "dimensions": "30.61 \u00d7 19.53 m",
    "frontRoadWidthM": 18,
    "buaSqM": 726.438,
    "plotType": "Detached",
    "facing": "\u2190 West (Main Rd)",
    "isCorner": true,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1650
  },
  {
    "id": "plot-2",
    "plotNumber": 2,
    "points": [
      [
        -22.51,
        -76.01
      ],
      [
        -52.48,
        -74.86
      ],
      [
        -52.41,
        -73.11
      ],
      [
        -51.93,
        -59.86
      ],
      [
        -21.94,
        -61.01
      ]
    ],
    "centroid": [
      -37.21,
      -67.94
    ],
    "grossAreaSqM": 449.977,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 449.977,
    "areaSqYd": 538.2,
    "areaSqFt": 4843.51,
    "widthM": 29.97,
    "depthM": 15.0,
    "dimensions": "29.97 \u00d7 15.00 m",
    "frontRoadWidthM": 18,
    "buaSqM": 693.955,
    "plotType": "Detached",
    "facing": "\u2190 West (Main Rd)",
    "isCorner": false,
    "defaultStatus": "sold",
    "defaultRatePerSqFt": 1650
  },
  {
    "id": "plot-3",
    "plotNumber": 3,
    "points": [
      [
        -21.94,
        -61.01
      ],
      [
        -51.93,
        -59.86
      ],
      [
        -51.36,
        -44.87
      ],
      [
        -21.36,
        -46.01
      ]
    ],
    "centroid": [
      -36.65,
      -52.94
    ],
    "grossAreaSqM": 450.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 450.0,
    "areaSqYd": 538.2,
    "areaSqFt": 4843.76,
    "widthM": 30.0,
    "depthM": 15.0,
    "dimensions": "30.00 \u00d7 15.00 m",
    "frontRoadWidthM": 18,
    "buaSqM": 693.99,
    "plotType": "Detached",
    "facing": "\u2190 West (Main Rd)",
    "isCorner": false,
    "defaultStatus": "booked",
    "defaultRatePerSqFt": 1650
  },
  {
    "id": "plot-4",
    "plotNumber": 4,
    "points": [
      [
        -21.36,
        -46.01
      ],
      [
        -51.36,
        -44.87
      ],
      [
        -50.78,
        -29.9
      ],
      [
        -20.79,
        -31.05
      ]
    ],
    "centroid": [
      -36.07,
      -37.96
    ],
    "grossAreaSqM": 450.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 450.0,
    "areaSqYd": 538.2,
    "areaSqFt": 4843.76,
    "widthM": 30.0,
    "depthM": 15.0,
    "dimensions": "30.00 \u00d7 15.00 m",
    "frontRoadWidthM": 18,
    "buaSqM": 693.99,
    "plotType": "Detached",
    "facing": "\u2190 West (Main Rd)",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1650
  },
  {
    "id": "plot-5",
    "plotNumber": 5,
    "points": [
      [
        -20.79,
        -31.05
      ],
      [
        -50.78,
        -29.9
      ],
      [
        -50.21,
        -14.9
      ],
      [
        -20.22,
        -16.05
      ]
    ],
    "centroid": [
      -35.5,
      -22.98
    ],
    "grossAreaSqM": 450.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 450.0,
    "areaSqYd": 538.2,
    "areaSqFt": 4843.76,
    "widthM": 30.0,
    "depthM": 15.0,
    "dimensions": "30.00 \u00d7 15.00 m",
    "frontRoadWidthM": 18,
    "buaSqM": 693.99,
    "plotType": "Detached",
    "facing": "\u2190 West (Main Rd)",
    "isCorner": false,
    "defaultStatus": "sold",
    "defaultRatePerSqFt": 1650
  },
  {
    "id": "plot-6",
    "plotNumber": 6,
    "points": [
      [
        -20.22,
        -16.05
      ],
      [
        -50.21,
        -14.9
      ],
      [
        -49.64,
        0.1
      ],
      [
        -19.64,
        -1.05
      ]
    ],
    "centroid": [
      -34.93,
      -7.98
    ],
    "grossAreaSqM": 450.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 450.0,
    "areaSqYd": 538.2,
    "areaSqFt": 4843.76,
    "widthM": 30.0,
    "depthM": 15.0,
    "dimensions": "30.00 \u00d7 15.00 m",
    "frontRoadWidthM": 18,
    "buaSqM": 693.99,
    "plotType": "Detached",
    "facing": "\u2190 West (Main Rd)",
    "isCorner": false,
    "defaultStatus": "booked",
    "defaultRatePerSqFt": 1650
  },
  {
    "id": "plot-7",
    "plotNumber": 7,
    "points": [
      [
        -19.64,
        -1.05
      ],
      [
        -49.64,
        0.1
      ],
      [
        -49.06,
        15.06
      ],
      [
        -19.07,
        13.94
      ]
    ],
    "centroid": [
      -34.35,
      7.01
    ],
    "grossAreaSqM": 450.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 450.0,
    "areaSqYd": 538.2,
    "areaSqFt": 4843.76,
    "widthM": 30.0,
    "depthM": 15.0,
    "dimensions": "30.00 \u00d7 15.00 m",
    "frontRoadWidthM": 18,
    "buaSqM": 693.99,
    "plotType": "Detached",
    "facing": "\u2190 West (Main Rd)",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1650
  },
  {
    "id": "plot-8",
    "plotNumber": 8,
    "points": [
      [
        -19.07,
        13.94
      ],
      [
        -49.06,
        15.06
      ],
      [
        -48.49,
        30.06
      ],
      [
        -18.49,
        28.91
      ]
    ],
    "centroid": [
      -33.78,
      21.99
    ],
    "grossAreaSqM": 450.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 450.0,
    "areaSqYd": 538.2,
    "areaSqFt": 4843.76,
    "widthM": 30.0,
    "depthM": 15.0,
    "dimensions": "30.00 \u00d7 15.00 m",
    "frontRoadWidthM": 18,
    "buaSqM": 693.99,
    "plotType": "Detached",
    "facing": "\u2190 West (Main Rd)",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1650
  },
  {
    "id": "plot-9",
    "plotNumber": 9,
    "points": [
      [
        -17.66,
        51.12
      ],
      [
        -49.76,
        42.98
      ],
      [
        -48.3,
        34.72
      ],
      [
        -48.49,
        30.06
      ],
      [
        -18.49,
        28.91
      ]
    ],
    "centroid": [
      -32.14,
      38.54
    ],
    "grossAreaSqM": 541.717,
    "roadRoundingSqM": 10.878,
    "netAreaSqM": 530.839,
    "areaSqYd": 634.9,
    "areaSqFt": 5713.9,
    "widthM": 33.12,
    "depthM": 17.5,
    "dimensions": "33.12 \u00d7 17.50 m",
    "frontRoadWidthM": 18,
    "buaSqM": 818.66,
    "plotType": "Detached",
    "facing": "\u2199 Corner SW",
    "isCorner": true,
    "defaultStatus": "sold",
    "defaultRatePerSqFt": 1650
  },
  {
    "id": "plot-10",
    "plotNumber": 10,
    "points": [
      [
        -1.48,
        55.2
      ],
      [
        -17.66,
        51.12
      ],
      [
        -18.14,
        38.9
      ],
      [
        -2.12,
        38.29
      ]
    ],
    "centroid": [
      -9.42,
      45.92
    ],
    "grossAreaSqM": 233.17,
    "roadRoundingSqM": 4.35,
    "netAreaSqM": 228.82,
    "areaSqYd": 273.7,
    "areaSqFt": 2463.0,
    "widthM": 16.68,
    "depthM": 14.5,
    "dimensions": "16.68 \u00d7 14.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 352.886,
    "plotType": "Detached",
    "facing": "\u2198 Corner SE",
    "isCorner": true,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-11",
    "plotNumber": 11,
    "points": [
      [
        -2.5,
        28.3
      ],
      [
        -18.49,
        28.91
      ],
      [
        -18.14,
        38.9
      ],
      [
        -2.12,
        38.29
      ]
    ],
    "centroid": [
      -10.31,
      33.6
    ],
    "grossAreaSqM": 160.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 160.0,
    "areaSqYd": 191.4,
    "areaSqFt": 1722.23,
    "widthM": 16.0,
    "depthM": 10.0,
    "dimensions": "16.00 \u00d7 10.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 246.752,
    "plotType": "Detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "booked",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-12",
    "plotNumber": 12,
    "points": [
      [
        -2.79,
        20.81
      ],
      [
        -18.78,
        21.41
      ],
      [
        -18.49,
        28.91
      ],
      [
        -2.5,
        28.3
      ]
    ],
    "centroid": [
      -10.64,
      24.86
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-13",
    "plotNumber": 13,
    "points": [
      [
        -3.08,
        13.31
      ],
      [
        -19.07,
        13.94
      ],
      [
        -18.78,
        21.41
      ],
      [
        -2.79,
        20.81
      ]
    ],
    "centroid": [
      -10.92,
      17.37
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-14",
    "plotNumber": 14,
    "points": [
      [
        -3.37,
        5.84
      ],
      [
        -19.35,
        6.45
      ],
      [
        -19.07,
        13.94
      ],
      [
        -3.08,
        13.31
      ]
    ],
    "centroid": [
      -11.22,
      9.88
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "sold",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-15",
    "plotNumber": 15,
    "points": [
      [
        -3.65,
        -1.66
      ],
      [
        -19.64,
        -1.05
      ],
      [
        -19.35,
        6.45
      ],
      [
        -3.37,
        5.84
      ]
    ],
    "centroid": [
      -11.5,
      2.39
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "booked",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-16",
    "plotNumber": 16,
    "points": [
      [
        -3.94,
        -9.16
      ],
      [
        -19.93,
        -8.55
      ],
      [
        -19.64,
        -1.05
      ],
      [
        -3.65,
        -1.66
      ]
    ],
    "centroid": [
      -11.79,
      -5.11
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-17",
    "plotNumber": 17,
    "points": [
      [
        -4.23,
        -16.66
      ],
      [
        -20.22,
        -16.05
      ],
      [
        -19.93,
        -8.55
      ],
      [
        -3.94,
        -9.16
      ]
    ],
    "centroid": [
      -12.08,
      -12.6
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-18",
    "plotNumber": 18,
    "points": [
      [
        -4.52,
        -24.16
      ],
      [
        -20.5,
        -23.55
      ],
      [
        -20.22,
        -16.05
      ],
      [
        -4.23,
        -16.66
      ]
    ],
    "centroid": [
      -12.37,
      -20.1
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East (Park View)",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-19",
    "plotNumber": 19,
    "points": [
      [
        -4.8,
        -31.65
      ],
      [
        -20.79,
        -31.05
      ],
      [
        -20.5,
        -23.55
      ],
      [
        -4.52,
        -24.16
      ]
    ],
    "centroid": [
      -12.65,
      -27.6
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East (Park View)",
    "isCorner": false,
    "defaultStatus": "booked",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-20",
    "plotNumber": 20,
    "points": [
      [
        -5.09,
        -39.15
      ],
      [
        -21.08,
        -38.52
      ],
      [
        -20.79,
        -31.05
      ],
      [
        -4.8,
        -31.65
      ]
    ],
    "centroid": [
      -12.93,
      -35.09
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East (Park View)",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-21",
    "plotNumber": 21,
    "points": [
      [
        -5.38,
        -46.62
      ],
      [
        -21.36,
        -46.01
      ],
      [
        -21.08,
        -38.52
      ],
      [
        -5.09,
        -39.15
      ]
    ],
    "centroid": [
      -13.23,
      -42.58
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-22",
    "plotNumber": 22,
    "points": [
      [
        -5.66,
        -54.12
      ],
      [
        -21.65,
        -53.51
      ],
      [
        -21.36,
        -46.01
      ],
      [
        -5.38,
        -46.62
      ]
    ],
    "centroid": [
      -13.51,
      -50.07
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "sold",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-23",
    "plotNumber": 23,
    "points": [
      [
        -5.95,
        -61.62
      ],
      [
        -21.94,
        -61.01
      ],
      [
        -21.65,
        -53.51
      ],
      [
        -5.66,
        -54.12
      ]
    ],
    "centroid": [
      -13.8,
      -57.57
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-24",
    "plotNumber": 24,
    "points": [
      [
        -6.24,
        -69.12
      ],
      [
        -22.23,
        -68.51
      ],
      [
        -21.94,
        -61.01
      ],
      [
        -5.95,
        -61.62
      ]
    ],
    "centroid": [
      -14.09,
      -65.06
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "booked",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-25",
    "plotNumber": 25,
    "points": [
      [
        -6.53,
        -76.62
      ],
      [
        -22.51,
        -76.01
      ],
      [
        -22.23,
        -68.51
      ],
      [
        -6.24,
        -69.12
      ]
    ],
    "centroid": [
      -14.38,
      -72.56
    ],
    "grossAreaSqM": 120.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 120.0,
    "areaSqYd": 143.5,
    "areaSqFt": 1291.67,
    "widthM": 16.0,
    "depthM": 7.5,
    "dimensions": "16.00 \u00d7 7.50 m",
    "frontRoadWidthM": 9,
    "buaSqM": 185.064,
    "plotType": "Semi-detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-26",
    "plotNumber": 26,
    "points": [
      [
        -6.84,
        -84.59
      ],
      [
        -22.96,
        -88.01
      ],
      [
        -22.51,
        -76.01
      ],
      [
        -6.53,
        -76.62
      ]
    ],
    "centroid": [
      -15.25,
      -81.35
    ],
    "grossAreaSqM": 160.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 160.0,
    "areaSqYd": 191.4,
    "areaSqFt": 1722.23,
    "widthM": 16.5,
    "depthM": 10.0,
    "dimensions": "16.50 \u00d7 10.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 246.752,
    "plotType": "Detached",
    "facing": "\u2192 East",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-27",
    "plotNumber": 27,
    "points": [
      [
        14.09,
        -64.46
      ],
      [
        2.92,
        -65.48
      ],
      [
        2.25,
        -82.65
      ],
      [
        10.99,
        -80.8
      ],
      [
        15.52,
        -80.38
      ]
    ],
    "centroid": [
      8.63,
      -73.4
    ],
    "grossAreaSqM": 200.708,
    "roadRoundingSqM": 4.349,
    "netAreaSqM": 196.359,
    "areaSqYd": 234.8,
    "areaSqFt": 2113.59,
    "widthM": 11.22,
    "depthM": 17.2,
    "dimensions": "11.22 \u00d7 17.20 m",
    "frontRoadWidthM": 9,
    "buaSqM": 302.825,
    "plotType": "Detached",
    "facing": "\u2199 Corner SW",
    "isCorner": true,
    "defaultStatus": "sold",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-28",
    "plotNumber": 28,
    "points": [
      [
        23.5,
        -79.65
      ],
      [
        15.52,
        -80.38
      ],
      [
        14.09,
        -64.46
      ],
      [
        22.03,
        -63.72
      ]
    ],
    "centroid": [
      18.79,
      -72.06
    ],
    "grossAreaSqM": 128.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 128.0,
    "areaSqYd": 153.1,
    "areaSqFt": 1377.78,
    "widthM": 8.0,
    "depthM": 16.0,
    "dimensions": "8.00 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 197.402,
    "plotType": "Semi-detached",
    "facing": "\u2193 South",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-29",
    "plotNumber": 29,
    "points": [
      [
        31.48,
        -78.91
      ],
      [
        23.5,
        -79.65
      ],
      [
        22.03,
        -63.72
      ],
      [
        30.01,
        -62.99
      ]
    ],
    "centroid": [
      26.76,
      -71.32
    ],
    "grossAreaSqM": 128.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 128.0,
    "areaSqYd": 153.1,
    "areaSqFt": 1377.78,
    "widthM": 8.0,
    "depthM": 16.0,
    "dimensions": "8.00 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 197.402,
    "plotType": "Semi-detached",
    "facing": "\u2193 South",
    "isCorner": false,
    "defaultStatus": "booked",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-30",
    "plotNumber": 30,
    "points": [
      [
        39.42,
        -78.21
      ],
      [
        31.48,
        -78.91
      ],
      [
        30.01,
        -62.99
      ],
      [
        37.99,
        -62.26
      ]
    ],
    "centroid": [
      34.73,
      -70.59
    ],
    "grossAreaSqM": 128.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 128.0,
    "areaSqYd": 153.1,
    "areaSqFt": 1377.78,
    "widthM": 8.0,
    "depthM": 16.0,
    "dimensions": "8.00 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 197.402,
    "plotType": "Semi-detached",
    "facing": "\u2193 South",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-31",
    "plotNumber": 31,
    "points": [
      [
        46.32,
        -77.57
      ],
      [
        39.42,
        -78.21
      ],
      [
        37.99,
        -62.26
      ],
      [
        47.05,
        -61.43
      ]
    ],
    "centroid": [
      42.69,
      -69.5
    ],
    "grossAreaSqM": 128.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 128.0,
    "areaSqYd": 153.1,
    "areaSqFt": 1377.78,
    "widthM": 8.0,
    "depthM": 16.0,
    "dimensions": "8.00 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 197.402,
    "plotType": "Semi-detached",
    "facing": "\u2193 South",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-32",
    "plotNumber": 32,
    "points": [
      [
        47.47,
        -52.36
      ],
      [
        40.48,
        -53.0
      ],
      [
        38.85,
        -35.07
      ],
      [
        48.26,
        -34.21
      ]
    ],
    "centroid": [
      43.75,
      -43.22
    ],
    "grossAreaSqM": 148.266,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 148.266,
    "areaSqYd": 177.3,
    "areaSqFt": 1595.92,
    "widthM": 8.24,
    "depthM": 18.0,
    "dimensions": "8.24 \u00d7 18.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 228.656,
    "plotType": "Semi-detached",
    "facing": "\u2191 North (Park)",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-33",
    "plotNumber": 33,
    "points": [
      [
        40.48,
        -53.0
      ],
      [
        32.5,
        -53.74
      ],
      [
        30.87,
        -35.8
      ],
      [
        38.85,
        -35.07
      ]
    ],
    "centroid": [
      35.68,
      -44.4
    ],
    "grossAreaSqM": 144.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 144.0,
    "areaSqYd": 172.2,
    "areaSqFt": 1550.0,
    "widthM": 8.0,
    "depthM": 18.0,
    "dimensions": "8.00 \u00d7 18.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 222.077,
    "plotType": "Semi-detached",
    "facing": "\u2191 North (Park)",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-34",
    "plotNumber": 34,
    "points": [
      [
        32.5,
        -53.74
      ],
      [
        24.55,
        -54.44
      ],
      [
        22.9,
        -36.54
      ],
      [
        30.87,
        -35.8
      ]
    ],
    "centroid": [
      27.71,
      -45.12
    ],
    "grossAreaSqM": 144.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 144.0,
    "areaSqYd": 172.2,
    "areaSqFt": 1550.0,
    "widthM": 8.0,
    "depthM": 18.0,
    "dimensions": "8.00 \u00d7 18.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 222.077,
    "plotType": "Semi-detached",
    "facing": "\u2191 North (Park)",
    "isCorner": false,
    "defaultStatus": "booked",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-35",
    "plotNumber": 35,
    "points": [
      [
        24.55,
        -54.44
      ],
      [
        16.58,
        -55.17
      ],
      [
        14.95,
        -37.27
      ],
      [
        22.9,
        -36.54
      ]
    ],
    "centroid": [
      19.75,
      -45.86
    ],
    "grossAreaSqM": 144.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 144.0,
    "areaSqYd": 172.2,
    "areaSqFt": 1550.0,
    "widthM": 8.0,
    "depthM": 18.0,
    "dimensions": "8.00 \u00d7 18.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 222.077,
    "plotType": "Semi-detached",
    "facing": "\u2191 North (Park)",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-36",
    "plotNumber": 36,
    "points": [
      [
        14.95,
        -37.27
      ],
      [
        3.94,
        -38.26
      ],
      [
        3.24,
        -56.39
      ],
      [
        16.58,
        -55.17
      ]
    ],
    "centroid": [
      9.68,
      -47.06
    ],
    "grossAreaSqM": 219.809,
    "roadRoundingSqM": 4.352,
    "netAreaSqM": 215.457,
    "areaSqYd": 257.7,
    "areaSqFt": 2319.16,
    "widthM": 13.38,
    "depthM": 18.15,
    "dimensions": "13.38 \u00d7 18.15 m",
    "frontRoadWidthM": 9,
    "buaSqM": 332.278,
    "plotType": "Detached",
    "facing": "\u2196 Corner NW",
    "isCorner": true,
    "defaultStatus": "sold",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-37",
    "plotNumber": 37,
    "points": [
      [
        15.68,
        17.26
      ],
      [
        5.98,
        14.81
      ],
      [
        5.25,
        -3.92
      ],
      [
        20.09,
        -0.19
      ]
    ],
    "centroid": [
      11.82,
      6.36
    ],
    "grossAreaSqM": 227.806,
    "roadRoundingSqM": 4.352,
    "netAreaSqM": 223.454,
    "areaSqYd": 267.2,
    "areaSqFt": 2405.24,
    "widthM": 12.65,
    "depthM": 18.76,
    "dimensions": "12.65 \u00d7 18.76 m",
    "frontRoadWidthM": 9,
    "buaSqM": 344.611,
    "plotType": "Detached",
    "facing": "\u2199 Corner SW",
    "isCorner": true,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-38",
    "plotNumber": 38,
    "points": [
      [
        28.32,
        1.91
      ],
      [
        20.09,
        -0.19
      ],
      [
        15.68,
        17.26
      ],
      [
        23.92,
        19.37
      ]
    ],
    "centroid": [
      22.0,
      9.59
    ],
    "grossAreaSqM": 153.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 153.0,
    "areaSqYd": 183.0,
    "areaSqFt": 1646.88,
    "widthM": 8.5,
    "depthM": 18.0,
    "dimensions": "8.50 \u00d7 18.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 235.957,
    "plotType": "Semi-detached",
    "facing": "\u2193 South (Park)",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-39",
    "plotNumber": 39,
    "points": [
      [
        36.58,
        3.99
      ],
      [
        28.32,
        1.91
      ],
      [
        23.92,
        19.37
      ],
      [
        32.15,
        21.44
      ]
    ],
    "centroid": [
      30.24,
      11.67
    ],
    "grossAreaSqM": 153.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 153.0,
    "areaSqYd": 183.0,
    "areaSqFt": 1646.88,
    "widthM": 8.5,
    "depthM": 18.0,
    "dimensions": "8.50 \u00d7 18.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 235.957,
    "plotType": "Semi-detached",
    "facing": "\u2193 South (Park)",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-40",
    "plotNumber": 40,
    "points": [
      [
        44.82,
        6.09
      ],
      [
        36.58,
        3.99
      ],
      [
        32.15,
        21.44
      ],
      [
        40.38,
        23.55
      ]
    ],
    "centroid": [
      38.48,
      13.77
    ],
    "grossAreaSqM": 153.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 153.0,
    "areaSqYd": 183.0,
    "areaSqFt": 1646.88,
    "widthM": 8.5,
    "depthM": 18.0,
    "dimensions": "8.50 \u00d7 18.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 235.957,
    "plotType": "Semi-detached",
    "facing": "\u2193 South (Park)",
    "isCorner": false,
    "defaultStatus": "booked",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-41",
    "plotNumber": 41,
    "points": [
      [
        50.18,
        7.44
      ],
      [
        44.82,
        6.09
      ],
      [
        40.38,
        23.55
      ],
      [
        51.04,
        26.23
      ]
    ],
    "centroid": [
      46.51,
      16.83
    ],
    "grossAreaSqM": 148.5,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 148.5,
    "areaSqYd": 177.6,
    "areaSqFt": 1598.44,
    "widthM": 8.25,
    "depthM": 18.0,
    "dimensions": "8.25 \u00d7 18.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 229.017,
    "plotType": "Semi-detached",
    "facing": "\u2193 South (Park)",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-42",
    "plotNumber": 42,
    "points": [
      [
        51.46,
        35.61
      ],
      [
        45.07,
        34.02
      ],
      [
        41.15,
        49.52
      ],
      [
        52.22,
        52.33
      ]
    ],
    "centroid": [
      47.4,
      43.59
    ],
    "grossAreaSqM": 144.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 144.0,
    "areaSqYd": 172.2,
    "areaSqFt": 1550.0,
    "widthM": 9.0,
    "depthM": 16.0,
    "dimensions": "9.00 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 222.077,
    "plotType": "Semi-detached",
    "facing": "\u2191 North",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-43",
    "plotNumber": 43,
    "points": [
      [
        45.07,
        34.02
      ],
      [
        36.36,
        31.78
      ],
      [
        32.4,
        47.32
      ],
      [
        41.15,
        49.52
      ]
    ],
    "centroid": [
      38.74,
      40.66
    ],
    "grossAreaSqM": 144.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 144.0,
    "areaSqYd": 172.2,
    "areaSqFt": 1550.0,
    "widthM": 9.0,
    "depthM": 16.0,
    "dimensions": "9.00 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 222.077,
    "plotType": "Semi-detached",
    "facing": "\u2191 North",
    "isCorner": false,
    "defaultStatus": "sold",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-44",
    "plotNumber": 44,
    "points": [
      [
        36.36,
        31.78
      ],
      [
        27.62,
        29.58
      ],
      [
        23.69,
        45.09
      ],
      [
        32.4,
        47.32
      ]
    ],
    "centroid": [
      30.02,
      38.44
    ],
    "grossAreaSqM": 144.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 144.0,
    "areaSqYd": 172.2,
    "areaSqFt": 1550.0,
    "widthM": 9.0,
    "depthM": 16.0,
    "dimensions": "9.00 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 222.077,
    "plotType": "Semi-detached",
    "facing": "\u2191 North",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-45",
    "plotNumber": 45,
    "points": [
      [
        27.62,
        29.58
      ],
      [
        18.91,
        27.38
      ],
      [
        14.98,
        42.89
      ],
      [
        23.69,
        45.09
      ]
    ],
    "centroid": [
      21.3,
      36.23
    ],
    "grossAreaSqM": 144.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 144.0,
    "areaSqYd": 172.2,
    "areaSqFt": 1550.0,
    "widthM": 9.0,
    "depthM": 16.0,
    "dimensions": "9.00 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 222.077,
    "plotType": "Semi-detached",
    "facing": "\u2191 North",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-46",
    "plotNumber": 46,
    "points": [
      [
        14.98,
        42.89
      ],
      [
        6.97,
        40.84
      ],
      [
        6.33,
        24.19
      ],
      [
        18.91,
        27.38
      ]
    ],
    "centroid": [
      11.86,
      33.23
    ],
    "grossAreaSqM": 169.793,
    "roadRoundingSqM": 4.353,
    "netAreaSqM": 165.44,
    "areaSqYd": 197.9,
    "areaSqFt": 1780.78,
    "widthM": 10.61,
    "depthM": 16.68,
    "dimensions": "10.61 \u00d7 16.68 m",
    "frontRoadWidthM": 9,
    "buaSqM": 255.142,
    "plotType": "Detached",
    "facing": "\u2196 Corner NW",
    "isCorner": true,
    "defaultStatus": "booked",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-47",
    "plotNumber": 47,
    "points": [
      [
        15.17,
        59.45
      ],
      [
        7.61,
        57.53
      ],
      [
        6.97,
        40.84
      ],
      [
        19.1,
        43.94
      ]
    ],
    "centroid": [
      12.28,
      49.82
    ],
    "grossAreaSqM": 162.478,
    "roadRoundingSqM": 4.352,
    "netAreaSqM": 158.126,
    "areaSqYd": 189.1,
    "areaSqFt": 1702.05,
    "widthM": 10.15,
    "depthM": 16.68,
    "dimensions": "10.15 \u00d7 16.68 m",
    "frontRoadWidthM": 9,
    "buaSqM": 243.862,
    "plotType": "Semi-detached",
    "facing": "\u2199 Corner SW",
    "isCorner": true,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-48",
    "plotNumber": 48,
    "points": [
      [
        27.11,
        45.95
      ],
      [
        23.69,
        45.09
      ],
      [
        19.1,
        43.94
      ],
      [
        15.17,
        59.45
      ],
      [
        23.15,
        61.46
      ]
    ],
    "centroid": [
      21.13,
      52.69
    ],
    "grossAreaSqM": 132.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 132.0,
    "areaSqYd": 157.9,
    "areaSqFt": 1420.84,
    "widthM": 8.25,
    "depthM": 16.0,
    "dimensions": "8.25 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 203.57,
    "plotType": "Semi-detached",
    "facing": "\u2193 South",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-49",
    "plotNumber": 49,
    "points": [
      [
        35.09,
        47.99
      ],
      [
        32.4,
        47.32
      ],
      [
        27.11,
        45.95
      ],
      [
        23.15,
        61.46
      ],
      [
        31.16,
        63.5
      ]
    ],
    "centroid": [
      29.12,
      54.73
    ],
    "grossAreaSqM": 132.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 132.0,
    "areaSqYd": 157.9,
    "areaSqFt": 1420.84,
    "widthM": 8.25,
    "depthM": 16.0,
    "dimensions": "8.25 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 203.57,
    "plotType": "Semi-detached",
    "facing": "\u2193 South",
    "isCorner": false,
    "defaultStatus": "sold",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-50",
    "plotNumber": 50,
    "points": [
      [
        43.09,
        50.0
      ],
      [
        41.15,
        49.52
      ],
      [
        35.09,
        47.99
      ],
      [
        31.16,
        63.5
      ],
      [
        39.17,
        65.51
      ]
    ],
    "centroid": [
      37.13,
      56.75
    ],
    "grossAreaSqM": 132.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 132.0,
    "areaSqYd": 157.9,
    "areaSqFt": 1420.84,
    "widthM": 8.25,
    "depthM": 16.0,
    "dimensions": "8.25 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 203.57,
    "plotType": "Semi-detached",
    "facing": "\u2193 South",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-51",
    "plotNumber": 51,
    "points": [
      [
        52.22,
        52.33
      ],
      [
        43.09,
        50.0
      ],
      [
        39.17,
        65.51
      ],
      [
        37.16,
        73.43
      ],
      [
        53.15,
        72.69
      ]
    ],
    "centroid": [
      46.13,
      63.04
    ],
    "grossAreaSqM": 276.709,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 276.709,
    "areaSqYd": 330.9,
    "areaSqFt": 2978.47,
    "widthM": 16.0,
    "depthM": 18.2,
    "dimensions": "16.00 \u00d7 18.20 m",
    "frontRoadWidthM": 9,
    "buaSqM": 426.741,
    "plotType": "Detached",
    "facing": "\u2190 West",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-52",
    "plotNumber": 52,
    "points": [
      [
        53.15,
        72.69
      ],
      [
        37.16,
        73.43
      ],
      [
        37.61,
        83.41
      ],
      [
        53.59,
        82.68
      ]
    ],
    "centroid": [
      45.38,
      78.05
    ],
    "grossAreaSqM": 160.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 160.0,
    "areaSqYd": 191.4,
    "areaSqFt": 1722.23,
    "widthM": 16.0,
    "depthM": 10.0,
    "dimensions": "16.00 \u00d7 10.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 246.752,
    "plotType": "Detached",
    "facing": "\u2190 West",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-53",
    "plotNumber": 53,
    "points": [
      [
        54.1,
        93.66
      ],
      [
        39.04,
        94.39
      ],
      [
        38.08,
        94.07
      ],
      [
        37.61,
        83.41
      ],
      [
        53.59,
        82.68
      ]
    ],
    "centroid": [
      45.85,
      88.54
    ],
    "grossAreaSqM": 176.185,
    "roadRoundingSqM": 4.175,
    "netAreaSqM": 172.01,
    "areaSqYd": 205.7,
    "areaSqFt": 1851.5,
    "widthM": 15.06,
    "depthM": 11.0,
    "dimensions": "15.06 \u00d7 11.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 265.274,
    "plotType": "Detached",
    "facing": "\u2199 Corner SW",
    "isCorner": true,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-54",
    "plotNumber": 54,
    "points": [
      [
        28.96,
        91.07
      ],
      [
        16.32,
        86.92
      ],
      [
        20.57,
        70.11
      ],
      [
        28.1,
        71.99
      ]
    ],
    "centroid": [
      23.45,
      80.8
    ],
    "grossAreaSqM": 186.073,
    "roadRoundingSqM": 4.35,
    "netAreaSqM": 181.723,
    "areaSqYd": 217.3,
    "areaSqFt": 1956.05,
    "widthM": 10.52,
    "depthM": 18.2,
    "dimensions": "10.52 \u00d7 18.20 m",
    "frontRoadWidthM": 9,
    "buaSqM": 280.253,
    "plotType": "Detached",
    "facing": "\u2197 Corner NE",
    "isCorner": true,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1450
  },
  {
    "id": "plot-55",
    "plotNumber": 55,
    "points": [
      [
        20.57,
        70.11
      ],
      [
        10.9,
        67.65
      ],
      [
        6.78,
        83.83
      ],
      [
        16.32,
        86.92
      ]
    ],
    "centroid": [
      13.67,
      77.14
    ],
    "grossAreaSqM": 170.287,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 170.287,
    "areaSqYd": 203.7,
    "areaSqFt": 1832.95,
    "widthM": 10.01,
    "depthM": 17.03,
    "dimensions": "10.01 \u00d7 17.03 m",
    "frontRoadWidthM": 9,
    "buaSqM": 262.617,
    "plotType": "Detached",
    "facing": "\u2191 North",
    "isCorner": false,
    "defaultStatus": "booked",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-56",
    "plotNumber": 56,
    "points": [
      [
        10.9,
        67.65
      ],
      [
        1.2,
        65.19
      ],
      [
        -2.73,
        80.7
      ],
      [
        6.78,
        83.83
      ]
    ],
    "centroid": [
      4.07,
      74.35
    ],
    "grossAreaSqM": 163.429,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 163.429,
    "areaSqYd": 195.5,
    "areaSqFt": 1759.14,
    "widthM": 10.01,
    "depthM": 16.34,
    "dimensions": "10.01 \u00d7 16.34 m",
    "frontRoadWidthM": 9,
    "buaSqM": 252.04,
    "plotType": "Detached",
    "facing": "\u2191 North",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-57",
    "plotNumber": 57,
    "points": [
      [
        1.2,
        65.19
      ],
      [
        -8.5,
        62.74
      ],
      [
        -12.43,
        78.24
      ],
      [
        -2.73,
        80.7
      ]
    ],
    "centroid": [
      -5.62,
      71.72
    ],
    "grossAreaSqM": 160.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 160.0,
    "areaSqYd": 191.4,
    "areaSqFt": 1722.23,
    "widthM": 10.0,
    "depthM": 16.0,
    "dimensions": "10.00 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 246.752,
    "plotType": "Detached",
    "facing": "\u2191 North",
    "isCorner": false,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-58",
    "plotNumber": 58,
    "points": [
      [
        -8.5,
        62.74
      ],
      [
        -18.2,
        60.28
      ],
      [
        -22.13,
        75.79
      ],
      [
        -12.43,
        78.24
      ]
    ],
    "centroid": [
      -15.32,
      69.26
    ],
    "grossAreaSqM": 160.0,
    "roadRoundingSqM": 0.0,
    "netAreaSqM": 160.0,
    "areaSqYd": 191.4,
    "areaSqFt": 1722.23,
    "widthM": 10.0,
    "depthM": 16.0,
    "dimensions": "10.00 \u00d7 16.00 m",
    "frontRoadWidthM": 9,
    "buaSqM": 246.752,
    "plotType": "Detached",
    "facing": "\u2191 North",
    "isCorner": false,
    "defaultStatus": "sold",
    "defaultRatePerSqFt": 1300
  },
  {
    "id": "plot-59",
    "plotNumber": 59,
    "points": [
      [
        -22.13,
        75.79
      ],
      [
        -54.1,
        67.68
      ],
      [
        -51.33,
        51.89
      ],
      [
        -18.2,
        60.28
      ]
    ],
    "centroid": [
      -36.43,
      63.86
    ],
    "grossAreaSqM": 537.393,
    "roadRoundingSqM": 10.876,
    "netAreaSqM": 526.517,
    "areaSqYd": 629.7,
    "areaSqFt": 5667.38,
    "widthM": 33.59,
    "depthM": 16.04,
    "dimensions": "33.59 \u00d7 16.04 m",
    "frontRoadWidthM": 18,
    "buaSqM": 811.995,
    "plotType": "Detached",
    "facing": "\u2196 Corner NW (Main Rd)",
    "isCorner": true,
    "defaultStatus": "available",
    "defaultRatePerSqFt": 1650
  }
];

export const GALLERY_ITEMS = [
  {
    id: 'aerial-masterplan',
    title: '59-Plot Residential Masterplan',
    category: 'Masterplan' as const,
    badge: '11,981.95 Sq.Mt. Plots',
    description: '1.68 Hectare (16,797.51 Sq.Mt.) clear-title residential layout at Kh. No. 286/2/64 & 286/2/65, Mouza Datala, Chandrapur.',
    image: '/src/assets/images/gallery_aerial_township_1796895718540.jpg',
    specs: ['59 Clear-Title Plots', '1.402 Pro-Rata FSI', 'Scale 1:500 Approved Plan'],
  },
  {
    id: 'entrance-gate',
    title: '18.00 Meter Wide Main Approach Frontage',
    category: 'Infrastructure' as const,
    badge: '18.00m Approach Road',
    description: 'Grand gated entrance arch with 24/7 security cabin, palm-lined avenue, and direct connectivity along the Nagpur Road corridor.',
    image: '/src/assets/images/gallery_entrance_gate_1796895647886.jpg',
    specs: ['18.00m Main Road', 'Corner Plots #1–9 & #59', 'Boom Barrier Security'],
  },
  {
    id: 'central-park',
    title: '1,682.89 Sq.Mt. Central Landscaped Park',
    category: 'Amenities' as const,
    badge: '46.34m × 34.35m Open Space',
    description: 'Dedicated recreational open space with cobblestone jogging tracks, shaded wooden gazebo pavilion, and children’s play park.',
    image: '/src/assets/images/gallery_central_park_1796895649763.jpg',
    specs: ['1,682.89 Sq.Mt. Park', 'Octagonal Gazebo', 'Kids Play Zone'],
  },
  {
    id: 'road-network',
    title: '9.00 Meter Wide Internal Concrete Roads',
    category: 'Infrastructure' as const,
    badge: '3,132.67 Sq.Mt. Roads',
    description: 'Wide 9.00m internal avenues with corner road-rounding chamfers, LED streetlighting, MSEB substation, and grey water recycling.',
    image: '/src/assets/images/gallery_road_infrastructure_1796895648642.jpg',
    specs: ['9.00m Internal Roads', 'MSEB 25 Sq.Mt. Zone', 'Grey Water 25 Sq.Mt.'],
  },
  {
    id: 'community-pavilion',
    title: 'Open-Air Fitness & Community Pavilion',
    category: 'Amenities' as const,
    badge: 'Wellness & Spiritual Zone',
    description: 'Landscaped outdoor fitness deck, senior citizen seating walkways, and peaceful temple pavilion overlooking central greenery.',
    image: '/src/assets/images/gallery_amenities_pavilion_1796895655290.jpg',
    specs: ['Open-Air Gym', 'Community Temple', 'Lush Palm Avenues'],
  },
];
