import { useState } from 'react';
import styles from './UserRegister.module.css';
import { Link } from 'react-router-dom';
import {
  checkEmailExists,
  checkUsernameExists,
  addNewUser,
} from '../../api/userapi';

function RegisterPage() {
  const [formData, setFormData] = useState({
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
  });

  const [emailExists, setEmailExists] = useState(false);
  const [userExists, setUserExists] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === 'email') {
      checkEmail(value);
    } else if (name === 'username') {
      checkUsername(value);
    }
  };

  const checkEmail = async (email) => {
    if (!email) return;
    try {
      const exists = await checkEmailExists(email);
      setEmailExists(exists);
    } catch (err) {
      console.error('שגיאה בבדיקת מייל', err);
    }
  };

  const checkUsername = async (username) => {
    if (!username) return;
    try {
      const exists = await checkUsernameExists(username);
      setUserExists(exists);
    } catch (err) {
      console.error('שגיאה בבדיקת שם משתמש', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (emailExists) {
      setMessage('המייל הזה כבר קיים. אנא התחבר');
      return;
    }

    if (userExists) {
      setMessage('שם המשתמש כבר קיים במערכת');
      return;
    }

    try {
      await addNewUser(formData); // ← שימוש בפונקציה מה־API
      setMessage('נרשמת בהצלחה!');
      setFormData({
        username: '',
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        phone: '',
      });
      setEmailExists(false);
      setUserExists(false);
    } catch (err) {
      console.error(err);
      setMessage('שגיאה ברישום: ' + err.message);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>רישום לאתר</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          name="username"
          placeholder="שם משתמש"
          value={formData.username}
          onChange={handleChange}
          required
        />
        {userExists && (
          <p className={styles.warning}>שם המשתמש כבר קיים. בחרי אחר</p>
        )}

        <input
          name="firstName"
          placeholder="שם פרטי"
          value={formData.firstName}
          onChange={handleChange}
          required
        />
        <input
          name="lastName"
          placeholder="שם משפחה"
          value={formData.lastName}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="אימייל"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {emailExists && (
          <p className={styles.warning}>
            המייל הזה כבר רשום. <Link to="/login">התחברי כאן</Link>
          </p>
        )}

        <input
          name="password"
          type="password"
          placeholder="סיסמה"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          type="tel"
          placeholder="מספר טלפון"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={emailExists || userExists}>
          הרשמה
        </button>
      </form>

      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}

export default RegisterPage;
