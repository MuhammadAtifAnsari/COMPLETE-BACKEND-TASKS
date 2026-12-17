import express from 'express';
import uploadImage from '../services/serivce.storage.js';
import multer from 'multer';
import postModel from '../models/postModel.js';

const postRoute = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

// create-posts
postRoute.post('/', upload.single('image'), async (req, res) => {

    try {
     
        console.log(req.file);

        const result = await uploadImage(req.file.buffer);
        console.log(result);

        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption,
        });

        res.status(201).json({
            message: 'post created successfully!',
            posts: post
        });
        
    } catch (error) {
        console.log(error);
        console.log('error in create post');
        res.status(500).json({
            message: 'error in creating post'
        });
    }

});

// read | fethed-posts
postRoute.get('/', async (req, res) => {

    try {

        const getPost = await postModel.find();

        res.status(200).json({
            message: 'post fetched successfully!',
            posts: getPost,
        });
    
    } catch (error) {
        console.log(error);
        console.log('error in fetching posts');
        res.json({
            message: 'error in fetching posts'
        });
            
    }

});

// read | fetched-one-post
postRoute.get('/:id', async (req, res) => {

    try {
        
        const id = req.params.id;
        const getSinglePost = await postModel.findById(id);

        res.status(200).json({
            message: 'seingle post fetched successfull!',
            getSinglePost: getSinglePost,
        }); 

    } catch (error) {
        console.log(error);
        console.log('error in fetching single post');
        res.json({
            message: 'error in fetching single post',
        });
    }

});

export default postRoute;