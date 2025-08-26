import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';

AWS.config.update({
  accessKeyId: 'your-access-key-id',
  secretAccessKey: 'your-secret-access-key',
  region: 'your-region'
});

const s3 = new AWS.S3();

class FileService {
  public upload = multer({
    storage: multerS3({
      s3: s3,
      bucket: 'your-bucket-name',
      acl: 'public-read',
      key: function (req, file, cb) {
        cb(null, Date.now().toString() + '-' + file.originalname);
      }
    })
  });

  public async deleteFile(key: string) {
    try {
      await s3.deleteObject({
        Bucket: 'your-bucket-name',
        Key: key
      }).promise();
      console.log('File deleted successfully:', key);
    } catch (error) {
      console.error('S3 delete error:', error);
    }
  }
}

export default new FileService();