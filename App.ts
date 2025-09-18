enum direction {
    up,
    down,
    left,
    right,
}
let move: direction = direction.down;
console.log(move);


//string enum

enum Role{
    Admin = "ADMIN",
    user =  "USER",
    guest =  "GUEST",
}
let myRole: Role = Role.Admin;
console.log(myRole);