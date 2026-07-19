const List1 = () => {
  let userNames = ["Sania", "Sana", "Amaan", "Aksha", "Sohil", "Hamza"];
  return (
    <>
      <h1>List Rendering</h1>

      <ol>
        {userNames.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ol>
    </>
  );
};

export default List1;
