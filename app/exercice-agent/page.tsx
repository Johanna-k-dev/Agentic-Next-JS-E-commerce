import Link from "next/link";

export default function ExerciceAgentPage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold">Exercice agent</h1>
      <p className="mt-4 text-gray-600">Page prête à être complétée.</p>
      <nav aria-label="Liens du compte" className="mt-6">
        <ul className="flex flex-col gap-2">
          <li>
            <Link href="/profil" className="text-blue-600 underline">
              Voir mon profil
            </Link>
          </li>
          <li>
            <Link href="/parametres" className="text-blue-600 underline">
              Modifier les paramètres du compte
            </Link>
          </li>
        </ul>
      </nav>
    </main>
  );
}
