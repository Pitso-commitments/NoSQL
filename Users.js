import React, { useState, useEffect } from "react";
import { collection, addDoc, updateDoc, deleteDoc, doc, getDocs } from "firebase/firestore";
import db from "./firebase";

const Users = () => {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [age, setAge] = useState("");
  
 
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const querySnapshot = await getDocs(collection(db, "users"));
    setData(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const handleCreate = async () => {
    await addDoc(collection(db, "users"), { name , surname , age });
    setName("");
    setSurname("");
    setAge("");
    fetchUsers();
  };

  const handleUpdate = async (id) => {
    const userRef = doc(db, "users", id);
    await updateDoc(userRef, { name , surname, age });
    fetchUsers();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "users", id));
    fetchUsers();
  };

  return (
    <div>
      <h2>Users</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <input 
      type="text"
      value={surname}
      onChange={(e) => setSurname(e.target.value)}
      placeholder="enter surname"
      />
      <input
      type="Number"
      value={age}
      onChange={(e) => setAge(e.target.value)}
      placeholder="Enter age"
      
      />
      <button onClick={handleCreate}>Add</button>

      <table border="1">
        <tr>
            <th>Name</th>
            <th>Surname</th>
            <th>Age</th>
            <th>Actions</th>
        </tr>
        <tbody>
            {data.map((user) => (
                <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.surname}</td>
                    <td>{user.age}</td>
            <td>
                <button onClick={() => handleUpdate(user.id)}>Update</button>
                <button onClick={() => handleDelete(user.id)}>Delete</button>
            </td>
        </tr>
        ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;