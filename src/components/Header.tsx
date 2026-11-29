import { Link, NavLink, useMatch } from "react-router-dom";
import { useCart } from "../context/CartContext";

const OUT_OF_SCOPE = ["Mercado", "Criadores", "Aprenda"];

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
      <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H6" />
    </svg>
  );
}

export function Header() {
  const { count } = useCart();
  const onDetail = useMatch("/nft/:id") !== null;

  return (
    <header className="border-b border-surface">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 p-6"
      >
        <Link to="/" className="font-bold tracking-widest">
          KURIO
        </Link>

        <ul className="hidden items-center gap-8 text-sm md:flex">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "border-b-2 border-nav pb-1 text-nav" : ""
              }
            >
              Início
            </NavLink>
          </li>
          {OUT_OF_SCOPE.map((label) => {
            const current = label === "Mercado" && onDetail;
            return (
              <li key={label}>
                <span
                  aria-current={current ? "page" : undefined}
                  aria-disabled={current ? undefined : "true"}
                  title={
                    current ? undefined : "Página fora do escopo desta entrega"
                  }
                  className={
                    current
                      ? "border-b-2 border-nav pb-1 text-nav"
                      : "cursor-not-allowed text-muted opacity-60"
                  }
                >
                  {label}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4">
          <Link to="/" state={{ focusSearch: true }} aria-label="Buscar NFTs">
            <SearchIcon />
          </Link>

          <Link
            to="/carrinho"
            aria-label={`Carrinho, ${count} ${count === 1 ? "item" : "itens"}`}
            className="relative"
          >
            <CartIcon />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 bg-accent px-1.5 text-xs font-bold text-bg">
                {count}
              </span>
            )}
          </Link>

          <button
            disabled
            title="Login fora do escopo desta entrega"
            className="bg-accent px-4 py-2 text-sm font-bold text-bg opacity-50"
          >
            Entrar
          </button>
        </div>
      </nav>
    </header>
  );
}
