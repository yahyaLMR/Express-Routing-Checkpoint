// Middleware to restrict access to working hours: Monday-Friday 09:00-17:00 local server time
// Allows override for testing via env: FORCE_OPEN=true or FORCE_CLOSED=true
module.exports = function workingHours(req, res, next) {
  if (process.env.FORCE_OPEN === 'true') {
    return next();
  }
  if (process.env.FORCE_CLOSED === 'true') {
    return renderClosed(res);
  }

  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = now.getHours(); // 0-23

  const isWeekday = day >= 1 && day <= 5;
  const inWorkingHours = hour >= 9 && hour < 17; // 09:00 inclusive, 17:00 exclusive

  if (isWeekday && inWorkingHours) {
    return next();
  }

  return renderClosed(res);
};

function renderClosed(res) {
  res.status(403).render('closed', {
    title: 'Closed',
    message: 'The web application is only available Monday to Friday, from 09:00 to 17:00.'
  });
}
