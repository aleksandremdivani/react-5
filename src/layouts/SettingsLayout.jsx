import { Link, Outlet } from "react-router-dom";

const SettingsLayout = () => {
  return (
    <section className="flex">
      <aside className="w-[300px] flex-col border h-screen items-center flex justify-center">
        <ul className="flex flex-col gap-[10px]">
          <li>
            <Link to="">Home</Link>
          </li>
          <li>
            <Link to="password">Change password</Link>
          </li>
          <li>
            <Link to="billing">Billing</Link>
          </li>
        </ul>
      </aside>
      <main className="flex justify-center items-center w-full">
        <Outlet/>
      </main>
    </section>
  );
};

export default SettingsLayout;