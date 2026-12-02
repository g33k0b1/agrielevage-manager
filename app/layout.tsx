import './globals.css';
export const metadata = { title: 'AgriÉlevage Manager', description: 'Gestion de votre exploitation' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="fr"><body>{children}</body></html>; }
