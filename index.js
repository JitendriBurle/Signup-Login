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
