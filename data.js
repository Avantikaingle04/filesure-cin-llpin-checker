/* Reference data and settings. Loaded first; other scripts use these globals. */

// MCA state / UT codes (legacy codes included because older CINs still use them)
const STATES = {
  AN: 'Andaman & Nicobar Islands', AP: 'Andhra Pradesh', AR: 'Arunachal Pradesh', AS: 'Assam', BR: 'Bihar',
  CH: 'Chandigarh', CG: 'Chhattisgarh', CT: 'Chhattisgarh', DD: 'Daman & Diu', DN: 'Dadra & Nagar Haveli',
  DL: 'Delhi', GA: 'Goa', GJ: 'Gujarat', HR: 'Haryana', HP: 'Himachal Pradesh', JK: 'Jammu & Kashmir',
  JH: 'Jharkhand', KA: 'Karnataka', KL: 'Kerala', LA: 'Ladakh', LD: 'Lakshadweep', MP: 'Madhya Pradesh',
  MH: 'Maharashtra', MN: 'Manipur', ML: 'Meghalaya', MZ: 'Mizoram', NL: 'Nagaland', OR: 'Odisha', OD: 'Odisha',
  PY: 'Puducherry', PB: 'Punjab', RJ: 'Rajasthan', SK: 'Sikkim', TN: 'Tamil Nadu', TG: 'Telangana',
  TS: 'Telangana', TR: 'Tripura', UP: 'Uttar Pradesh', UK: 'Uttarakhand', UR: 'Uttarakhand', WB: 'West Bengal'
};

// Characters 13-15 of a CIN
const TYPES = {
  PLC: 'Public Limited Company',
  PTC: 'Private Limited Company',
  OPC: 'One Person Company',
  GOI: 'Government company (Central)',
  SGC: 'Government company (State)',
  FTC: 'Subsidiary of a foreign company',
  FLC: 'Foreign company (FLC)',
  NPL: 'Not-for-profit company (Section 8)',
  GAP: 'Guarantee & association, public',
  GAT: 'Guarantee & association, private',
  ULT: 'Unlimited company'
};

// Types that cannot be listed on a stock exchange
const PRIVATE = ['PTC', 'OPC', 'GAT', 'FTC'];

const YEAR = new Date().getFullYear();
const MAX = 5000;   // maximum entries checked per paste
const PAGE = 100;   // rows drawn at first; "Show more" adds 200 at a time

// Realistic valid and invalid examples for the "Load sample data" button
const SAMPLE = [
  'L17110MH1973PLC019786',   // Reliance Industries
  'L85110KA1981PLC013115',   // Infosys
  'U51103MH2007PTC168016',   // Reliance Industries Holding Pvt Ltd
  'U74999DL2016OPC312007',
  'U85110TG2019NPL123456',
  'AAA-1234',
  'ABC-5678',
  'l85110ka1981plc013115',   // lower case: accepted with a note
  'L17110MH1973PLC01978',    // 20 characters
  'U74999XX2016PTC123456',   // unknown state
  'U74999DL2031PTC123456',   // future year
  'X72900KA2012PTC065432',   // bad first letter
  'U72900KA2012ABC065432',   // unknown type
  'AAA1234',                 // LLPIN missing hyphen
  'L17110MH1973PTC019786',   // private but marked listed
  'L17110MH1973PLC019786'    // duplicate
];
