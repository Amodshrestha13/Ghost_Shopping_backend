import jwt from "jsonwebtoken"

export const verifyToken = async(req,res,next) => {
    try{
        const header = req.headers.authorization
    console.log(header)
    const token =header.split(" ")[1]
    if(!token) {
        return res.status(404).json({
            message : "Token not found"
        })
    }

    const decoded = jwt.verify(token,"mern")
    console.log(decoded, "decoded")
    req.user = decoded
    next()
    }
    catch(err) {
        return res.status(500).json({
            message : "Token is not valid"
        })
    }
    
}