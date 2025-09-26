import './App.css'
function Usertable({data}){
    return(
        <div className="table-container">
            <h2>User List</h2>

        <table className="userTable">
            <thead>
                 <th>ID</th>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Email</th>

            </thead>

            <tbody>
                 {data.length === 0 ? (
                        <tr>
                            <td colSpan= "4">Loadng users</td>
                        </tr>
                    ) :(
                        data.map((data) =>(
                        <tr key={data.id}>
                            <td>{data.id}</td>
                            <td>{data.name}</td>
                            <td>{data.username}</td>
                            <td>{data.email}</td>
                        </tr>
                    ))

                    )}
                    

            </tbody>
        </table>
        </div>

    )
}
export default Usertable