import { useState } from "react";

const Crud = () => {
  const model = {
    fullname: "",
    mobile: "",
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

  const saveStudent = (e) => {
    e.preventDefault();
    const backup = [...list];
    backup[editIndex] = form;
    setList(backup);
    setForm(model);
  };

  const handleEdit = (index) => {
    setForm(list[index]);
    setEditIndex(index);
  };

  return (
    <div className="bg-gray-100 h-screen flex flex-col justify-center items-center gap-10 ">
      <div className="bg-white p-4 rounded space-y-2">
        <h1>Register Now</h1>
        <form
          className="flex flex-col gap-2"
          onSubmit={editIndex === null ? handleSubmit : saveStudent}
        >
          <input
            value={form.fullname}
            onChange={handleChange}
            type="text"
            name="fullname"
            className="border border-gray-500 rounded p-1"
            placeholder="Enter your fullname"
          />
          <input
            value={form.mobile}
            onChange={handleChange}
            type="number"
            name="mobile"
            className="border border-gray-500 rounded p-1"
            placeholder="Enter your mobile"
          />
          <input
            value={form.email}
            onChange={handleChange}
            type="email"
            name="email"
            className="border border-gray-500 rounded p-1"
            placeholder="Enter your email"
          />
          <input
            value={form.password}
            onChange={handleChange}
            type="password"
            name="password"
            className="border border-gray-500 rounded p-1"
            placeholder="Enter your password"
          />
          <button className="bg-blue-500 text-white rounded py-1">
            Submit
          </button>
        </form>
      </div>
      <div>
        <table className="w-200">
          <thead>
            <tr>
              <th>S/NO.</th>
              <th>Fullname</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>Password</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {list.map((item, index) => (
              <tr key={index} className="text-center ">
                <td className="p-2">{index + 1}</td>
                <td>{item.fullname}</td>
                <td>{item.mobile}</td>
                <td>{item.email}</td>
                <td>{item.password}</td>
                <td>
                  <div>
                    <button
                      onClick={() => handleEdit(index)}
                      className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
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

export default Crud;
