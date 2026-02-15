import express from 'express';

const app = express();

app.get('/',(req,res) => { 
    res.send('server is ready');
});
const port = process.env.port || 3000;

app.get('/api/jokes',(req,res) => { 
    const jokes = [
        {
            id : 1,
            title: 'a joke',
            content: ' this is a joke'
        },

          {
            id : 2,
            title: 'second joke',
            content: ' this is second joke'
        },
          {
            id : 3,
            title: 'third joke',
            content: ' this is third joke'
        },
          {
            id : 4,
            title: 'fourth joke',
            content: ' this is fouth joke'
        },
    ] ;
    res.send(jokes);
})

app.listen(port, () => { 
    console.log(`sever at http://localhost:${port}`);
});