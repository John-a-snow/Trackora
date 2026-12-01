const STATIONS = {
  NDLS: ["New Delhi", 28.6430, 77.2223],
  NZM: ["Hazrat Nizamuddin", 28.5888, 77.2534],
  ANVT: ["Anand Vihar", 28.6508, 77.3153],
  DLI: ["Old Delhi", 28.6606, 77.2272],
  MMCT: ["Mumbai Central", 18.9696, 72.8193],
  CSMT: ["Mumbai CSMT", 18.9401, 72.8354],
  LTT: ["Lokmanya Tilak Terminus", 19.0696, 72.9050],
  BDTS: ["Bandra Terminus", 19.0545, 72.8395],
  BVI: ["Borivali", 19.2294, 72.8574],
  KYN: ["Kalyan Jn", 19.2364, 73.1306],
  PNVL: ["Panvel", 18.9894, 73.1175],
  PUNE: ["Pune Jn", 18.5284, 73.8739],
  SUR: ["Solapur", 17.6805, 75.9064],
  SNSI: ["Sainagar Shirdi", 19.7695, 74.4754],
  NK: ["Nashik Road", 19.9546, 73.8347],
  BSL: ["Bhusaval Jn", 21.0455, 75.7885],
  NGP: ["Nagpur Jn", 21.1524, 79.0888],
  ST: ["Surat", 21.2049, 72.8406],
  BRC: ["Vadodara Jn", 22.3107, 73.1812],
  ADI: ["Ahmedabad Jn", 23.0225, 72.6015],
  GNC: ["Gandhinagar", 23.2356, 72.6534],
  RTM: ["Ratlam Jn", 23.3364, 75.0374],
  KOTA: ["Kota Jn", 25.2185, 75.8648],
  SWM: ["Sawai Madhopur", 25.9928, 76.3713],
  JP: ["Jaipur Jn", 26.9196, 75.7878],
  AII: ["Ajmer Jn", 26.4527, 74.6399],
  JU: ["Jodhpur Jn", 26.2847, 73.0232],
  BKN: ["Bikaner Jn", 28.0229, 73.3119],
  UDZ: ["Udaipur City", 24.5900, 73.6800],
  GWL: ["Gwalior Jn", 26.2163, 78.1888],
  VGLJ: ["Jhansi Jn", 25.4484, 78.5685],
  BPL: ["Bhopal Jn", 23.2678, 77.4126],
  RKMP: ["Rani Kamlapati", 23.2057, 77.4402],
  ET: ["Itarsi Jn", 22.6139, 77.7645],
  JBP: ["Jabalpur Jn", 23.1678, 79.9574],
  BSP: ["Bilaspur Jn", 22.0920, 82.1391],
  R: ["Raipur Jn", 21.2514, 81.6296],
  AGC: ["Agra Cantt", 27.1585, 77.9904],
  MTJ: ["Mathura Jn", 27.4924, 77.6737],
  ALJN: ["Aligarh Jn", 27.8974, 78.0880],
  CNB: ["Kanpur Central", 26.4537, 80.3512],
  LKO: ["Lucknow Charbagh", 26.8322, 80.9231],
  GKP: ["Gorakhpur Jn", 26.7575, 83.3822],
  BST: ["Basti", 26.8010, 82.7227],
  GD: ["Gonda Jn", 27.1264, 81.9636],
  PRYJ: ["Prayagraj Jn", 25.4437, 81.8256],
  BSB: ["Varanasi Jn", 25.3283, 82.9866],
  DDU: ["Pt. Deen Dayal", 25.2818, 83.1189],
  PNBE: ["Patna Jn", 25.6022, 85.1376],
  GAYA: ["Gaya Jn", 24.8028, 84.9996],
  DHN: ["Dhanbad Jn", 23.7957, 86.4304],
  ASN: ["Asansol Jn", 23.6871, 86.9746],
  RNC: ["Ranchi Jn", 23.3503, 85.3346],
  TATA: ["Tatanagar Jn", 22.7667, 86.2028],
  HWH: ["Howrah Jn", 22.5839, 88.3426],
  SDAH: ["Sealdah", 22.5675, 88.3712],
  KGP: ["Kharagpur Jn", 22.3435, 87.3243],
  BBS: ["Bhubaneswar", 20.2668, 85.8436],
  CTC: ["Cuttack Jn", 20.4632, 85.8953],
  PURI: ["Puri", 19.8135, 85.8312],
  VSKP: ["Visakhapatnam", 17.7215, 83.2870],
  BZA: ["Vijayawada Jn", 16.5186, 80.6198],
  GNT: ["Guntur Jn", 16.2997, 80.4439],
  RU: ["Renigunta Jn", 13.6391, 79.5161],
  MAS: ["Chennai Central", 13.0827, 80.2756],
  MS: ["Chennai Egmore", 13.0784, 80.2606],
  KPD: ["Katpadi Jn", 12.9698, 79.1362],
  SA: ["Salem Jn", 11.6643, 78.1460],
  ED: ["Erode Jn", 11.3410, 77.7281],
  CBE: ["Coimbatore Jn", 11.0016, 76.9628],
  MDU: ["Madurai Jn", 9.9196, 78.1102],
  TEN: ["Tirunelveli Jn", 8.7273, 77.6983],
  CAPE: ["Kanyakumari", 8.0883, 77.5385],
  SBC: ["Bengaluru City", 12.9781, 77.5695],
  YPR: ["Yesvantpur Jn", 13.0238, 77.5503],
  MYS: ["Mysuru Jn", 12.3168, 76.6450],
  UBL: ["Hubballi Jn", 15.3647, 75.1240],
  SC: ["Secunderabad", 17.4344, 78.5013],
  HYB: ["Hyderabad Deccan", 17.3924, 78.4687],
  WL: ["Warangal", 17.9784, 79.5941],
  KZJ: ["Kazipet Jn", 17.9784, 79.5240],
  MAO: ["Madgaon Jn", 15.2736, 73.9786],
  VSG: ["Vasco da Gama", 15.3982, 73.8118],
  KAWR: ["Karwar", 14.8211, 74.1567],
  UD: ["Udupi", 13.3409, 74.7421],
  MAJN: ["Mangaluru Jn", 12.8687, 74.8696],
  KGQ: ["Kasaragod", 12.4996, 74.9869],
  CAN: ["Kannur", 11.8745, 75.3704],
  CLT: ["Kozhikode Main", 11.2483, 75.7839],
  SRR: ["Shoranur Jn", 10.7680, 76.2823],
  TCR: ["Thrissur", 10.5276, 76.2144],
  ERS: ["Ernakulam Jn", 9.9678, 76.2917],
  QLN: ["Kollam Jn", 8.8876, 76.6033],
  TVC: ["Thiruvananthapuram", 8.4875, 76.9525],
  UMB: ["Ambala Cantt", 30.3344, 76.8385],
  CDG: ["Chandigarh", 30.7046, 76.8188],
  KLK: ["Kalka", 30.8354, 76.9366],
  LDH: ["Ludhiana Jn", 30.9108, 75.8573],
  JUC: ["Jalandhar City", 31.3260, 75.5762],
  ASR: ["Amritsar Jn", 31.6340, 74.8723],
  JAT: ["Jammu Tawi", 32.7060, 74.8798],
  SVDK: ["Katra Vaishnodevi", 32.9926, 74.9317],
  DDN: ["Dehradun", 30.3165, 78.0322],
  HW: ["Haridwar Jn", 29.9457, 78.1642],
  BTI: ["Bathinda Jn", 30.2109, 74.9455],
  FZR: ["Firozpur Cantt", 30.9167, 74.6167],
  GHY: ["Guwahati", 26.1856, 91.7516],
  DBRG: ["Dibrugarh", 27.4728, 94.9120],
  NJP: ["New Jalpaiguri", 26.6853, 88.4418],
  KIR: ["Katihar Jn", 25.5414, 87.5714],
  MXN: ["Mariani Jn", 26.6625, 94.3168],
  LMG: ["Lumding Jn", 25.7533, 93.1706],
  AGTL: ["Agartala", 23.8315, 91.2868],
  SCL: ["Silchar", 24.8282, 92.7976],
  SHC: ["Saharsa Jn", 25.8780, 86.5996],
  SPJ: ["Samastipur Jn", 25.8605, 85.7813],
  MFP: ["Muzaffarpur Jn", 26.1197, 85.3910],
  SEE: ["Sonpur Jn", 25.6893, 85.1799],
  HJP: ["Hajipur Jn", 25.6893, 85.1799],
  RJPB: ["Rajendra Nagar", 25.5940, 85.1448],
  DEOS: ["Deos", 25.5100, 84.8900],
  ALD: ["Prayagraj (ALD)", 25.4322, 81.8514],
  SLD: ["Saharanpur", 29.9640, 77.5468],
  MTC: ["Meerut City", 28.9845, 77.7064],
  HRI: ["Haryana (Hisar)", 29.1492, 75.7217],
  SGNR: ["Sri Ganganagar", 29.9094, 73.8785],
  ABR: ["Abu Road", 24.4793, 72.7832],
  PNU: ["Pali Marwar", 25.7742, 73.3234],
  MJ: ["Marwar Jn", 25.7260, 73.3167],
  LUNI: ["Luni Jn", 26.0670, 72.9960],
  BER: ["Beawar", 26.1012, 74.3179],
  NDB: ["Nimbahera", 24.6218, 74.6821],
  RJPD: ["Rajpipla", 21.8683, 73.5021],
  UJN: ["Ujjain Jn", 23.1765, 75.7885],
  MKC: ["Maksi", 23.2591, 76.1431],
  SHJ: ["Shahjahanpur", 27.8818, 79.9050],
  BRY: ["Bareilly City", 28.3670, 79.4304],
  MB: ["Moradabad", 28.8386, 78.7733],
  ANDI: ["Anand Vihar ISBT", 28.6468, 77.3151],
  VNS: ["Varanasi City", 25.3176, 82.9739],
  MHW: ["Mahwa", 27.4813, 76.9336],
  SBP: ["Sambalpur Jn", 21.4669, 83.9756],
  TPTY: ["Tirupati Main", 13.6288, 79.4192],
  GDR: ["Gudur Jn", 14.1491, 79.8552],
  OGL: ["Ongole", 15.5057, 80.0499],
  NDL: ["Nandyal Jn", 15.4785, 78.4836],
  GTL: ["Guntakal Jn", 15.1700, 77.3671],
  BAY: ["Ballari Jn", 15.1394, 76.9214],
  DVG: ["Davanagere", 14.4644, 75.9218],
  ASK: ["Arsikere Jn", 13.3144, 76.2550],
  HSRA: ["Hosur", 12.7409, 77.8253],
  BJP: ["Bijapur", 16.8302, 75.7100],
  SUR2: ["Sholapur", 17.6805, 75.9064],
  PAU: ["Panaji (Karmali)", 15.4830, 73.9550],
  THVM: ["Thiruvananthapuram Jn", 8.4875, 76.9525],
  NCB: ["Nagercoil Jn", 8.1792, 77.4322],
  GUV: ["Guruvayur", 10.5929, 76.0416],
  PGT: ["Palakkad Jn", 10.7867, 76.6548],
  KRR: ["Karur Jn", 10.9601, 78.0766],
  TPJ: ["Tiruchirappalli Jn", 10.8276, 78.6919],
  VM: ["Villupuram Jn", 11.9369, 79.4877],
  MS2: ["Mayiladuthurai Jn", 11.1037, 79.6517],
  TJ: ["Thanjavur Jn", 10.7867, 79.1378],
  MV: ["Mannargudi", 10.6680, 79.4518],
  RMM: ["Rameswaram", 9.2886, 79.3129],
  TBDM: ["Tambaram", 12.9249, 80.1000],
  TRL: ["Tiruvallur", 13.1427, 79.9094],
  AJJ: ["Arakkonam Jn", 13.0847, 79.6676],
  SHM: ["Santragachi", 22.5774, 88.2773],
  BALLY: ["Bally", 22.6459, 88.3419],
  BWN: ["Burdwan Jn", 23.2324, 87.8615],
  PDA: ["Pandua", 23.0831, 88.2863],
  BDC: ["Bandel Jn", 23.0135, 88.3812],
  NHT: ["Naihati Jn", 22.8927, 88.4234],
  RHA: ["Rampur Hat", 24.1731, 87.7731],
  MLDT: ["Malda Town", 25.0024, 88.1435],
  PKR: ["Pakur", 24.6353, 87.8450],
  JSME: ["Jasidih Jn", 24.5165, 86.6508],
  GMO: ["Gomoh Jn", 23.8743, 86.1515],
  BKSC: ["Bokaro Steel City", 23.6693, 85.9646],
  MURI: ["Muri", 23.3573, 85.8664],
  HTE: ["Hatia", 23.3238, 85.3217],
  BGLR: ["Bangalore Cant", 12.9970, 77.5990],
  TK: ["Tumkur", 13.3379, 77.1013],
  ARSL: ["Arsikere", 13.3144, 76.2550],
  HAS: ["Hassan", 13.0071, 76.0998],
  SBGA: ["Sakleshpur", 12.9440, 75.7832],
  SL: ["Subrahmanya Road", 12.6073, 75.5799],
  MAQ: ["Mangaluru Central", 12.8718, 74.8431],
  NMG: ["Nenmara", 10.6267, 76.5389],
  PLG: ["Palani", 10.4515, 77.5247],
  DG: ["Dindigul Jn", 10.3673, 77.9803],
  VPT: ["Virudhunagar Jn", 9.5779, 77.9608],
  RDKL: ["Radhakishorepur", 24.1990, 92.1718],
  MRDA: ["Murinda", 24.2170, 92.2338],
  MNPT: ["Manipur Paont", 24.4100, 92.7200],
  SVME: ["Silchar Road", 24.8000, 92.7700]
};

