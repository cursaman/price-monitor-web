import "./style.css";
export const metadata = {
  title: "PriceMonitor | 통합관리",
  robots: { index: false, follow: false },
};
export default function Layout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
