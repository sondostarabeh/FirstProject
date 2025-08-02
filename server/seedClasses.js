import mongoose from 'mongoose';
import Class from './models/Class.js'; // ייבוא המודל
import classes from '../shared/Classesdata.js';

// התחברות למסד הנתונים
mongoose.connect('mongodb://localhost:27017/clubtime', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedDatabase = async () => {
  try {
    // מחיקת כל החוגים הקיימים במסד הנתונים
    await Class.deleteMany();
    console.log('All existing classes have been deleted.');

    // הוספת החוגים החדשים
    await Class.insertMany(classes);
    console.log('Classes have been added to the database.');

    // סגירת החיבור למסד הנתונים
    mongoose.connection.close();
  } catch (err) {
    console.error('Error seeding database:', err);
    mongoose.connection.close();
  }
};

seedDatabase();