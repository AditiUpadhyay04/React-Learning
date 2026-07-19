import { useEffect, useState } from "react";

const Comp2 = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      let res = await fetch("https://dummyjson.com/users");
      let data = await res.json();

      console.log(data.users);
      setUsers(data.users);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Users List</h1>
      {loading ? (
        <h2>Loading Users....</h2>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "20px",
          }}
        >
          {users.map((u) => (
            <div
              key={u.id}
              style={{
                border: "2px solid blue",
                padding: "20px",
                borderRadius: "15px",
              }}
            >
              <h3>
                {u.firstName}
                {u.lastName}
              </h3>
              <p>
                <strong>Age:</strong>
                {u.age}years
              </p>

              <p>
                <strong>Gender:</strong>
                {u.gender}
              </p>

              <p>
                <strong>Contact No:</strong>
                {u.phone}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Comp2;
