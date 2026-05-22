function Login() {
    function handleSubmit(e){
        e.preventDefault();
        const username = e.target[0].value;
        const password = e.target[1].value;
        if(username === "admin" && password === "admin123"){
            window.location.href = "/Main";
        }else{
            alert("Invalid Credentials");
        }
    }

  return(
    <div style={
        {backgroundColor: "white", 
         padding: "40px", width: "400px", alignItems: "center",
          borderRadius: "20px", boxShadow: "0px 20px 40px gray" }}>
        <form onSubmit={handleSubmit}>
        <h2 style={{textAlign:"center"}}>ADMIN Login</h2>
        <label style={{textAlign:"left"}}>Username: </label><br />
        <input type="text" placeholder="name" style={inputStyle}/><br />
        <label style={{textAlign:"left"}}>Password: </label><br />
        <input type="password" placeholder="Password" style={inputStyle} /><br />
        <br />
        <button style={
            {  width: "100%", padding: "14px", borderRadius: "12px",
        border: "none", backgroundColor: "#3b82f6", color: "white", fontSize: "16px",
        fontWeight: "600", cursor: "pointer"}}>Login</button>
        </form>
    </div>
  );
}
export default Login;
const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  marginTop: "6px"
};