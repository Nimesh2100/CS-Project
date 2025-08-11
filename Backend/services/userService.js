import db from "../utils/dbConn.js";

const userService = {
    getAllUsers : async () => {
        const sql = 'SELECT * FROM user';
        const userData = await db.execute(sql);
        console.log("Service: Got ",userData);

        return userData;
    },

    addUser : async (values) => {
        const sql = 'INSERT INTO user VALUES('+values+')';
        const result = await db.execute(sql);
        console.log("Execution success");
        return result;
    }
}

export default userService;