// Middleware to check if current time is within working hours
export const workingHoursMiddleware = (req, res, next) => {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hours = now.getHours();

  // Check if it's a weekday (Monday = 1 to Friday = 5)
  const isWeekday = dayOfWeek >= 1 && dayOfWeek <= 5;

  // Check if it's within working hours (9 to 17, meaning 9:00 to 16:59)
  const isWorkingHours = hours >= 9 && hours < 17;

  if (isWeekday && isWorkingHours) {
    // If within working hours, proceed
    next();
  } else {
    // If outside working hours, return error
    res.status(503).json({
      error: 'Service Unavailable',
      message: 'This web application is only available Monday to Friday, from 9:00 AM to 5:00 PM.',
      currentTime: now.toLocaleString(),
    });
  }
};
