exports.showLogin = (req, res) => {
  res.send('Login Page');
};

exports.login = (req, res) => {
  const { username, password } = req.body;
  
  // Mock user
  const user = { username: 'admin', password: '1234' };

  if (username === user.username && password === user.password) {
    res.send('Login successful');
  } else {
    res.status(401).send('Invalid credentials');
  }
};

exports.logout = (req, res) => {
  res.send('Logged out');
};
