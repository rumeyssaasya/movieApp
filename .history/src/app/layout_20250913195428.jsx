import Header from "./components/Header";
import Tabs from "./components/Tabs";
import "./globals.css";
import Provider from "./Provider";

export const metadata = {
  title: "Movie App",
  description: "Movie App açıklaması",
}
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>
          <Header/>
          <Tabs/>
          {children}
        </Provider>  
      </body>
    </html>
  );
}
