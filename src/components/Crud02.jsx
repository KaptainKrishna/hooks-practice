import React, { useState } from "react";

const Crud02 = () => {
  const model = {
    fullname: "",
    email: "",
    password: "",
  };
  const [form, setForm] = useState(model);
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const handleChange = (e) => {
    const input = e.target;
    const name = input.name;
    const value = input.value;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setList([...list, form]);
    setForm(model);
  };

  const handleDelete = (index) => {
    const backup = [...list];
    backup.splice(index, 1);
    setList(backup);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setForm(list[index]);
  };

  const saveUser = (e) => {
    e.preventDefault();
    const backup = [...list];
    backup[editIndex] = form;
    setList(backup);
    setForm(model);
    setEditIndex(null)
  };

  return (
    <div className="flex bg-red-300 p-4 h-screen justify-center items-center gap-3">
      <div className="bg-white p-2">
        {editIndex === null ? <h1>Add User</h1> : <h1>Edit User</h1>}

        <form
          className="flex flex-col gap-2"
          onSubmit={editIndex === null ? handleSubmit : saveUser}
        >
          <input
            value={form.fullname}
            name="fullname"
            className="border rounded p-1"
            type="text"
            placeholder="Enter your name"
            onChange={handleChange}
          />
          <input
            value={form.email}
            name="email"
            className="border rounded p-1"
            type="email"
            placeholder="Enter your email"
            onChange={handleChange}
          />
          <input
            value={form.password}
            name="password"
            className="border rounded p-1"
            type="password"
            placeholder="Enter your password"
            onChange={handleChange}
          />
          {editIndex === null ? (
            <button className="bg-blue-500 rounded text-white">submit</button>
          ) : (
            <button className="bg-purple-500 rounded text-white">save</button>
          )}
        </form>
      </div>
      <div className="bg-blue-200 p-2">
        <table>
          <thead>
            <tr>
              <th>SR/No.</th>
              <th>Fullname</th>
              <th>Email</th>
              <th>Password</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {list.map((item, index) => (
              <tr key={index}>
                <td>{index + 1} </td>
                <td>{item.fullname}</td>
                <td>{item.email}</td>
                <td>{item.password}</td>
                <td>
                  <div>
                    <button onClick={() => handleEdit(index)}>Edit</button>
                    <button onClick={() => handleDelete(index)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Crud02;