const TRAINS_DATA = [
  ["12001", "Bhopal Shatabdi Express (Down)", "Shatabdi Express", "06:00", "13:55", "7h 55m", "702 km", ["NDLS", "AGC", "GWL", "VGLJ", "RKMP"], "Mon-Sat", "CC, EC"],
  ["12002", "New Delhi - Bhopal Shatabdi Express", "Shatabdi Express", "15:50", "23:50", "8h 00m", "702 km", ["RKMP", "BPL", "VGLJ", "GWL", "AGC", "NDLS"], "Mon-Sat", "CC, EC"],
  ["12003", "Lucknow - New Delhi Swarna Shatabdi", "Shatabdi Express", "15:35", "22:20", "6h 45m", "512 km", ["LKO", "CNB", "ALJN", "NDLS"], "Daily", "CC, EC"],
  ["12004", "New Delhi - Lucknow Swarna Shatabdi", "Shatabdi Express", "06:10", "12:55", "6h 45m", "512 km", ["NDLS", "ALJN", "CNB", "LKO"], "Daily", "CC, EC"],
  ["12009", "Ahmedabad Shatabdi", "Shatabdi Express", "06:20", "12:45", "6h 25m", "493 km", ["MMCT", "BVI", "ST", "BRC", "ADI"], "Daily", "CC, EC"],
  ["12010", "Ahmedabad - Mumbai Shatabdi", "Shatabdi Express", "15:10", "21:45", "6h 35m", "493 km", ["ADI", "BRC", "ST", "BVI", "MMCT"], "Daily", "CC, EC"],
  ["12011", "Delhi - Kalka Shatabdi", "Shatabdi Express", "07:40", "11:45", "4h 05m", "269 km", ["NDLS", "UMB", "CDG", "KLK"], "Daily", "CC, EC"],
  ["12013", "New Delhi - Amritsar Shatabdi", "Shatabdi Express", "16:30", "22:45", "6h 15m", "448 km", ["NDLS", "UMB", "LDH", "JUC", "ASR"], "Daily", "CC, EC"],
  ["12015", "New Delhi - Ajmer Shatabdi", "Shatabdi Express", "06:10", "12:55", "6h 45m", "443 km", ["NDLS", "JP", "AII"], "Daily", "CC, EC"],
  ["12017", "New Delhi - Dehradun Shatabdi", "Shatabdi Express", "06:45", "12:50", "6h 05m", "315 km", ["NDLS", "HW", "DDN"], "Daily", "CC, EC"],
  ["12019", "Howrah - Ranchi Shatabdi", "Shatabdi Express", "06:05", "13:15", "7h 10m", "421 km", ["HWH", "ASN", "DHN", "RNC"], "Daily", "CC, EC"],
  ["12023", "Howrah - Pune Janshatabdi", "Jan Shatabdi Express", "13:50", "15:25", "25h 35m", "1,948 km", ["HWH", "KGP", "TATA", "BBS", "VSKP", "BZA", "SC", "PUNE"], "Daily", "CC, 2S"],
  ["12025", "Pune - Secunderabad Shatabdi", "Shatabdi Express", "05:50", "14:25", "8h 35m", "575 km", ["PUNE", "SUR", "SC"], "Daily", "CC, EC"],
  ["12027", "Chennai - Bengaluru Shatabdi", "Shatabdi Express", "06:00", "11:00", "5h 00m", "362 km", ["MAS", "KPD", "SBC"], "Daily", "CC, EC"],
  ["12028", "Bengaluru - Chennai Shatabdi", "Shatabdi Express", "15:50", "21:00", "5h 10m", "362 km", ["SBC", "KPD", "MAS"], "Daily", "CC, EC"],
  ["12049", "Gatimaan Express (Delhi-Agra)", "Gatimaan Express", "08:10", "09:50", "1h 40m", "188 km", ["NDLS", "AGC"], "Tue-Sun", "CC, EC"],
  ["12050", "Gatimaan Express (Agra-Delhi)", "Gatimaan Express", "17:50", "19:30", "1h 40m", "188 km", ["AGC", "NDLS"], "Tue-Sun", "CC, EC"],
  ["12301", "Howrah Rajdhani (via Gaya)", "Rajdhani Express", "16:50", "10:05", "17h 15m", "1,451 km", ["HWH", "ASN", "DHN", "GAYA", "DDU", "PRYJ", "CNB", "NDLS"], "Daily", "1A, 2A, 3A"],
  ["12302", "New Delhi - Howrah Rajdhani", "Rajdhani Express", "16:55", "09:55", "17h 00m", "1,451 km", ["NDLS", "CNB", "PRYJ", "DDU", "GAYA", "DHN", "ASN", "HWH"], "Daily", "1A, 2A, 3A"],
  ["12305", "Howrah Rajdhani (via Patna)", "Rajdhani Express", "14:05", "10:05", "20h 00m", "1,531 km", ["HWH", "ASN", "PNBE", "DDU", "PRYJ", "CNB", "NDLS"], "Daily", "1A, 2A, 3A"],
  ["12309", "Rajendra Nagar - Patna Rajdhani", "Rajdhani Express", "19:10", "07:40", "12h 30m", "1,000 km", ["RJPB", "PNBE", "DDU", "PRYJ", "CNB", "NDLS"], "Daily", "1A, 2A, 3A"],
  ["12313", "Sealdah Rajdhani Express", "Rajdhani Express", "16:50", "10:35", "17h 45m", "1,458 km", ["SDAH", "BWN", "DHN", "GAYA", "DDU", "CNB", "NDLS"], "Daily", "1A, 2A, 3A"],
  ["12423", "Dibrugarh Rajdhani", "Rajdhani Express", "20:55", "10:30", "37h 35m", "2,434 km", ["DBRG", "MXN", "LMG", "GHY", "NJP", "KIR", "PNBE", "DDU", "PRYJ", "CNB", "NDLS"], "Daily", "1A, 2A, 3A"],
  ["12425", "Jammu Tawi Rajdhani", "Rajdhani Express", "20:40", "05:05", "8h 25m", "582 km", ["NDLS", "UMB", "LDH", "JAT"], "Daily", "1A, 2A, 3A"],
  ["12431", "Trivandrum Rajdhani (Konkan)", "Rajdhani Express", "19:15", "12:40", "41h 25m", "2,848 km", ["TVC", "QLN", "ERS", "SRR", "CLT", "MAJN", "MAO", "PNVL", "ST", "BRC", "KOTA", "NZM"], "Wed/Thu/Fri/Sun", "1A, 2A, 3A"],
  ["12433", "Chennai Rajdhani", "Rajdhani Express", "06:05", "10:30", "28h 25m", "2,175 km", ["MAS", "BZA", "WL", "NGP", "BPL", "VGLJ", "AGC", "NZM"], "Daily", "1A, 2A, 3A"],
  ["12437", "Secunderabad Rajdhani", "Rajdhani Express", "06:00", "05:00", "23h 00m", "1,661 km", ["SC", "NGP", "BPL", "VGLJ", "GWL", "AGC", "NDLS"], "Daily", "1A, 2A, 3A"],
  ["12439", "Ranchi Rajdhani Express", "Rajdhani Express", "18:25", "10:50", "16h 25m", "1,249 km", ["RNC", "HTE", "BKSC", "GMO", "DHN", "GAYA", "DDU", "CNB", "NDLS"], "Daily", "1A, 2A, 3A"],
  ["12441", "Bilaspur Rajdhani", "Rajdhani Express", "14:00", "10:40", "20h 40m", "1,510 km", ["BSP", "R", "NGP", "BPL", "VGLJ", "AGC", "NDLS"], "Daily", "1A, 2A, 3A"],
  ["12951", "Mumbai Rajdhani Express", "Rajdhani Express", "17:00", "08:32", "15h 32m", "1,386 km", ["MMCT", "BVI", "ST", "BRC", "RTM", "KOTA", "NZM", "NDLS"], "Daily", "1A, 2A, 3A"],
  ["12953", "August Kranti Rajdhani", "Rajdhani Express", "17:10", "09:43", "16h 33m", "1,377 km", ["MMCT", "BVI", "ST", "BRC", "RTM", "KOTA", "NZM"], "Wed/Fri/Sun", "1A, 2A, 3A"],
  ["12957", "Swarna Jayanti Rajdhani", "Rajdhani Express", "17:45", "07:30", "13h 45m", "934 km", ["ADI", "BRC", "RTM", "KOTA", "JP", "NDLS"], "Daily", "1A, 2A, 3A"],
  ["22691", "Bengaluru Rajdhani", "Rajdhani Express", "20:00", "05:30", "33h 30m", "2,367 km", ["SBC", "SC", "NGP", "BPL", "VGLJ", "AGC", "NZM"], "Daily", "1A, 2A, 3A"],
  ["22811", "Bhubaneswar Rajdhani", "Rajdhani Express", "10:35", "09:55", "23h 20m", "1,800 km", ["BBS", "CTC", "KGP", "TATA", "GMO", "GAYA", "DDU", "CNB", "NDLS"], "Daily", "1A, 2A, 3A"],
  ["20501", "Agartala Rajdhani Express", "Rajdhani Express", "09:30", "10:45", "49h 15m", "2,562 km", ["AGTL", "LMG", "GHY", "NJP", "KIR", "PNBE", "DDU", "CNB", "NDLS"], "Wed/Sun", "1A, 2A, 3A"],
  ["22436", "Varanasi Vande Bharat", "Vande Bharat Express", "06:00", "14:00", "8h 00m", "759 km", ["NDLS", "CNB", "PRYJ", "BSB"], "Daily", "CC, EC"],
  ["20607", "Mysuru Vande Bharat", "Vande Bharat Express", "05:50", "12:20", "6h 30m", "497 km", ["MAS", "KPD", "SBC", "MYS"], "Daily", "CC, EC"],
  ["20901", "Gandhinagar Vande Bharat", "Vande Bharat Express", "06:10", "12:30", "6h 20m", "522 km", ["MMCT", "BVI", "ST", "BRC", "ADI", "GNC"], "Daily", "CC, EC"],
  ["22439", "Katra Vande Bharat", "Vande Bharat Express", "06:00", "14:00", "8h 00m", "655 km", ["NDLS", "UMB", "LDH", "JAT", "SVDK"], "Daily", "CC, EC"],
  ["20833", "Visakhapatnam - Secunderabad Vande Bharat", "Vande Bharat Express", "05:45", "14:15", "8h 30m", "698 km", ["VSKP", "BZA", "GNT", "WL", "SC"], "Daily", "CC, EC"],
  ["22223", "Solapur Vande Bharat", "Vande Bharat Express", "16:05", "22:40", "6h 35m", "455 km", ["CSMT", "KYN", "PUNE", "SUR"], "Daily", "CC, EC"],
  ["22225", "Shirdi Vande Bharat", "Vande Bharat Express", "06:20", "11:40", "5h 20m", "343 km", ["CSMT", "KYN", "NK", "SNSI"], "Daily", "CC, EC"],
  ["20643", "Coimbatore Vande Bharat", "Vande Bharat Express", "14:15", "20:15", "6h 00m", "497 km", ["MAS", "SA", "ED", "CBE"], "Daily", "CC, EC"],
  ["20633", "Kerala Vande Bharat", "Vande Bharat Express", "14:30", "22:35", "8h 05m", "586 km", ["KGQ", "CAN", "CLT", "SRR", "TCR", "ERS", "QLN", "TVC"], "Daily", "CC, EC"],
  ["22347", "Patna Vande Bharat", "Vande Bharat Express", "15:50", "22:20", "6h 30m", "532 km", ["HWH", "ASN", "GAYA", "PNBE"], "Daily", "CC, EC"],
  ["22895", "Puri Vande Bharat", "Vande Bharat Express", "06:10", "12:35", "6h 25m", "502 km", ["HWH", "KGP", "CTC", "BBS", "PURI"], "Daily", "CC, EC"],
  ["20977", "Ajmer - Delhi Vande Bharat", "Vande Bharat Express", "06:20", "11:35", "5h 15m", "429 km", ["AII", "JP", "NDLS"], "Daily", "CC, EC"],
  ["22457", "Dehradun Vande Bharat", "Vande Bharat Express", "17:50", "22:35", "4h 45m", "302 km", ["ANVT", "HW", "DDN"], "Daily", "CC, EC"],
  ["22549", "Gorakhpur - Lucknow Vande Bharat", "Vande Bharat Express", "06:05", "10:20", "4h 15m", "296 km", ["GKP", "BST", "GD", "LKO"], "Daily", "CC, EC"],
  ["20825", "Bilaspur - Nagpur Vande Bharat", "Vande Bharat Express", "06:45", "12:15", "5h 30m", "412 km", ["BSP", "R", "NGP"], "Daily", "CC, EC"],
  ["20661", "Bengaluru - Dharwad Vande Bharat", "Vande Bharat Express", "05:45", "12:10", "6h 25m", "490 km", ["SBC", "YPR", "UBL"], "Daily", "CC, EC"],
  ["22479", "Jodhpur - Sabarmati Vande Bharat", "Vande Bharat Express", "04:50", "11:15", "6h 25m", "471 km", ["JU", "MJ", "ABR", "ADI"], "Daily", "CC, EC"],
  ["20669", "Gandhinagar - Khajuraho Vande Bharat", "Vande Bharat Express", "06:00", "16:20", "10h 20m", "768 km", ["GNC", "ADI", "RTM", "VGLJ", "BPL"], "Daily", "CC, EC"],
  ["20834", "Secunderabad - Tirupati Vande Bharat", "Vande Bharat Express", "06:00", "13:30", "7h 30m", "531 km", ["SC", "GNT", "BZA", "GDR", "TPTY"], "Daily", "CC, EC"],
  ["12259", "Sealdah - Bikaner Duronto", "Duronto Express", "17:00", "19:15", "26h 15m", "1,914 km", ["SDAH", "BWN", "DHN", "DDU", "CNB", "NDLS", "BKN"], "Fri", "1A, 2A, 3A"],
  ["12245", "Howrah - Yesvantpur Duronto", "Duronto Express", "10:50", "16:00", "29h 10m", "1,947 km", ["HWH", "BBS", "VSKP", "BZA", "RU", "YPR"], "Wed/Sun", "2A, 3A"],
  ["12261", "Mumbai CSMT - Howrah Duronto", "Duronto Express", "17:15", "20:15", "27h 00m", "1,968 km", ["CSMT", "BSL", "NGP", "R", "BSP", "TATA", "KGP", "HWH"], "Wed/Sun", "1A, 2A, 3A"],
  ["12267", "Mumbai - Ahmedabad Duronto", "Duronto Express", "23:00", "08:30", "9h 30m", "492 km", ["MMCT", "ST", "BRC", "ADI"], "Mon/Thu/Sat", "1A, 2A, 3A"],
  ["12269", "Chennai - Nizamuddin Duronto", "Duronto Express", "06:35", "10:35", "28h 00m", "2,175 km", ["MAS", "BZA", "NGP", "BPL", "VGLJ", "NZM"], "Wed/Sat", "1A, 2A, 3A"],
  ["12283", "Ernakulam - Hazrat Nizamuddin Duronto", "Duronto Express", "11:00", "19:35", "32h 35m", "2,135 km", ["ERS", "SRR", "CLT", "SC", "NGP", "BPL", "VGLJ", "NZM"], "Wed", "2A, 3A"],
  ["12290", "Nagpur - Mumbai Duronto", "Duronto Express", "20:40", "08:05", "11h 25m", "837 km", ["NGP", "BSL", "CSMT"], "Thu/Sat", "1A, 2A, 3A"],
  ["15906", "Vivek Express", "Superfast Express", "19:25", "22:00", "74h 35m", "4,189 km", ["DBRG", "GHY", "NJP", "KGP", "BBS", "VSKP", "BZA", "RU", "CBE", "ERS", "TVC", "CAPE"], "Mon", "2A, 3A, SL"],
  ["12137", "Punjab Mail", "Superfast Mail", "19:35", "05:10", "33h 35m", "1,930 km", ["CSMT", "BSL", "BPL", "GWL", "AGC", "NDLS", "LDH", "FZR"], "Daily", "1A, 2A, 3A, SL"],
  ["12138", "Punjab Mail (Up)", "Superfast Mail", "08:30", "00:30", "16h 00m", "1,930 km", ["FZR", "LDH", "NDLS", "AGC", "GWL", "BPL", "BSL", "CSMT"], "Daily", "1A, 2A, 3A, SL"],
  ["12621", "Tamil Nadu Express", "Superfast Express", "22:00", "06:30", "32h 30m", "2,175 km", ["MAS", "BZA", "WL", "NGP", "ET", "BPL", "VGLJ", "AGC", "NDLS"], "Daily", "1A, 2A, 3A, SL"],
  ["12622", "New Delhi - Tamil Nadu Express", "Superfast Express", "22:30", "07:00", "32h 30m", "2,175 km", ["NDLS", "AGC", "VGLJ", "BPL", "ET", "NGP", "WL", "BZA", "MAS"], "Daily", "1A, 2A, 3A, SL"],
  ["12625", "Kerala Express", "Superfast Express", "11:35", "13:15", "49h 40m", "3,032 km", ["NDLS", "CNB", "PRYJ", "BSB", "DDU", "GAYA", "BZA", "RU", "SA", "ED", "ERS", "TVC"], "Daily", "1A, 2A, 3A, SL"],
  ["12626", "Kerala Superfast Express", "Superfast Express", "20:10", "21:55", "49h 45m", "3,032 km", ["TVC", "QLN", "ERS", "TCR", "SRR", "CBE", "SA", "RU", "GNT", "BZA", "BSB", "CNB", "NDLS"], "Daily", "1A, 2A, 3A, SL"],
  ["12627", "Karnataka Express", "Superfast Express", "14:20", "08:00", "41h 40m", "2,397 km", ["SBC", "GTL", "NGP", "BPL", "GWL", "AGC", "NDLS"], "Daily", "1A, 2A, 3A, SL"],
  ["12628", "Karnataka Express (Down)", "Superfast Express", "10:30", "08:00", "45h 30m", "2,397 km", ["NDLS", "AGC", "GWL", "BPL", "NGP", "GTL", "SBC"], "Daily", "1A, 2A, 3A, SL"],
  ["12649", "Karnataka Sampark Kranti Express", "Superfast Express", "21:15", "22:50", "25h 35m", "1,476 km", ["YPR", "UBL", "BJP", "SC", "NGP", "BPL", "NDLS"], "Daily", "2A, 3A, SL"],
  ["12670", "Ganga Kaveri Express", "Superfast Express", "18:30", "12:00", "41h 30m", "2,247 km", ["MAS", "SA", "MDU", "TEN", "NCB", "TVC"], "Daily", "2A, 3A, SL"],
  ["12721", "Dakshin Express", "Superfast Express", "12:00", "15:35", "27h 35m", "1,728 km", ["HYB", "SC", "NGP", "JBP", "BPL", "VGLJ", "AGC", "NDLS"], "Daily", "1A, 2A, 3A, SL"],
  ["12723", "Telangana Express", "Superfast Express", "06:00", "07:40", "25h 40m", "1,677 km", ["HYB", "SC", "KZJ", "NGP", "BPL", "VGLJ", "AGC", "NDLS"], "Daily", "1A, 2A, 3A, SL"],
  ["12759", "Charminar Express", "Superfast Express", "18:45", "08:40", "13h 55m", "792 km", ["HYB", "SC", "GNT", "BZA", "RU", "MAS"], "Daily", "2A, 3A, SL"],
  ["12763", "Padmavati Express", "Superfast Express", "15:15", "08:30", "17h 15m", "1,082 km", ["HYB", "SC", "GNT", "BZA", "CTC", "BBS"], "Daily", "2A, 3A, SL"],
  ["12779", "Goa Express (Up)", "Superfast Express", "08:35", "16:00", "31h 25m", "1,878 km", ["VSG", "MAO", "PUNE", "BSL", "BPL", "GWL", "AGC", "NZM"], "Daily", "1A, 2A, 3A, SL"],
  ["12780", "Goa Express", "Superfast Express", "15:15", "18:50", "27h 35m", "1,878 km", ["NZM", "AGC", "GWL", "BPL", "BSL", "PUNE", "MAO", "VSG"], "Daily", "1A, 2A, 3A, SL"],
  ["12801", "Purushottam Express", "Superfast Express", "21:55", "04:00", "30h 05m", "1,864 km", ["PURI", "BBS", "CTC", "KGP", "TATA", "GAYA", "DDU", "PRYJ", "CNB", "NDLS"], "Daily", "1A, 2A, 3A, SL"],
  ["12841", "Coromandel Express", "Superfast Express", "14:30", "17:00", "26h 30m", "1,662 km", ["HWH", "KGP", "BBS", "CTC", "VSKP", "BZA", "MAS"], "Daily", "1A, 2A, 3A, SL"],
  ["12842", "Chennai - Howrah Coromandel", "Superfast Express", "08:45", "10:15", "25h 30m", "1,662 km", ["MAS", "BZA", "VSKP", "CTC", "BBS", "KGP", "HWH"], "Daily", "1A, 2A, 3A, SL"],
  ["12859", "Gitanjali Express", "Superfast Express", "06:00", "12:30", "30h 30m", "1,968 km", ["CSMT", "KYN", "BSL", "NGP", "R", "BSP", "TATA", "KGP", "HWH"], "Daily", "1A, 2A, 3A, SL"],
  ["12869", "Howrah - Mumbai Gitanjali Express", "Superfast Express", "14:00", "20:35", "30h 35m", "1,968 km", ["HWH", "KGP", "TATA", "BSP", "R", "NGP", "BSL", "KYN", "CSMT"], "Daily", "1A, 2A, 3A, SL"],
  ["12891", "BLGR Superfast Express", "Superfast Express", "20:30", "08:00", "35h 30m", "2,113 km", ["BBS", "CTC", "VSKP", "BZA", "GNT", "GTL", "YPR", "SBC"], "Daily", "2A, 3A, SL"],
  ["12903", "Golden Temple Mail", "Superfast Mail", "21:10", "08:15", "35h 05m", "1,893 km", ["MMCT", "ST", "BRC", "RTM", "KOTA", "NZM", "UMB", "LDH", "ASR"], "Daily", "1A, 2A, 3A, SL"],
  ["12904", "Amritsar - Mumbai Golden Temple Mail", "Superfast Mail", "21:25", "08:00", "34h 35m", "1,893 km", ["ASR", "LDH", "UMB", "NZM", "KOTA", "RTM", "BRC", "ST", "MMCT"], "Daily", "1A, 2A, 3A, SL"],
  ["12909", "Bandra - Garib Rath Express", "Garib Rath Express", "20:00", "16:15", "20h 15m", "1,377 km", ["BDTS", "ST", "BRC", "RTM", "KOTA", "NZM"], "Wed/Sat/Sun", "3A"],
  ["12919", "Malwa Express", "Superfast Express", "23:40", "11:30", "35h 50m", "1,468 km", ["MMCT", "ST", "BRC", "RTM", "UJN", "BPL", "BPL", "JBP", "PRYJ", "CNB", "LKO"], "Daily", "1A, 2A, 3A, SL"],
  ["12925", "Paschim Express", "Superfast Express", "18:00", "16:50", "46h 50m", "2,479 km", ["BVI", "MMCT", "ST", "BRC", "RTM", "KOTA", "NDLS", "UMB", "LDH", "JUC", "ASR"], "Daily", "1A, 2A, 3A, SL"],
  ["12989", "Ajmer - Dadar Express", "Superfast Express", "20:40", "14:00", "17h 20m", "1,038 km", ["AII", "ABR", "ADI", "ST", "BRC", "MMCT"], "Daily", "2A, 3A, SL"],
  ["13005", "Howrah - Amritsar Mail", "Mail Express", "19:40", "16:35", "44h 55m", "1,922 km", ["HWH", "ASN", "DHN", "DDU", "PRYJ", "CNB", "NDLS", "UMB", "LDH", "JUC", "ASR"], "Daily", "1A, 2A, 3A, SL"],
  ["13009", "Doon Express", "Express", "21:50", "09:20", "35h 30m", "1,566 km", ["HWH", "ASN", "DHN", "DDU", "CNB", "NDLS", "MB", "SLD", "HW", "DDN"], "Daily", "1A, 2A, 3A, SL"],
  ["12391", "Shramjeevi Express", "Superfast Express", "13:10", "04:40", "15h 30m", "1,001 km", ["PNBE", "DDU", "PRYJ", "CNB", "NDLS"], "Daily", "2A, 3A, SL"],
  ["12393", "Sampoorna Kranti Express", "Superfast Express", "19:25", "10:00", "14h 35m", "997 km", ["RJPB", "PNBE", "DDU", "CNB", "NDLS"], "Daily", "1A, 2A, 3A, SL"],
  ["12401", "Nanda Devi Express", "Superfast Express", "22:50", "05:40", "6h 50m", "315 km", ["NDLS", "NZM", "HW", "DDN"], "Daily", "2A, 3A, SL"],
  ["12417", "Prayagraj Express", "Superfast Express", "22:10", "07:00", "8h 50m", "635 km", ["PRYJ", "CNB", "NDLS"], "Daily", "1A, 2A, 3A, SL"],
  ["12555", "Gorakhdham Express", "Superfast Express", "16:35", "12:40", "20h 05m", "1,036 km", ["GKP", "BST", "GD", "LKO", "CNB", "NDLS", "BTI"], "Daily", "2A, 3A, SL"],
  ["12583", "Lucknow - Anand Vihar AC Express", "Superfast Express", "23:00", "05:00", "6h 00m", "512 km", ["LKO", "CNB", "NDLS"], "Daily", "2A, 3A"],
  ["12615", "Grand Trunk Express", "Superfast Express", "18:50", "06:30", "35h 40m", "2,186 km", ["MAS", "BZA", "WL", "NGP", "ET", "BPL", "VGLJ", "GWL", "AGC", "NDLS"], "Daily", "1A, 2A, 3A, SL"],
  ["12618", "Mangala Lakshadweep Express", "Superfast Express", "21:10", "23:05", "49h 55m", "3,066 km", ["ERS", "SRR", "CLT", "CAN", "MAJN", "MAO", "PNVL", "CSMT", "BSL", "BPL", "VGLJ", "AGC", "NZM"], "Daily", "2A, 3A, SL"],
  ["12163", "Mumbai LTT - Chennai Superfast", "Superfast Express", "18:45", "16:30", "21h 45m", "1,268 km", ["LTT", "KYN", "PUNE", "SUR", "GNT", "BZA", "RU", "MAS"], "Daily", "2A, 3A, SL"],
  ["12167", "Mumbai LTT - Varanasi Express", "Superfast Express", "10:30", "14:30", "28h 00m", "1,489 km", ["LTT", "BSL", "NGP", "JBP", "PRYJ", "BSB"], "Daily", "2A, 3A, SL"],
  ["12229", "Lucknow Mail", "Mail Express", "22:30", "04:40", "6h 10m", "512 km", ["NDLS", "ALJN", "CNB", "LKO"], "Daily", "1A, 2A, 3A, SL"],
  ["12463", "Rajkot - Hazrat Nizamuddin Express", "Superfast Express", "00:05", "21:30", "45h 25m", "1,849 km", ["AII", "JP", "KOTA", "NZM", "NDLS"], "Daily", "2A, 3A, SL"],
  ["12477", "Jaisalmer - Delhi Sarai Rohilla", "Superfast Express", "18:00", "11:30", "17h 30m", "887 km", ["JU", "BKN", "BTI", "NZM"], "Daily", "2A, 3A"],
  ["12483", "Amritsar - Kochuveli Express", "Superfast Express", "13:35", "18:00", "52h 25m", "2,780 km", ["ASR", "LDH", "NDLS", "AGC", "CNB", "BSB", "DDU", "GAYA", "TATA", "BBS", "VSKP", "BZA", "RU", "TVC"], "Wed", "2A, 3A, SL"],
  ["12502", "Poorvottar Sampark Kranti Express", "Superfast Express", "10:15", "12:00", "49h 45m", "2,834 km", ["NDLS", "CNB", "BSB", "PNBE", "NJP", "GHY", "DBRG"], "Wed/Sun", "2A, 3A, SL"],
  ["12505", "Kamakhya - Anand Vihar North East Express", "Superfast Express", "21:15", "09:00", "35h 45m", "2,082 km", ["GHY", "NJP", "KIR", "PNBE", "DDU", "CNB", "NDLS"], "Daily", "2A, 3A, SL"],
  ["12521", "Rapti Sagar Express", "Superfast Express", "16:15", "08:00", "39h 45m", "2,133 km", ["ERS", "TCR", "SRR", "CLT", "SC", "NGP", "JBP", "CNB", "LKO", "GKP"], "Thu", "2A, 3A, SL"],
  ["12611", "Chennai - Mumbai Garib Rath", "Garib Rath Express", "13:50", "19:40", "29h 50m", "1,279 km", ["MAS", "BZA", "SC", "PUNE", "CSMT"], "Thu/Sun", "3A"],
  ["12617", "Mangala Express", "Superfast Express", "10:30", "12:00", "49h 30m", "3,066 km", ["NZM", "AGC", "BPL", "BSL", "PNVL", "MAO", "MAJN", "CLT", "SRR", "ERS"], "Daily", "2A, 3A, SL"],
  ["12647", "Kongu Express", "Superfast Express", "20:00", "15:00", "19h 00m", "1,114 km", ["MAS", "SA", "CBE", "ERS"], "Daily", "2A, 3A, SL"],
  ["12653", "Rockfort Express", "Superfast Express", "21:45", "08:15", "10h 30m", "516 km", ["MAS", "VM", "TPJ", "MDU"], "Daily", "2A, 3A, SL"],
  ["12671", "Nilgiri Express", "Express", "21:15", "08:40", "11h 25m", "516 km", ["MAS", "SA", "ED", "CBE"], "Daily", "2A, 3A, SL"],
  ["12685", "Mangalore - Chennai Express", "Superfast Express", "18:00", "10:50", "16h 50m", "787 km", ["MAJN", "MAQ", "CLT", "SRR", "TCR", "ERS", "QLN", "TVC"], "Daily", "2A, 3A, SL"],
  ["12722", "Dakshin Express (Return)", "Superfast Express", "21:30", "04:00", "30h 30m", "1,728 km", ["NDLS", "AGC", "GWL", "BPL", "JBP", "NGP", "SC"], "Daily", "1A, 2A, 3A, SL"],
  ["12765", "Visakha Express", "Superfast Express", "14:30", "07:15", "16h 45m", "948 km", ["SC", "GNT", "BZA", "CTC", "BBS", "VSKP"], "Daily", "2A, 3A, SL"],
  ["12839", "Howrah - Chennai Mail", "Superfast Mail", "23:55", "03:45", "27h 50m", "1,662 km", ["HWH", "KGP", "BBS", "VSKP", "BZA", "RU", "MAS"], "Daily", "1A, 2A, 3A, SL"],
  ["12863", "Howrah - Yesvantpur Express", "Superfast Express", "23:15", "05:30", "30h 15m", "1,947 km", ["HWH", "KGP", "BBS", "VSKP", "BZA", "GNT", "SC", "YPR"], "Daily", "2A, 3A, SL"],
  ["12871", "Ispat Express", "Superfast Express", "21:40", "08:15", "34h 35m", "2,043 km", ["HWH", "TATA", "R", "NGP", "BPL", "VGLJ", "AGC", "NDLS"], "Daily", "2A, 3A, SL"],
  ["12977", "Marusagar Express", "Superfast Express", "20:25", "13:00", "40h 35m", "2,462 km", ["ERS", "SRR", "CLT", "CAN", "MAJN", "UD", "MAO", "PNVL", "ST", "BRC", "RTM", "KOTA", "SWM", "JP", "AII"], "Wed/Sun", "2A, 3A, SL"],
  ["16595", "Panchaganga Express", "Express", "18:50", "08:25", "13h 35m", "651 km", ["SBC", "YPR", "MAJN", "UD", "KAWR"], "Daily", "2A, 3A, SL"],
  ["16209", "Ajmer - Mysuru Express", "Express", "15:30", "23:00", "55h 30m", "2,610 km", ["AII", "JP", "KOTA", "RTM", "BRC", "ST", "BSL", "SC", "GTL", "YPR", "SBC", "MYS"], "Thu", "2A, 3A, SL"],
  ["16505", "Bangalore - Gandhidham Express", "Express", "21:45", "16:00", "42h 15m", "2,079 km", ["SBC", "GTL", "SC", "NGP", "BPL", "RTM", "BRC", "ADI"], "Mon/Thu", "2A, 3A, SL"],
  ["19201", "Porbandar - Surat Saurashtra Express", "Express", "11:45", "06:30", "18h 45m", "706 km", ["ADI", "BRC", "ST", "BVI", "MMCT"], "Daily", "2A, 3A, SL"],
  ["19311", "Indore - Patna Express", "Express", "14:50", "19:30", "28h 40m", "1,164 km", ["UJN", "RTM", "KOTA", "CNB", "PRYJ", "BSB", "DDU", "PNBE"], "Mon/Wed/Sat", "2A, 3A, SL"],
  ["12193", "Yesvantpur - Jabalpur Express", "Superfast Express", "22:30", "07:00", "32h 30m", "1,620 km", ["YPR", "GTL", "SC", "NGP", "JBP"], "Wed/Sat", "2A, 3A, SL"],
  ["18001", "Howrah - Jagdalpur Express", "Express", "14:25", "17:00", "26h 35m", "1,167 km", ["HWH", "KGP", "TATA", "BBS", "CTC", "VSKP", "SBP"], "Daily", "2A, 3A, SL"]
];

