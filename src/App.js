import React, {useState} from 'react';
import UserCard from './UserCard';

function App(){
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({name: 'Ryan', age:22, profession:'Developer'});

  const [formData, setFormData] = useState({name: '', age: '', profession: ''});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData, [name]: value
    });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser(formData);
    setFormData({name: '', age: '', profession: ''});
}

  return(
    <div style={{textAlign: 'center', marginTop: '50px'}}>
      <h1>Core React Components</h1>

      {/*Props Example*/}
      <UserCard name={user.name} age={user.age} profession={user.profession} />

      {/*State Example*/}
      <h2>Counter Example</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)} style={{marginLeft: "10px"}}>Decrease</button>

      {/*Form Example*/}
      <h2 style={{marginTop: '40px'}}>User Information</h2>
      <form onSubmit={handleSubmit} style={{display: "inline-block", textAlign: "left"}}>
        <label>
          Name:
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </label>
        <label>
          Age:
          <input type="number" name="age" value={formData.age} onChange={handleChange} required />
        </label>
        <label>
          Profession:
          <input type="text" name="profession" value={formData.profession} onChange={handleChange} required />
        </label>
        <button type='submit'>Submit</button>
      </form>
    </div>
  );

}
//heeejd

export default App;