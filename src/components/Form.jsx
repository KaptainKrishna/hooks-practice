import React, { useEffect, useState } from "react";
import axios from "axios";

const Form = () => {
  const [editIndex, setEditIndex] = useState(null);
  const [openDrawer, setOpenDrawer] = useState(-450);
  const handleDrawer = () => {
    setOpenDrawer(openDrawer === 0 ? -450 : 0);
  };

  const model = {
    fullname: "",
    mobile: "",
    qualification: "",
    email: "",
    password: "",
  };

  const [form, setForm] = useState(model);
  const [user, setUser] = useState([]);
  useEffect(() => {
    getAllUser();
  });

  const handleChange = (e) => {
    const input = e.target;
    const name = input.name;
    const value = input.value;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const deleteUser = (index) => {
    const backup = [...user];
    backup.splice(index, 1);
    setUser(backup);
  };

  const createUser = async (e) => {
    try {
      e.preventDefault();
      // setUser([...user, form]);
      setOpenDrawer(-450);
      setForm(model);
      await axios.post("http://localhost:8080/user", form);
    } catch (error) {
      console.log("Error sending data", error);
    }
  };

  const editUser = (index) => {
    setOpenDrawer(0);
    setForm(user[index]);
    setEditIndex(index);
  };

  const saveUser = (e) => {
    e.preventDefault();
    const backup = [...user];
    backup[editIndex] = form;
    setUser(backup);
    setForm(model);
    setEditIndex(null);
    setOpenDrawer(-450);
  };

  const closeDrawer = () => {
    setOpenDrawer(-450);
    setForm(model);
    setEditIndex(null);
  };

  const getAllUser = async () => {
    const res = await axios.get("http://localhost:8080/user");
    setUser(res.data);
  };
  return (
    <div className="bg-gray-200 h-screen p-1 relative">
      <div className="bg-white w-8/12 mx-auto mt-5 p-4 rounded">
        <h1 className="font-bold text-center text-xl pb-5">Coding Fusion</h1>
        <button
          onClick={handleDrawer}
          className="bg-blue-500 text-white font-semibold px-3 py-1 rounded shadow"
        >
          New User
        </button>
        <button
          onClick={getAllUser}
          className="bg-purple-500 text-white font-semibold px-3 py-1 rounded shadow"
        >
          Fetch User
        </button>

        <table className="w-full mt-10">
          <thead className="bg-indigo-500 text-white text-left ">
            <tr>
              <th className="pl-3 p-1">S/NO</th>
              <th>Fullname</th>
              <th>Mobile</th>
              <th>Qualification</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {user.map((item, index) => (
              <tr key={index} className="border-b border-gray-400">
                <td className="pl-3 p-2">{index + 1}</td>
                <td>{item.fullname}</td>
                <td>{item.mobile}</td>
                <td>{item.qualification}</td>
                <td>{item.email}</td>
                <td>
                  <div>
                    <button
                      onClick={() => editUser(index)}
                      className="bg-green-300 w-6 h-6 rounded hover:bg-green-400 hover:text-white mr-3"
                    >
                      <i className="ri-edit-2-line"></i>
                    </button>
                    <button
                      onClick={() => deleteUser(index)}
                      className="bg-red-300 w-6 h-6 rounded hover:bg-red-400 hover:text-white"
                    >
                      <i className="ri-delete-bin-5-line"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* drawer */}
        <aside
          style={{
            top: "40px",
            right: openDrawer,
            transition: "right 0.4s ease",
          }}
          className="fixed bg-white h-screen w-4/12 p-4 rounded-lg shadow-lg"
        >
          <h1 className="font-semibold text-2xl text-center">
            Coding Fusion Form
          </h1>
          <button
            className=" text-lg absolute top-3 right-4"
            onClick={closeDrawer}
          >
            <i className="ri-close-circle-line"></i>
          </button>
          <hr className="-mx-4 mt-2 text-gray-500" />

          <div className="mt-10">
            <form
              onSubmit={editIndex === null ? createUser : saveUser}
              className="flex flex-col gap-4"
            >
              <input
                value={form.fullname}
                onChange={handleChange}
                required
                type="text"
                name="fullname"
                placeholder="Enter your fullname"
                className="border border-gray-500 p-2 rounded "
              />
              <input
                value={form.mobile}
                onChange={handleChange}
                required
                type="number"
                name="mobile"
                className="border border-gray-500 p-2 rounded "
                placeholder="Enter your mobile"
              />
              <input
                value={form.qualification}
                onChange={handleChange}
                required
                type="text"
                name="qualification"
                className="border border-gray-500 p-2 rounded "
                placeholder="Enter your qualification"
              />
              <input
                value={form.email}
                onChange={handleChange}
                required
                type="email"
                name="email"
                className="border border-gray-500 p-2 rounded "
                placeholder="Enter your email"
              />

              <input
                value={form.password}
                onChange={handleChange}
                required
                type="password"
                name="password"
                className="border border-gray-500 p-2 rounded "
                placeholder="Enter your password"
              />
              {editIndex === null ? (
                <button className="bg-blue-500 text-white font-semibold py-2 rounded">
                  Submit
                </button>
              ) : (
                <button className="bg-purple-500 text-white font-semibold py-2 rounded">
                  Save
                </button>
              )}
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Form;
