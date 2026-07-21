import { Link, Outlet } from "react-router-dom";

const News = () => {
  return (
    <div className="min-h-screen bg-slate-100 py-10 px-8">
      <div className="mx-auto bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-center text-slate-700 mb-10">
          📰 News Page
        </h1>
        <div className="flex justify-center gap-5 mb-6">
          <Link
            to="sports"
            className="bg-green-500 text-white px-8 py-4 rounded-xl text-lg font-medium"
          >
            🏏 Sports
          </Link>
          <Link
            to="business"
            className="bg-yellow-500 text-white px-8 py-4 rounded-xl text-lg font-medium"
          >
            💶 Business
          </Link>

          <Link
            to="tech"
            className="bg-blue-500 text-white px-8 py-4 rounded-xl text-lg font-medium"
          >
            💻 Technology
          </Link>
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default News;
