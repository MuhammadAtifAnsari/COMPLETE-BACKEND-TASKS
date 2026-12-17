import ImageKit from '@imagekit/nodejs';
import 'dotenv/config';

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY, // This is the default and can be omitted
});

let uploadImage = async (buffer) => {

  const response = await client.files.upload({
    file: buffer.toString('base64'),
    fileName: 'image.jpg',
  });

  return response;

}

export default uploadImage;