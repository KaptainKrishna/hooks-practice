import Form from "./Form";
const Layout = ({ children }) => {
  return (
    <div className="bg-gray-200 h-screen flex ">
      <div className="w-2/12 bg-white h-screen">
        <div className="p-4">
          <ul>
            <li>Home</li>
            <li>Home</li>
            <li>Home</li>
            <li>Home</li>
            <li>Home</li>
            <li>Home</li>
          </ul>
        </div>
      </div>
      <div className="p-2 w-full">
        <Form />
      </div>
    </div>
  );
};

export default Layout;
