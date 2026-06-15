
function UserGreeting(props){

    const welcome=<h2 className="welcome">Welcome {props.username}</h2>;
    const nope=<h2 className="nope"> "FUCKK OFFF"</h2>;

   return(props.isLoggedIn ? welcome  : nope);
}
export default UserGreeting