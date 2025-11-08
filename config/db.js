import mongoose from 'mongoose';

export const connectDB = async () => {
  await mongoose
    .connect(
    "mongodb+srv://saundhariyar_db_user:foodapp@cluster0.j63umtz.mongodb.net/?appName=Cluster0"
    )
    .then(() => console.log('DB Connected'));
};
