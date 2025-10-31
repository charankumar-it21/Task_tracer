// app/layout.js
import "./globals.css";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export const metadata = {
  title: "Task Tracker Dashboard",
  description: "Stylish task tracker dashboard - Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="app-root flex">
          
          <Sidebar />

       
          <div className="main-area flex-1 flex flex-col bg-gray-50 dark:bg-gray-900 min-h-screen">
            
            
            <Header />

          
            <main className="content p-6">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
