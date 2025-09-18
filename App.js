var direction;
(function (direction) {
    direction[direction["up"] = 0] = "up";
    direction[direction["down"] = 1] = "down";
    direction[direction["left"] = 2] = "left";
    direction[direction["right"] = 3] = "right";
})(direction || (direction = {}));
var move = direction.down;
console.log(move);
//string enum
var Role;
(function (Role) {
    Role["Admin"] = "ADMIN";
    Role["user"] = "USER";
    Role["guest"] = "GUEST";
})(Role || (Role = {}));
var myRole = Role.Admin;
console.log(myRole);
