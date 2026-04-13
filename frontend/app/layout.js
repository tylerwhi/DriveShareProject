export const metadata = {
  title: "DriveShare",
  description: "Peer-to-peer car rental platform",
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
      </body>
    </html>
  );
}