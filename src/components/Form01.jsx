import { useState } from "react";

const Form01 = () => {
  const model = {
    fullname: "",
    email: "",
    mobile: "",
    password: "",
  };

  const [editIndex, setEditIndex] = useState(null);
  const [form, setForm] = useState(model);
  const [list, setList] = useState([]);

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

  const handleDelete = (id) => {
    const backup = [...list];
    backup.splice(id, 1);
    setList(backup);
  };

  const handleEdit = (index) => {
    setForm(list[index]);
    setEditIndex(index);
  };

  const saveUser = (e) => {
    e.preventDefault();
    const backup = [...list];
    backup[editIndex] = form;
    setList(backup);
    setForm(model)
    setEditIndex(null)
  };
  return (
    <div className="bg-gray-200 h-screen flex justify-center items-center">
      <div className="bg-white p-4">
        <form
          onSubmit={editIndex === null ? handleSubmit : saveUser}
          className="flex flex-col gap-2"
        >
          <input
            value={form.fullname}
            onChange={handleChange}
            type="text"
            name="fullname"
            placeholder="Enter your name"
            className="border "
          />
          <input
            value={form.email}
            onChange={handleChange}
            type="email"
            name="email"
            placeholder="Enter your email"
            className="border "
          />
          <input
            value={form.mobile}
            onChange={handleChange}
            type="number"
            name="mobile"
            placeholder="Enter your number"
            className="border "
          />
          <input
            value={form.password}
            onChange={handleChange}
            type="password"
            name="password"
            placeholder="Enter your password"
            className="border "
          />
          {editIndex === null ? (
            <button className="bg-blue-400 ">Submit</button>
          ) : (
            <button className="bg-indigo-400 ">Save</button>
          )}
        </form>
      </div>

      <div className="bg-white">
        <table>
          <thead>
            <tr>
              <th>S/NO</th>
              <th>Fullname</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {list.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.fullname}</td>
                <td>{item.email}</td>
                <td>{item.mobile}</td>
                <td>
                  <div>
                    <button
                      onClick={() => handleEdit(index)}
                      className="bg-green-500"
                    >
                      Edit
                    </button>
                    <button
                      className="bg-red-500"
                      onClick={() => handleDelete(index)}
                    >
                      Delete
                    </button>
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

export default Form01;
