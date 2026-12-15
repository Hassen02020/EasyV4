import { RootShell } from "@/components/root-shell"

/**
 * Root layout de `/visual-mock` (page interne « Frontend Visual Hub »).
 * Next.js 16.4 refuse une page sans root layout ; cette page vit à la racine
 * d'`app/`, hors des groupes `(public)` et `(internal)`. Même coque que le
 * back-office (français, non préfixé, ltr) — aucun changement de rendu.
 */
export default function VisualMockLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <RootShell lang="fr" dir="ltr">
      {children}
    </RootShell>
  )
}
