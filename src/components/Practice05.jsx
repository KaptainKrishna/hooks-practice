const Practice05 = ({
  children = "your content is here",
  child = "here is child data",
}) => {
  return (
    <div className="bg-gray-200 mt-5">
      <div className="shadow m-1 p-4 bg-white space-y-3">
        <div className="text-gray-700">{children}</div>

        <button className="bg-blue-500 text-white rounded px-3 py-1">
          Change
        </button>

        <p className="font-semibold">{child}</p>
      </div>
    </div>
  );
};

export default Practice05;
