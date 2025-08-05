// server/controllers/userController.js
import User from '../models/User.js';
import mongoose from 'mongoose';

// שליפת משתמש לפי ID
const getuserbyid = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};

const getallusers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    console.error('שגיאה בשליפת המשתמשים:', error.message);
    res.status(500).json({ message: 'שגיאה בשרת בשליפת המשתמשים' });
  }
};
// יצירת משתמש חדש
// בדיקת מייל קיים
const checkEmailExists = async (req, res) => {
  const { email } = req.query;
  if (!email) return res.status(400).json({ message: 'Email is required' });
  try {
    const user = await User.findOne({ email });
    res.json(!!user);
  } catch (err) {
    res.status(500).json({ message: 'Server error checking email' });
  }
};

// בדיקת שם משתמש קיים
const checkUsernameExists = async (req, res) => {
  const { username } = req.query;
  if (!username) return res.status(400).json({ message: 'Username is required' });
  try {
    const user = await User.findOne({ username });
    res.json(!!user);
  } catch (err) {
    res.status(500).json({ message: 'Server error checking username' });
  }
};

const addnewuser = async (req, res) => {
  try {
    const { email, username, password, firstName, lastName, phone } = req.body;

    if (!email || !username || !password || !firstName || !lastName || !phone) {
      return res.status(400).json({ message: 'נא למלא את כל השדות הנדרשים' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(409).json({ message: 'אימייל כבר רשום במערכת' });
    }
    const usernameExists = await User.findOne({ username });
    if (usernameExists) {
      return res.status(409).json({ message: 'שם המשתמש כבר רשום במערכת' });
    }

    const newUser = new User({ email, username, password, firstName, lastName, phone });
    await newUser.save();

    res.status(201).json({ message: 'המשתמש נרשם בהצלחה' });
  } catch (err) {
    // בדיקת שגיאת ולידציה של Mongoose
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ message: 'שדות לא תקינים', errors });
    }

    console.error('שגיאה ביצירת משתמש:', err);
    res.status(500).json({ error: 'ההרשמה נכשלה', details: err.message });
  }
};

// עדכון משתמש

const updateuser = async (req, res) => {
  const { id } = req.params;
  const updateFields = { ...req.body };
  console.log('raw id from params:', req.params.id);

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  try {
    const userId = new mongoose.Types.ObjectId(id);

    // הסרת שדות ריקים
    Object.keys(updateFields).forEach((key) => {
      const value = updateFields[key];
      if (value === '' || value === null || value === undefined) {
        delete updateFields[key];
      }
    });
console.log(userId)
    // שליפת המשתמש המקורי
    const currentUser = await User.findById(userId);
    console.log(currentUser)
    if (!currentUser) {
      return res.status(404).json({ message: 'משתמש לא נמצא' });
    }

    // בדיקת אימייל — רק אם שונה
    if (updateFields.email && updateFields.email !== currentUser.email) {
      const emailExists = await User.exists({
        email: updateFields.email,
        _id: { $ne: userId }
      });
      if (emailExists) {
        return res.status(400).json({ message: 'האימייל כבר קיים במערכת' });
      }
    }

    // בדיקת שם משתמש — רק אם שונה
    if (updateFields.username && updateFields.username !== currentUser.username) {
      const usernameExists = await User.exists({
        username: updateFields.username,
        _id: { $ne: userId }
      });
      if (usernameExists) {
        return res.status(400).json({ message: 'שם המשתמש כבר קיים במערכת' });
      }
    }

    // עדכון בפועל
    const updatedUser = await User.findByIdAndUpdate(userId, updateFields, { new: true });

    res.json(updatedUser);
  } catch (error) {
    console.error('שגיאה בעדכון משתמש:', error.message);
    res.status(500).json({ message: 'שגיאה בשרת בעדכון המשתמש' });
  }
};


// מחיקת משתמש לפי ID
const deleteuserbyid = async (req, res) => {
  const { _id } = req.params;
  try {
    const deletedUser = await User.findByIdAndDelete(_id);
    if (!deletedUser) {
      return res.status(404).json({ message: 'משתמש לא נמצא למחיקה' });
    }

    res.json({ message: 'המשתמש נמחק בהצלחה' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'שגיאה בשרת במחיקת המשתמש' });
  }}
// התחברות כמנהל בלבד
const logingin = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username, password});
    if (user) {
      return res.status(200).json({
        success: true,
        message: 'Login successful, welcome!',
        user: {
          _id: user._id,
          username: user.username,
          email: user.email,
          isAdmin: user.isAdmin,
          firstName: user.firstName,
          lastName: user.lastName
        },
      });
    } else {
      return res.status(401).json({ success: false, message: 'Invalid username or password' });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

export {
  logingin,
  checkEmailExists,
  getallusers,
  getuserbyid,
  addnewuser,
  updateuser,
  deleteuserbyid,
  checkUsernameExists
};
