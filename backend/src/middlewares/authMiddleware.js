import jwt from "jsonwebtoken";
export const isLoggedIn = (req, res, next) => {
    

        const token = req.cookies.jwt;
        console.log(token);

        if (!token) {
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }

        try{
        const decrypted = jwt.verify(token, process.env.JWT_SECRET);

        req.user=decrypted

        next();
        
    } catch (error) {
        console.log(error);
        return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
};