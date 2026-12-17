import app from './src/app.js';
import connectDb from './src/db/db.js';

const port = 3000;

connectDb();

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});