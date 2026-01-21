import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Prueba Técnica – Aplicación Multi-Tenant",
};

export default function Home() {
  return (
    <div className="p-5 max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">
        Prueba Técnica – Aplicación Multi-Tenant
      </h1>

      <p className="text-gray-700 mb-3 leading-relaxed">
        Esta aplicación es una prueba técnica desarrollada con{" "}
        <strong className="font-semibold">Next.js</strong>, cuyo objetivo es
        demostrar una arquitectura{" "}
        <strong className="font-semibold">multi-tenant</strong>, separación de
        responsabilidades y buen criterio técnico.
      </p>

      <p className="text-gray-700 mb-6 leading-relaxed">
        Cada tenant representa una organización distinta y se identifica
        mediante un segmento dinámico en la URL{" "}
        <code className="px-1 py-0.5 bg-gray-100 rounded text-sm">
          /[tenant]
        </code>
        . Al acceder a la raíz de un tenant, la aplicación redirige
        automáticamente a su dashboard.
      </p>

      <h2 className="text-xl font-semibold text-gray-900 mb-3">
        Tenants disponibles
      </h2>

      <ul className="space-y-2">
        <li>
          <Link
            href="/acme"
            className="text-blue-600 hover:underline hover:text-blue-800"
          >
            /acme
          </Link>
        </li>
        <li>
          <Link
            href="/umbrella"
            className="text-blue-600 hover:underline hover:text-blue-800"
          >
            /umbrella
          </Link>
        </li>
        <li>
          <Link
            href="/daily-planet"
            className="text-blue-600 hover:underline hover:text-blue-800"
          >
            /daily-planet
          </Link>
        </li>
      </ul>
    </div>
  );
}
