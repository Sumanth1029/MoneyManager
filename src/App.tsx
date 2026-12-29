import { Link, NavLink, Route, Routes } from "react-router";
import "./nav.css";
import "./App.css";
import { Transactions } from "./pages/Transactions.tsx";
import { mockTransactions } from "./lib/mockdata";

function App() {
  function Home() {
    return(
      <>
        <title>Home</title>
        <h1>Home</h1>
      </>)
  }
  function Dashboard() {
    return (
      <>
        <title>Dashboard</title>
        <h1>Dashboard</h1>
      </>
    );
  }
  function Settings() {
    return (
      <>
        <title>Settings</title>
        <h1>Settings</h1>
      </>
    );
  }
  
  function NotFound() {
    return (
      <section>
        <h1>404: Page not found</h1>
        <Link to="/">Back home</Link>
      </section>
    );
  }     
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/transactions">Transactions</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/transactions"
          element={<Transactions transactionData={mockTransactions} />}
        />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
