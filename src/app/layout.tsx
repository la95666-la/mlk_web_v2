/* Root passthrough — each route group (`(frontend)` and `(payload)`) provides
   its own <html>/<body>. Next.js still requires this file to exist when route
   groups have multiple root layouts. */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
