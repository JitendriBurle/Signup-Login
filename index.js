//SignUp

function signup(userName) {
    let users = ["anil", "sunil", "pavan", "kiran"];

    if (users.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}

console.log(signup("anil"));
console.log(signup("ram"));

//Login

function login(userName, password) {
    let users = ["anil", "sunil", "pavan", "kiran"];

    if (!users.includes(userName)) {
        return "User Not Found, Please Signup";
    } else {
        if (password === "Emp@123") {
            return "Login Successful...";
        } else {
            return "Wrong Password....";
        }
    }
}

console.log(login("anil", "Emp@123"));
console.log(login("ram", "Emp@123"));
console.log(login("anil", "wrong"));
