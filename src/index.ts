import express from 'express';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello, I\'m a little penguin. My name is Doudou. I like my little master a lot.');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});