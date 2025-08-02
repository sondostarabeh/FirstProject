import React, { useEffect, useState } from 'react';
import {
  fetchAllUsers,
  deleteUser,
  updateUser,
  checkEmailExists,
  addNewUser,
  checkUsernameExists // ✅ מ- userapi.js
} from '../../api/userapi';
import styles from '../UserManagement/UserManagement.module.css';
import { Link } from 'react-router-dom';
 

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [emailError, setEmailError] = useState('');
  const [userError, setuserError] = useState('');

  const [isAdding, setIsAdding] = useState(false); // ✅ מצב הוספה
  const [editForm, setEditForm] = useState({
    username: '',
    firstName: '',
    lastName: '',
    password: '',
    phone: '',
    email: ''
      });

  const [newUserForm, setNewUserForm] = useState({ // ✅ סטייט למשתמש חדש
    username: '',
    firstName: '',
    lastName: '',
    password: '',
    phone: '',
    email: ''
   
  });

  const loadUsers = () => {
    fetchAllUsers()
      .then(data => {
        setUsers(data);
        setError('');
      })
      .catch(err => setError(err.message));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      loadUsers();
    } catch (err) {
    setError(err.message); }
  };
  const startEditing = (user) => {
    console.log('startEditing user:', user)
    setEditingId(user._id)
    console.log(user._id)
    setEditForm({
      username: user.username || '',
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      password: user.password|| '',
      phone: user.phone || '',
      email: user.email || ''
    });
    setEmailError('');
    setuserError('');
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({
      username: '',
      firstName: '',
      lastName: '',
      password: '',
      phone: '',
      email: ''
    });
    setEmailError('');
    setError('');
  };

  const handleInputChange = (e, isNew = false) => {
    const { name, value } = e.target;
    if (isNew) {
      setNewUserForm(prev => ({ ...prev, [name]: value }));
    } else {
      setEditForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const saveEdit = async () => {
    try {
      const emailExists = await checkEmailExists(editForm.email, editingId);
      if (emailExists) {
        setError("האימייל כבר קיים במערכת.");
        return;
      }
    
  ;  
      await updateUser(editingId, newUserForm);
      cancelEditing();
      loadUsers();
    } catch (err) {
      setError(err.message || "שגיאה בעדכון המשתמש");
    }
  };
  const addUser = async () => {
    try {
      const isUsernameTaken = await checkUsernameExists(newUserForm.username);
      if (isUsernameTaken) {
        setuserError('שם המשתמש כבר תפוס');
        return;
      }
  
      const isEmailValid = await checkEmailExists(newUserForm.email);
      if (isEmailValid) {
        setEmailError('האיימל כבר קיים במערכת, נא התחחבר');
        return;
      }
  
      await addNewUser(newUserForm);
      setNewUserForm({
        username: '',
        firstName: '',
        lastName: '',
        password: '',
        phone: '',
        email: ''
      });
      setIsAdding(false);
      setError('');
      setEmailError('');
      setuserError('');
      loadUsers();
    } catch (err) {
      setError('שגיאה בהוספת משתמש: ' + err.message);
    }
  };
  
  return (
    <div className={styles.container}>
      <button className={styles.editBtn} onClick={() => setIsAdding(!isAdding)}>
        {isAdding ? 'בטל הוספה' : 'הוספת משתמש'}
      </button>
      {isAdding && (
  <div className={styles.card}>
    <div className={styles.formRow}>
      <input
        name="username"
        value={newUserForm.username}
        onChange={(e) => handleInputChange(e, true)}
        placeholder="שם משתמש"
        className={styles.input}
      />
    </div>
    {userError && <p className={styles.error}>{userError}</p>}

    <div className={styles.formRow}>
      <input
        name="firstName"
        value={newUserForm.firstName}
        onChange={(e) => handleInputChange(e, true)}
        placeholder="שם פרטי"
        className={styles.input}
      />
    </div>

    <div className={styles.formRow}>
      <input
        name="lastName"
        value={newUserForm.lastName}
        onChange={(e) => handleInputChange(e, true)}
        placeholder="שם משפחה"
        className={styles.input}
      />
    </div>

    <div className={styles.formRow}>
      <input
        name="password"
        value={newUserForm.password}
        type="password"
        onChange={(e) => handleInputChange(e, true)}
        placeholder="סיסמה"
        className={styles.input}
      />
    </div>

    <div className={styles.formRow}>
      <input
        name="phone"
        value={newUserForm.phone}
        onChange={(e) => handleInputChange(e, true)}
        placeholder="טלפון"
        className={styles.input}
      />
    </div>

    <div className={styles.formRow}>
      <input
        name="email"
        value={newUserForm.email}
        onChange={(e) => handleInputChange(e, true)}
        placeholder="אימייל"
        className={styles.input}
      />
    </div>
    {emailError && (
  <p className={styles.error}>
    {emailError}
    {emailError === 'האיימל כבר קיים במערכת, נא התחחבר' && (
      <>
        {' '}
        <Link to="/login" className={styles.link}>התחבר כאן</Link>
      </>
    )}
  </p>
)}


    <div className={styles.formRow}>
      <button className={styles.saveBtn} onClick={addUser}>
        שמור משתמש חדש
      </button>
    </div>
  </div>
)}

      <h2 className={styles.title}>רשימת משתמשים</h2>
      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.cardList}>
        {users.map(user => (
          <div className={styles.card} key={user._id}>
            {editingId === user._id ? (
              <>
                {/* טופס עריכה */}
                <input name="username" value={editForm.username} onChange={handleInputChange} placeholder="שם משתמש" className={styles.input} />
                <input name="firstName" value={editForm.firstName} onChange={handleInputChange} placeholder="שם פרטי" className={styles.input} />
                <input name="lastName" value={editForm.lastName} onChange={handleInputChange} placeholder="שם משפחה" className={styles.input} />
                <input name="password" value={editForm.password} type="password" onChange={handleInputChange} placeholder="סיסמה" className={styles.input} />
                <input name="phone" value={editForm.phone} onChange={handleInputChange} placeholder="טלפון" className={styles.input} />
                <input name="email" value={editForm.email} onChange={handleInputChange}  placeholder="אימייל" className={styles.input} />
                {emailError && <p className={styles.error}>{emailError}</p>}
                <div className={styles.editButtons}>
                  <button className={styles.saveBtn} onClick={saveEdit}>שמור</button>
                  <button className={styles.cancelBtn} onClick={cancelEditing}>בטל</button>
                </div>
              </>
            ) : (
              <>
                {/* תצוגה רגילה */}
                <div>
                  <p className={styles.name}><strong>שם משתמש:</strong> {user.username}</p>
                  <p className={styles.name}><strong>שם פרטי:</strong> {user.firstName}</p>
                  <p className={styles.name}><strong>שם משפחה:</strong> {user.lastName}</p>
                  <p className={styles.name}><strong>טלפון:</strong> {user.phone}</p>
                  <p className={styles.email}><strong>אימייל:</strong> {user.email}</p>
                </div>
                <div className={styles.actionButtons}>
                  <button className={styles.editBtn} onClick={() => startEditing(user)}>ערוך</button>
                  <button className={styles.deleteBtn} onClick={() => handleDelete(user._id)}>מחק</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
