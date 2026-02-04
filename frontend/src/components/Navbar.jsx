import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-6">
      <img src={logo} alt="logo" className="w-10" />

      <div className="flex items-center gap-8 text-sm font-medium text-gray-700">
        <a className="hover:text-black cursor-pointer">How</a>
        <a className="hover:text-black cursor-pointer">Course</a>
        <a className="hover:text-black cursor-pointer">Shoot</a>
        <a className="hover:text-black cursor-pointer">Book</a>

        <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer">
          🔍
        </div>
      </div>
    </nav>
  );
}
