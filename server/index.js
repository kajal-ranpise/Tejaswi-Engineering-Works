const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: 'Fasteners',
    category: 'Fasteners',
    description: 'High-precision bolts, nuts, screws, and washers manufactured to IS/DIN standards. Available in mild steel, stainless steel, and alloy steel.',
    subcategories: ['Hex Bolts', 'Socket Head Screws', 'Hex Nuts', 'Spring Washers', 'Stud Bolts', 'Foundation Bolts'],
    materials: ['Mild Steel', 'Stainless Steel SS304/SS316', 'Alloy Steel', 'Brass', 'Nylon'],
    standards: ['IS 1367', 'DIN 931', 'DIN 933', 'ISO 4014']
  },
  {
    id: 2,
    name: 'Fixtures',
    category: 'Fixtures',
    description: 'Custom-designed machining fixtures and jigs for accurate and repeatable component manufacturing. Designed for CNC and VMC operations.',
    subcategories: ['Milling Fixtures', 'Drilling Jigs', 'Welding Fixtures', 'Turning Fixtures', 'Inspection Fixtures'],
    materials: ['EN8', 'EN24', 'EN31', 'Mild Steel', 'Cast Iron'],
    standards: ['Customer Specification', 'Drawing-Based']
  },
  {
    id: 3,
    name: 'Rotary Tables',
    category: 'Rotary Tables',
    description: 'Precision rotary tables for CNC machining centers. High rigidity worm gear drives ensuring accurate indexing and smooth rotation.',
    subcategories: ['Horizontal Rotary Tables', 'Vertical Rotary Tables', 'Tilting Rotary Tables', 'CNC Rotary Tables'],
    materials: ['Cast Iron Body', 'Hardened Steel Gears'],
    standards: ['DIN 2080', 'ISO 702']
  },
  {
    id: 4,
    name: 'Dowel Pins',
    category: 'Dowel Pins',
    description: 'Precision ground dowel pins for accurate positioning and alignment of machine components. Available in standard and custom sizes.',
    subcategories: ['Parallel Dowel Pins', 'Taper Dowel Pins', 'Grooved Pins', 'Slotted Spring Pins', 'Roll Pins'],
    materials: ['Alloy Steel', 'Stainless Steel', 'Case Hardened Steel'],
    standards: ['IS 6688', 'DIN 7', 'DIN 6325', 'ISO 8734']
  },
  {
    id: 5,
    name: 'Precision Components',
    category: 'Precision Components',
    description: 'CNC turned and milled precision components as per customer drawings. Tight tolerance components for automotive, aerospace, and industrial applications.',
    subcategories: ['Turned Parts', 'Milled Parts', 'Gear Components', 'Shafts', 'Bushes & Sleeves'],
    materials: ['EN8', 'EN24', 'SS304', 'Aluminum', 'Brass', 'Bronze'],
    standards: ['As per Customer Drawing', 'IS/DIN Standards']
  },
  {
    id: 6,
    name: 'Tooling & Gauges',
    category: 'Tooling',
    description: 'Special purpose cutting tools, gauges, and inspection instruments for quality control and precision measurement.',
    subcategories: ['Go/No-Go Gauges', 'Thread Gauges', 'Profile Gauges', 'Special Form Tools', 'Mandrels'],
    materials: ['HSS', 'Carbide', 'Tool Steel'],
    standards: ['IS 3469', 'DIN Standards']
  }
];

const services = [
  {
    id: 1,
    name: 'CNC Machining',
    description: 'State-of-the-art CNC turning and milling services with tight tolerances up to ±0.005mm.',
    features: ['VMC & HMC Machining', 'CNC Turning', '4-Axis Machining', 'Complex Geometry Parts', 'Batch Production']
  },
  {
    id: 2,
    name: 'Fixture Design & Manufacturing',
    description: 'End-to-end fixture design from concept to delivery. Our engineers analyze your component and design cost-effective, durable fixtures.',
    features: ['3D CAD Design', 'Simulation & Validation', 'Rapid Prototyping', 'Production Fixtures', 'Rework & Repair']
  },
  {
    id: 3,
    name: 'Heat Treatment',
    description: 'In-house heat treatment facilities for case hardening, annealing, normalizing, and tempering.',
    features: ['Case Hardening', 'Through Hardening', 'Annealing', 'Normalizing', 'Stress Relieving']
  },
  {
    id: 4,
    name: 'Quality Inspection',
    description: 'Rigorous quality control using CMM, surface roughness testers, and calibrated gauges. PPAP documentation available.',
    features: ['CMM Inspection', 'Surface Roughness Testing', 'Hardness Testing', 'Dimensional Reports', 'PPAP Documentation']
  },
  {
    id: 5,
    name: 'Surface Treatment',
    description: 'Various surface finishing options to enhance corrosion resistance, wear resistance, and aesthetic appearance.',
    features: ['Electroplating', 'Black Oxide', 'Phosphating', 'Powder Coating', 'Anodizing']
  },
  {
    id: 6,
    name: 'Custom Fabrication',
    description: 'Welding, fabrication, and assembly services for custom mechanical assemblies and structures.',
    features: ['MIG/TIG Welding', 'Structural Fabrication', 'Assembly Services', 'Pipe Fitting', 'Sheet Metal Work']
  }
];

app.get('/api/products', (req, res) => {
  const { category } = req.query;
  if (category) {
    const filtered = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    return res.json(filtered);
  }
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

app.get('/api/services', (req, res) => {
  res.json(services);
});

app.post('/api/contact', (req, res) => {
  const { name, email, phone, company, message, subject } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Name, email, and message are required' });
  }
  console.log('New inquiry:', { name, email, phone, company, subject, message });
  res.json({ success: true, message: 'Thank you for your inquiry! We will get back to you within 24 hours.' });
});

app.get('/api/company', (req, res) => {
  res.json({
    name: 'Tejaswi Engineering Works',
    tagline: 'Precision Engineering Solutions',
    established: '2005',
    address: 'Industrial Area, Pune, Maharashtra - 411019',
    phone: '+91 98765 43210',
    email: 'info@tejaswiengineering.com',
    about: 'Tejaswi Engineering Works is a trusted manufacturer and supplier of precision engineering components. With over 18 years of experience, we serve automotive, aerospace, and industrial sectors.',
    certifications: ['ISO 9001:2015', 'IATF 16949'],
    clients: ['Tata Motors', 'Bajaj Auto', 'Thermax', 'Forbes Marshall']
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
