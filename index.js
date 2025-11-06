const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// ✅ Connect routes to models
app.use('/registration', require('/routes/Registration'));
app.use('/attendee', require('./routes/Attendee'));
app.use('/conference', require('./routes/Conference'));
app.use('/payment', require('./routes/Payment'));
app.use('/records', require('./routes/Records'));

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
