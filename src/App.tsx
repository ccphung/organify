import Menu from "./components/Menu";
import Footer from "./components/Footer";
import Header from "./components/Header";
import "./App.css";

export default function App() {
  return (
    <div className="bg-red-100">
      <Header />
      <Menu />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
