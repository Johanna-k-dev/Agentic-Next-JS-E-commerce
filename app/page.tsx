import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center gap-6 py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Bienvenue sur votre espace
        </h1>

        <nav aria-label="Mon espace">
          <ul className="flex flex-col gap-2">
            <li>
              <Link href="/profil" className="text-blue-600 underline">
                Voir mon profil
              </Link>
            </li>
            <li>
              <Link href="/parametres" className="text-blue-600 underline">
                Modifier mes paramètres
              </Link>
            </li>
            <li>
              <Link href="/cart" className="text-blue-600 underline">
                Voir mon panier
              </Link>
            </li>
          </ul>
        </nav>
      </main>
    </div>
  );
}
