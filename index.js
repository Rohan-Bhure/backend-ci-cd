import express from 'express';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
}); 

const posts=[
    {
        id:1,
        title:"First Post",
        content:"This is the content of the first post"
    },{
        id:2,
        title:"Second Post",
        content:"This is the content of the second post"
    }
]
app.get('/posts', (req, res) => {
  res.json(posts);
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
})
