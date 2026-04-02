import "../../styles/globals.css";
import Providers from "./providers";

export const metadata = {
  title: "ClubHub Admin",
  description: "Admin dashboard for events and RSVP metrics",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
