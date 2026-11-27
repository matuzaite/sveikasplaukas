import "@/index.css";
import "@/App.scss";
import NextTopLoader from "nextjs-toploader";
import Providers from "./providers";

export const metadata = {
  title: "sveikasplaukas",
  description: "sveikasplaukas – profesionali plaukų priežiūra",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/logo-dark.svg",
  },
};

export const viewport = {
  themeColor: "#333f48",
};

export default function RootLayout({ children }) {
  return (
    <html lang="lt">
      <body>
        <NextTopLoader
          color="#f7ae31"
          height={3}
          showSpinner={false}
          shadow="0 0 10px #f7ae31, 0 0 5px #f7ae31"
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
