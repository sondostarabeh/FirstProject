import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../UserContext'; 
import { loginUser } from '../../api/userapi'; 

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
const { login } = useUser();


  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await loginUser(username, password);
      console.log('user from server:', user); // <<< שימי פה לוג

      login(user);  // <-- פה שולחים את כל המשתמש לקונטקסט
      if (user.isAdmin) {
        navigate('/admin');
        console.log(user.isAdmin)
      } else {
        navigate('/user');
        console.log(user.isAdmin)
        console.log(user)
      }
    } catch (err) {
      alert(err+'שם משתמש או סיסמה שגויים');
    }
  };

  return (
    <div>
      <h2>התחברות</h2>
      <form onSubmit={handleLogin}>
        <label>
          שם משתמש:
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>
        <br />
        <label>
          סיסמה:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <br />
        <button type="submit">התחבר</button>
      </form>
    </div>
  );
}
