const express = require('express');
const path = require('path');
const workingHours = require('./middleware/workingHours');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static assets first so CSS/JS/images are always available
app.use(express.static(path.join(__dirname, 'public')));

// Working hours middleware applies to all subsequent routes
app.use(workingHours);

// Routes
app.get('/', (req, res) => {
  res.render('home', { title: 'Home' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Our Services' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us' });
});

// 404 handler (optional)
app.use((req, res) => {
  res.status(404).render('closed', {
    title: 'Page Not Found',
    message:
      'The page you are looking for does not exist. Please use the navigation to find your way.'
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
