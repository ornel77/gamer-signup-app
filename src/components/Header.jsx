const Header = () => {
  return (
    <section className="mb-4">
      <div>
        <img src="/images/logo.svg" alt="neoncore_logo" className="block" />
      </div>
      <h1 className="preset-1 mt-9">
        <span className="text-lime-500">//</span> join the nexus
      </h1>
      <p className="preset-6 text-neutral-300 mt-3 border-b pb-6">
        initialize your neoncore identity
      </p>
      {/* <br className="mt-6 bg-neutral-300" /> */}
      <div className="mt-6 flex justify-between preset-6 text-neutral-300">
        <p>operator id</p>
        <p>unassigned</p>
      </div>
    </section>
  );
};

export default Header;
