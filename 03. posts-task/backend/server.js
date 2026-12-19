import app from './src/app.js';
import connectDb from './src/db/db.js';
import 'dotenv/config';

const port = 3000;

const startServer = async () => {
    try {
        await connectDb();
    
        app.listen(port, () => {
            console.log(`server is running on port ${port}`);
        });
    } catch (error) {
        
    }
}

startServer();