import { createUploadthing } from 'uploadthing/next';
import { UploadThingError } from 'uploadthing/server';

const f = createUploadthing();

const auth = (req) => ({ id: 'user' });

export const ourFileRouter = {
  imageUploader: f({ image: { maxFileSize: '4MB', maxFileCount: 10 } })
    .middleware(async (req) => {
      const authHeader = req.headers.get('Authorization');
      if (authHeader !== `Bearer ${process.env.ADMIN_API_KEY}`) {
        throw new UploadThingError('Unauthorized');
      }
      return { userId: 'user' };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      return { uploadedBy: metadata.userId, url: file.url };
    }),
};
