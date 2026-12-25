function Student({ name, age, passed }) {
  return (
    <p>{name}- {age} godina- {passed ? "polozio" : "nije polozio"}</p>
  );
}

function App() {
  return (
    <>
      <Student name="Nemanja" age={25} passed={true} />
      <Student name="Marko" age={22} passed={false} />
    </>
  );
}

export default App;
