import { Tenant } from "@/domain/entities/tenant";
import Link from "next/link";

interface Props {
  tenant: Tenant;
}
const Navbar = ({ tenant }: Props) => {
  const { name, slug } = tenant;
  return (
    <nav className="w-full bg-zinc-800 px-6 py-4 flex items-center justify-between shadow">
      <div className="text-xl font-bold text-white">{name}</div>

      <div className="flex space-x-4">
        <Link
          href={`/${slug}/dashboard`}
          className="text-gray-300 hover:text-gray-400 font-medium"
        >
          Dashboard
        </Link>
        <Link
          href={`/${slug}/projects`}
          className="text-gray-300 hover:text-gray-400 font-medium"
        >
          Proyectos
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
