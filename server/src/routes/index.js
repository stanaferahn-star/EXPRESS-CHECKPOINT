import express from 'express';

const router = express.Router();

// Home page
router.get('/', (req, res) => {
  res.json({
    page: 'Home',
    title: 'Welcome to Our Website',
    message: 'This is the home page',
    content: 'Feel free to explore our services and contact us for more information.',
  });
});

// Our Services page
router.get('/services', (req, res) => {
  res.json({
    page: 'Our Services',
    title: 'Our Services',
    services: [
      {
        id: 1,
        name: 'Web Development',
        description: 'Professional web development services for your business',
      },
      {
        id: 2,
        name: 'Mobile Development',
        description: 'Build powerful mobile applications',
      },
      {
        id: 3,
        name: 'Consulting',
        description: 'Expert consulting for your technology needs',
      },
    ],
  });
});

// Contact us page
router.get('/contact', (req, res) => {
  res.json({
    page: 'Contact Us',
    title: 'Contact Us',
    message: 'Get in touch with us',
    contactInfo: {
      email: 'contact@example.com',
      phone: '+1 (555) 123-4567',
      address: '123 Main Street, City, Country',
      workingHours: 'Monday to Friday, 9:00 AM to 5:00 PM',
    },
  });
});

// Submit contact form
router.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      error: 'Missing required fields',
      message: 'Please provide name, email, and message.',
    });
  }

  res.status(200).json({
    success: true,
    message: `Thank you, ${name}! We have received your message and will get back to you soon.`,
    timestamp: new Date().toLocaleString(),
  });
});

export default router;
