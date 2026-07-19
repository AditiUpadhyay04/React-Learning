const List2 = () => {

    let profiles =[
        {id:1,
            name:"Sania",
            age:21,
            email:"sania@gmail.com",
            address:"Datia",

        },

         {id:2,
            name:"Sana",
            age:25,
            email:"sana@gmail.com",
            address:"Gwalior",

        },
         {id:3,
            name:"Amaan",
            age:23,
            email:"amaan@gmail.com",
            address:"Datia",

        },
         {id:4,
            name:"Sohil",
            age:29,
            email:"sohil@gamil.com",
            address:"Gwalior",

        },
         {id:5,
            name:"Aksha",
            age:18,
            email:"aksha@gmail.com",
            address:"Etawah",

        },
         {id:6,
            name:"Hamza",
            age:16,
            email:"hamza@gmail.com",
            address:"Etawah",

        }

    ]
  return (
    <div>
        <h1 style={{textAlign:"center"}}>User Profiles</h1>
        <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(3,250px)",
            gap:"40px",
            justifyContent:"center"
        }}>
            {profiles.map((p)=>(
                <div key={p.id}
                style={{
                    boxShadow:"0px 0px 5px 4px blue",
                    borderRadius:"20px",
                    padding:"25px",
                }}>
                <p>
                    <strong>Name:</strong>
                    {p.name}
                </p>
                  <p>
                    <strong>Age:</strong>
                    {p.age}
                </p>
                  <p>
                    <strong>Email:</strong>
                    {p.email}
                </p>
                  <p>
                    <strong>Address:</strong>
                    {p.address}
                </p>
                </div>
            ))}

        </div>
    </div>
  )
}

export default List2