export const TRAINS = TRAINS_DATA.map(([number, name, type, departure, arrival, duration, distance, codes, runsOn, classes]) => {
  const fromCode = codes[0];
  const toCode = codes[codes.length - 1];
  const from = STATIONS[fromCode][0];
  const to = STATIONS[toCode][0];

  const [dh, dm] = departure.split(':').map(Number);
  const [ah, am] = arrival.split(':').map(Number);
  let durM = 0;

  if (duration && duration.includes('h')) {
    const parts = duration.split('h');
    const h = parseInt(parts[0]) || 0;
    const m = parseInt(parts[1]) || 0;
    durM = h * 60 + m;
  } else {
    let diff = (ah * 60 + am) - (dh * 60 + dm);
    if (diff < 0) diff += 1440;
    durM = diff;
  }

  const depTotal = dh * 60 + dm;
  const totalStops = codes.length;

  const fmtTime = (totalMinutes) => {
    const norm = totalMinutes % 1440;
    const hh = String(Math.floor(norm / 60)).padStart(2, '0');
    const mm = String(norm % 60).padStart(2, '0');
    return `${hh}:${mm}`;
  };

  const distKm = parseInt(distance ? distance.replace(/[^0-9]/g, '') : '1000') || 1000;

  const stops = codes.map((code, idx) => {
    const isSource = idx === 0;
    const isDest = idx === totalStops - 1;

    let arr, dep, halt, day;

    if (isSource) {
      arr = "—";
      dep = departure;
      halt = "—";
      day = 1;
    } else if (isDest) {
      arr = arrival;
      dep = "—";
      halt = "—";
      day = Math.floor((depTotal + durM) / 1440) + 1;
    } else {
      const frac = idx / (totalStops - 1);
      const arrM = depTotal + Math.round(durM * frac);
      const haltMin = (idx % 3 === 0 ? 10 : idx % 2 === 0 ? 5 : 2);
      const depM = arrM + haltMin;
      arr = fmtTime(arrM);
      dep = fmtTime(depM);
      halt = `${haltMin}m`;
      day = Math.floor(arrM / 1440) + 1;
    }

    return {
      seq: idx + 1,
      code,
      name: STATIONS[code][0],
      lat: STATIONS[code][1],
      lng: STATIONS[code][2],
      arr,
      dep,
      halt,
      plat: String((idx % 4) + 1),
      day,
      km: Math.round(distKm * (idx / (totalStops - 1)))
    };
  });

  return {
    number,
    name,
    type,
    from,
    to,
    fromCode,
    toCode,
    departure,
    arrival,
    duration,
    distance,
    runsOn,
    classes,
    stops
  };
});

export function searchTrains(query) {
  if (!query || !query.trim()) return TRAINS;

  const q = query.trim().toLowerCase();

  return TRAINS.filter(t =>
    t.number.includes(q) ||
    t.name.toLowerCase().includes(q) ||
    t.from.toLowerCase().includes(q) ||
    t.to.toLowerCase().includes(q) ||
    t.stops.some(s => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q))
  );
}