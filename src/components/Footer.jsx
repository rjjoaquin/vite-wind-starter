import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-200 flex gap-2 p-4">
      <div>
        View the{" "}
        <Link
          className="text-slate-600"
          to="https://github.com/rjjoaquin/vite-wind-starter"
        >
          repo
        </Link>
      </div>
      <div>|</div>
      <div>
        <Link className="text-slate-600" to="https://commons.wikimedia.org/">
          Image Source
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
